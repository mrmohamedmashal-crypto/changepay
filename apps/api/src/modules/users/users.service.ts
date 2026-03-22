import { Injectable, NotFoundException } from "@nestjs/common";
import { DbService } from "../../infrastructure/db/db.service";
import { createId } from "../../common/ids";

export type UserRecord = {
  id: string;
  phone_number: string;
  role: "USER" | "MERCHANT" | "ADMIN";
  status: "ACTIVE" | "FROZEN";
};

@Injectable()
export class UsersService {
  constructor(private readonly db: DbService) {}

  async createUser(phoneNumber: string, role: UserRecord["role"]): Promise<UserRecord> {
    const id = createId("usr");
    const result = await this.db.query<UserRecord>(
      `INSERT INTO users (id, phone_number, role, status)
       VALUES ($1, $2, $3, 'ACTIVE')
       RETURNING id, phone_number, role, status`,
      [id, phoneNumber, role]
    );
    return result.rows[0];
  }

  async getByPhone(phoneNumber: string): Promise<UserRecord | null> {
    const result = await this.db.query<UserRecord>(
      `SELECT id, phone_number, role, status
       FROM users
       WHERE phone_number = $1`,
      [phoneNumber]
    );
    return result.rows[0] ?? null;
  }

  async getById(id: string): Promise<UserRecord> {
    const result = await this.db.query<UserRecord>(
      `SELECT id, phone_number, role, status
       FROM users
       WHERE id = $1`,
      [id]
    );
    const user = result.rows[0];
    if (!user) {
      throw new NotFoundException("User not found");
    }
    return user;
  }

  async freezeUser(userId: string, reason: string): Promise<void> {
    await this.db.query(
      `UPDATE users SET status = 'FROZEN', freeze_reason = $2 WHERE id = $1`,
      [userId, reason]
    );
  }
}

