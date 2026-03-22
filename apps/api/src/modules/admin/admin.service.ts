import { Injectable } from "@nestjs/common";
import { DbService } from "../../infrastructure/db/db.service";
import { createId } from "../../common/ids";
import { WalletsService } from "../wallets/wallets.service";

@Injectable()
export class AdminService {
  constructor(private readonly db: DbService, private readonly wallets: WalletsService) {}

  async getOverview() {
    const users = await this.db.query<{ count: string }>(
      `SELECT COUNT(*) FROM users`
    );
    const transactions = await this.db.query<{ count: string }>(
      `SELECT COUNT(*) FROM transactions WHERE created_at::date = CURRENT_DATE`
    );
    const balances = await this.db.query<{ total: string }>(
      `SELECT COALESCE(SUM(balance_piastres), 0) AS total FROM wallets`
    );
    return {
      totalUsers: Number(users.rows[0].count),
      dailyTransactions: Number(transactions.rows[0].count),
      totalBalancePiasters: Number(balances.rows[0].total)
    };
  }

  async getDailyTransactions(date: string) {
    const result = await this.db.query(
      `SELECT id, type, status, amount_piastres, fee_piastres, from_user_id, to_user_id, created_at
       FROM transactions
       WHERE created_at::date = $1::date
       ORDER BY created_at DESC`,
      [date]
    );
    return result.rows;
  }

  async getWalletBalances() {
    const result = await this.db.query(
      `SELECT w.id, w.user_id, w.balance_piastres, w.currency, u.phone_number
       FROM wallets w
       JOIN users u ON u.id = w.user_id
       ORDER BY w.balance_piastres DESC
       LIMIT 200`
    );
    return result.rows;
  }

  async getFraudFlags() {
    const result = await this.db.query(
      `SELECT id, user_id, transaction_id, rule, severity, status, created_at
       FROM fraud_flags
       ORDER BY created_at DESC
       LIMIT 200`
    );
    return result.rows;
  }

  async freezeAccount(adminId: string, userId: string, reason: string) {
    await this.db.tx(async (client) => {
      await client.query(
        `UPDATE users SET status = 'FROZEN', freeze_reason = $2 WHERE id = $1`,
        [userId, reason]
      );
      await client.query(
        `INSERT INTO admin_logs (id, admin_id, action, entity_type, entity_id, metadata)
         VALUES ($1, $2, 'FREEZE_ACCOUNT', 'USER', $3, $4)`,
        [createId("log"), adminId, userId, JSON.stringify({ reason })]
      );
    });
    return { status: "FROZEN" };
  }

  async rewardReferral(adminId: string, referralId: string, amountPiasters: number) {
    const referral = await this.db.query<{
      id: string;
      referrer_user_id: string;
    }>(
      `SELECT id, referrer_user_id FROM referrals WHERE id = $1`,
      [referralId]
    );
    if (!referral.rows[0]) {
      return { status: "NOT_FOUND" };
    }
    await this.wallets.addFunds(
      referral.rows[0].referrer_user_id,
      amountPiasters,
      `referral:${referralId}`
    );
    await this.db.query(
      `UPDATE referrals SET reward_piastres = $2, status = 'REWARDED' WHERE id = $1`,
      [referralId, amountPiasters]
    );
    await this.db.query(
      `INSERT INTO admin_logs (id, admin_id, action, entity_type, entity_id, metadata)
       VALUES ($1, $2, 'REFERRAL_REWARD', 'REFERRAL', $3, $4)`,
      [createId("log"), adminId, referralId, JSON.stringify({ amountPiasters })]
    );
    return { status: "REWARDED" };
  }
}
