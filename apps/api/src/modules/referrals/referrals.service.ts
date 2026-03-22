import { Injectable } from "@nestjs/common";
import { DbService } from "../../infrastructure/db/db.service";
import { UsersService } from "../users/users.service";
import { createId } from "../../common/ids";

@Injectable()
export class ReferralsService {
  constructor(private readonly db: DbService, private readonly users: UsersService) {}

  async createReferral(referrerId: string, refereePhoneNumber: string) {
    const referee = await this.users.getByPhone(refereePhoneNumber);
    const referralId = createId("ref");
    await this.db.query(
      `INSERT INTO referrals (id, referrer_user_id, referee_user_id, status, reward_piastres)
       VALUES ($1, $2, $3, 'PENDING', 0)`,
      [referralId, referrerId, referee?.id ?? null]
    );
    return { referralId, status: "PENDING" };
  }

  async listForUser(userId: string) {
    const result = await this.db.query(
      `SELECT id, referrer_user_id, referee_user_id, status, reward_piastres, created_at
       FROM referrals
       WHERE referrer_user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );
    return result.rows;
  }
}

