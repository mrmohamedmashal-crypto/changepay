import { BadRequestException, Injectable } from "@nestjs/common";
import { DbService } from "../../infrastructure/db/db.service";
import { TransactionsService } from "../transactions/transactions.service";
import { createId } from "../../common/ids";

@Injectable()
export class MerchantsService {
  constructor(
    private readonly db: DbService,
    private readonly transactions: TransactionsService
  ) {}

  async registerMerchant(userId: string, displayName: string) {
    const merchantId = createId("mrc");
    const merchantCode = createId("code");

    await this.db.tx(async (client) => {
      await client.query(
        `INSERT INTO merchant_accounts (id, user_id, merchant_code, display_name, status)
         VALUES ($1, $2, $3, $4, 'ACTIVE')`,
        [merchantId, userId, merchantCode, displayName]
      );
      await client.query(`UPDATE users SET role = 'MERCHANT' WHERE id = $1`, [
        userId
      ]);
    });

    return { merchantId, merchantCode, displayName };
  }

  async payMerchant(params: {
    payerId: string;
    merchantCode: string;
    amountPiasters: number;
  }) {
    const merchant = await this.db.query<{
      user_id: string;
    }>(
      `SELECT user_id FROM merchant_accounts WHERE merchant_code = $1 AND status = 'ACTIVE'`,
      [params.merchantCode]
    );
    if (!merchant.rows[0]) {
      throw new BadRequestException("Merchant not found");
    }
    return this.transactions.sendMoney({
      senderId: params.payerId,
      amountPiasters: params.amountPiasters,
      recipientPhoneNumber: undefined,
      recipientQrPayload: `changepay:user:${merchant.rows[0].user_id}`
    });
  }
}
