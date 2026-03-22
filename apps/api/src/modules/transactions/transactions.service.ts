import { BadRequestException, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { DbService } from "../../infrastructure/db/db.service";
import { UsersService } from "../users/users.service";
import { WalletsService } from "../wallets/wallets.service";
import { RabbitService } from "../../infrastructure/queue/rabbit.service";
import { createId } from "../../common/ids";

@Injectable()
export class TransactionsService {
  constructor(
    private readonly db: DbService,
    private readonly users: UsersService,
    private readonly wallets: WalletsService,
    private readonly rabbit: RabbitService,
    private readonly config: ConfigService
  ) {}

  private getAmountLimits() {
    return {
      min: Number(this.config.get<string>("MIN_TRANSFER_PIASTERS") ?? 25),
      max: Number(this.config.get<string>("MAX_TRANSFER_PIASTERS") ?? 2000),
      minFee: Number(this.config.get<string>("MIN_FEE_PIASTERS") ?? 5),
      maxFee: Number(this.config.get<string>("MAX_FEE_PIASTERS") ?? 20),
      defaultFee: Number(
        this.config.get<string>("DEFAULT_FEE_PIASTERS") ?? 10
      )
    };
  }

  private parseQr(payload?: string): string | null {
    if (!payload) return null;
    if (!payload.startsWith("changepay:user:")) {
      throw new BadRequestException("Invalid QR payload");
    }
    return payload.split(":")[2];
  }

  private validateAmount(amount: number): number {
    const limits = this.getAmountLimits();
    if (amount < limits.min || amount > limits.max) {
      throw new BadRequestException("Amount out of range");
    }
    if (limits.defaultFee < limits.minFee || limits.defaultFee > limits.maxFee) {
      throw new BadRequestException("Fee out of range");
    }
    return limits.defaultFee;
  }

  async sendMoney(params: {
    senderId: string;
    amountPiasters: number;
    recipientPhoneNumber?: string;
    recipientQrPayload?: string;
  }) {
    const fee = this.validateAmount(params.amountPiasters);
    const recipientId =
      params.recipientPhoneNumber
        ? (await this.users.getByPhone(params.recipientPhoneNumber))?.id
        : this.parseQr(params.recipientQrPayload);

    if (!recipientId) {
      throw new BadRequestException("Recipient not found");
    }
    if (recipientId === params.senderId) {
      throw new BadRequestException("Cannot send to self");
    }

    const result = await this.db.tx(async (client) => {
      const senderWallet = await client.query<{
        id: string;
        balance_piastres: number;
      }>(
        `SELECT id, balance_piastres FROM wallets WHERE user_id = $1 FOR UPDATE`,
        [params.senderId]
      );
      if (!senderWallet.rows[0]) {
        throw new BadRequestException("Sender wallet not found");
      }
      const recipientWallet = await client.query<{
        id: string;
        balance_piastres: number;
      }>(
        `SELECT id, balance_piastres FROM wallets WHERE user_id = $1 FOR UPDATE`,
        [recipientId]
      );
      if (!recipientWallet.rows[0]) {
        throw new BadRequestException("Recipient wallet not found");
      }

      const total = params.amountPiasters + fee;
      if (senderWallet.rows[0].balance_piastres < total) {
        throw new BadRequestException("Insufficient balance");
      }

      await client.query(
        `UPDATE wallets SET balance_piastres = balance_piastres - $1, updated_at = NOW()
         WHERE id = $2`,
        [total, senderWallet.rows[0].id]
      );
      await client.query(
        `UPDATE wallets SET balance_piastres = balance_piastres + $1, updated_at = NOW()
         WHERE id = $2`,
        [params.amountPiasters, recipientWallet.rows[0].id]
      );

      const transactionId = createId("txn");
      await client.query(
        `INSERT INTO transactions
         (id, type, status, amount_piastres, fee_piastres, from_user_id, to_user_id)
         VALUES ($1, 'TRANSFER', 'COMPLETED', $2, $3, $4, $5)`,
        [
          transactionId,
          params.amountPiasters,
          fee,
          params.senderId,
          recipientId
        ]
      );

      return { transactionId };
    });

    await this.rabbit.publish("fraud_checks", {
      transactionId: result.transactionId,
      senderId: params.senderId,
      recipientId,
      amountPiasters: params.amountPiasters,
      feePiasters: fee,
      type: "TRANSFER"
    });

    const wallet = await this.wallets.getWallet(params.senderId);
    return {
      transactionId: result.transactionId,
      status: "COMPLETED",
      feePiasters: fee,
      balancePiasters: wallet.balance_piastres
    };
  }

  async requestMoney(params: {
    requesterId: string;
    amountPiasters: number;
    fromPhoneNumber?: string;
    fromQrPayload?: string;
  }) {
    this.validateAmount(params.amountPiasters);
    const fromUserId =
      params.fromPhoneNumber
        ? (await this.users.getByPhone(params.fromPhoneNumber))?.id
        : this.parseQr(params.fromQrPayload);

    if (!fromUserId) {
      throw new BadRequestException("User not found");
    }
    if (fromUserId === params.requesterId) {
      throw new BadRequestException("Cannot request from self");
    }

    const transactionId = createId("txn");
    await this.db.query(
      `INSERT INTO transactions
       (id, type, status, amount_piastres, fee_piastres, from_user_id, to_user_id)
       VALUES ($1, 'REQUEST', 'REQUESTED', $2, 0, $3, $4)`,
      [transactionId, params.amountPiasters, fromUserId, params.requesterId]
    );

    return { transactionId, status: "REQUESTED" };
  }

  async history(userId: string) {
    const result = await this.db.query(
      `SELECT id, type, status, amount_piastres, fee_piastres, from_user_id, to_user_id, created_at
       FROM transactions
       WHERE from_user_id = $1 OR to_user_id = $1
       ORDER BY created_at DESC
       LIMIT 100`,
      [userId]
    );
    return result.rows;
  }
}
