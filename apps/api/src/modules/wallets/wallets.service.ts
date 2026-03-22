import { Injectable, BadRequestException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { DbService } from "../../infrastructure/db/db.service";
import { createId } from "../../common/ids";
import { encrypt } from "../../common/crypto";

export type WalletRecord = {
  id: string;
  user_id: string;
  balance_piastres: number;
  currency: string;
};

@Injectable()
export class WalletsService {
  constructor(private readonly db: DbService, private readonly config: ConfigService) {}

  async ensureWallet(userId: string): Promise<WalletRecord> {
    const existing = await this.db.query<WalletRecord>(
      `SELECT id, user_id, balance_piastres, currency
       FROM wallets
       WHERE user_id = $1`,
      [userId]
    );
    if (existing.rows[0]) {
      return existing.rows[0];
    }
    const walletId = createId("wlt");
    const created = await this.db.query<WalletRecord>(
      `INSERT INTO wallets (id, user_id, balance_piastres, currency)
       VALUES ($1, $2, 0, 'EGP')
       RETURNING id, user_id, balance_piastres, currency`,
      [walletId, userId]
    );
    return created.rows[0];
  }

  async getWallet(userId: string): Promise<WalletRecord> {
    const result = await this.db.query<WalletRecord>(
      `SELECT id, user_id, balance_piastres, currency
       FROM wallets
       WHERE user_id = $1`,
      [userId]
    );
    if (!result.rows[0]) {
      return this.ensureWallet(userId);
    }
    return result.rows[0];
  }

  async addFunds(
    userId: string,
    amountPiasters: number,
    externalReference: string
  ): Promise<{ balancePiasters: number; transactionId: string }> {
    if (amountPiasters <= 0) {
      throw new BadRequestException("Invalid amount");
    }
    return this.db.tx(async (client) => {
      const wallet = await client.query<WalletRecord>(
        `SELECT id, balance_piastres
         FROM wallets
         WHERE user_id = $1
         FOR UPDATE`,
        [userId]
      );
      if (!wallet.rows[0]) {
        throw new BadRequestException("Wallet not found");
      }
      const newBalance = wallet.rows[0].balance_piastres + amountPiasters;
      await client.query(
        `UPDATE wallets SET balance_piastres = $1, updated_at = NOW()
         WHERE id = $2`,
        [newBalance, wallet.rows[0].id]
      );
      const transactionId = createId("txn");
      const key = this.config.get<string>("ENCRYPTION_KEY");
      const securedReference = key
        ? encrypt(externalReference, key)
        : externalReference;
      await client.query(
        `INSERT INTO transactions
         (id, type, status, amount_piastres, fee_piastres, from_user_id, to_user_id, metadata)
         VALUES ($1, 'ADD', 'COMPLETED', $2, 0, $3, $3, $4)`,
        [
          transactionId,
          amountPiasters,
          userId,
          JSON.stringify({ externalReference: securedReference })
        ]
      );
      return { balancePiasters: newBalance, transactionId };
    });
  }

  async withdrawFunds(
    userId: string,
    amountPiasters: number,
    externalWallet: string
  ): Promise<{ balancePiasters: number; transactionId: string }> {
    if (amountPiasters <= 0) {
      throw new BadRequestException("Invalid amount");
    }
    return this.db.tx(async (client) => {
      const wallet = await client.query<WalletRecord>(
        `SELECT id, balance_piastres
         FROM wallets
         WHERE user_id = $1
         FOR UPDATE`,
        [userId]
      );
      if (!wallet.rows[0]) {
        throw new BadRequestException("Wallet not found");
      }
      if (wallet.rows[0].balance_piastres < amountPiasters) {
        throw new BadRequestException("Insufficient balance");
      }
      const newBalance = wallet.rows[0].balance_piastres - amountPiasters;
      await client.query(
        `UPDATE wallets SET balance_piastres = $1, updated_at = NOW()
         WHERE id = $2`,
        [newBalance, wallet.rows[0].id]
      );
      const transactionId = createId("txn");
      const key = this.config.get<string>("ENCRYPTION_KEY");
      const securedWallet = key ? encrypt(externalWallet, key) : externalWallet;
      await client.query(
        `INSERT INTO transactions
         (id, type, status, amount_piastres, fee_piastres, from_user_id, to_user_id, metadata)
         VALUES ($1, 'WITHDRAW', 'COMPLETED', $2, 0, $3, $3, $4)`,
        [
          transactionId,
          amountPiasters,
          userId,
          JSON.stringify({ externalWallet: securedWallet })
        ]
      );
      return { balancePiasters: newBalance, transactionId };
    });
  }
}
