import { Injectable } from "@nestjs/common";
import { DbService } from "../../infrastructure/db/db.service";
import { createId } from "../../common/ids";

@Injectable()
export class FraudService {
  constructor(private readonly db: DbService) {}

  async evaluateTransaction(payload: {
    transactionId: string;
    senderId: string;
    recipientId: string;
    amountPiasters: number;
  }) {
    const velocity = await this.db.query<{ count: string }>(
      `SELECT COUNT(*) FROM transactions
       WHERE from_user_id = $1
         AND type = 'TRANSFER'
         AND created_at > NOW() - INTERVAL '5 minutes'`,
      [payload.senderId]
    );

    const volume = await this.db.query<{ total: string }>(
      `SELECT COALESCE(SUM(amount_piastres), 0) AS total
       FROM transactions
       WHERE from_user_id = $1
         AND type = 'TRANSFER'
         AND created_at > NOW() - INTERVAL '10 minutes'`,
      [payload.senderId]
    );

    const velocityCount = Number(velocity.rows[0].count);
    const volumeTotal = Number(volume.rows[0].total);

    if (velocityCount > 10) {
      await this.flag(payload, "VELOCITY_HIGH", "HIGH");
    }
    if (volumeTotal > 5000) {
      await this.flag(payload, "VOLUME_SPIKE", "MEDIUM");
    }
  }

  private async flag(
    payload: { transactionId: string; senderId: string },
    rule: string,
    severity: "LOW" | "MEDIUM" | "HIGH"
  ) {
    await this.db.query(
      `INSERT INTO fraud_flags (id, user_id, transaction_id, rule, severity, status)
       VALUES ($1, $2, $3, $4, $5, 'OPEN')`,
      [createId("fraud"), payload.senderId, payload.transactionId, rule, severity]
    );
  }
}

