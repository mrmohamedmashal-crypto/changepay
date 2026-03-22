import { NestFactory } from "@nestjs/core";
import { AppModule } from "../app.module";
import { UsersService, UserRecord } from "../modules/users/users.service";
import { WalletsService } from "../modules/wallets/wallets.service";
import { TransactionsService } from "../modules/transactions/transactions.service";
import { MerchantsService } from "../modules/merchants/merchants.service";
import { DbService } from "../infrastructure/db/db.service";
import { createId } from "../common/ids";
import { hashValue } from "../common/crypto";

type SeedUser = {
  id: string;
  phone: string;
  role: UserRecord["role"];
};

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

async function main() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const users = app.get(UsersService);
  const wallets = app.get(WalletsService);
  const transactions = app.get(TransactionsService);
  const merchants = app.get(MerchantsService);
  const db = app.get(DbService);

  const seedBatchId = createId("seed");
  const encryptionKey =
    process.env.ENCRYPTION_KEY ??
    "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";

  const hasPasswordColumnResult = await db.query<{ count: string }>(
    `SELECT COUNT(*)::text AS count
     FROM information_schema.columns
     WHERE table_name = 'users' AND column_name = 'password_hash'`
  );
  const hasPasswordColumn = Number(hasPasswordColumnResult.rows[0].count) > 0;

  async function findOrCreateUser(phone: string, role: UserRecord["role"]) {
    const existing = await users.getByPhone(phone);
    if (existing) {
      return existing;
    }
    return users.createUser(phone, role);
  }

  async function setPasswordHash(userId: string, password: string) {
    const hash = hashValue(password, encryptionKey);
    if (!hasPasswordColumn) {
      return;
    }
    await db.query(`UPDATE users SET password_hash = $1 WHERE id = $2`, [
      hash,
      userId
    ]);
  }

  const admin = await findOrCreateUser("+201000000000", "ADMIN");
  await setPasswordHash(admin.id, "ChangePayAdmin123");

  const normalUsers: SeedUser[] = [];
  for (let index = 1; index <= 5; index += 1) {
    const phone = `+20100000000${index}`;
    const user = await findOrCreateUser(phone, "USER");
    normalUsers.push({ id: user.id, phone: user.phone_number, role: user.role });
    await setPasswordHash(user.id, `User${index}Pass!`);
  }

  const merchantUsers: SeedUser[] = [];
  for (let index = 1; index <= 2; index += 1) {
    const phone = `+20100000010${index}`;
    const user = await findOrCreateUser(phone, "USER");
    const existingMerchant = await db.query<{ id: string }>(
      `SELECT id FROM merchant_accounts WHERE user_id = $1`,
      [user.id]
    );
    if (existingMerchant.rows.length === 0) {
      await merchants.registerMerchant(user.id, `ChangePay Merchant ${index}`);
    }
    merchantUsers.push({
      id: user.id,
      phone: user.phone_number,
      role: "MERCHANT"
    });
    await setPasswordHash(user.id, `Merchant${index}Pass!`);
  }

  const allUsers = [admin, ...normalUsers, ...merchantUsers];

  for (const user of allUsers) {
    await wallets.ensureWallet(user.id);
  }

  await db.query(
    `UPDATE wallets SET balance_piastres = 5000, updated_at = NOW()`
  );

  const participants = [...normalUsers, ...merchantUsers];
  const balances = new Map<string, number>();
  for (const user of participants) {
    balances.set(user.id, 5000);
  }

  const feePiasters = 10;
  for (let index = 0; index < 10; index += 1) {
    let attempts = 0;
    while (attempts < 5) {
      const sender = pickRandom(participants);
      const recipient = pickRandom(
        participants.filter((candidate) => candidate.id !== sender.id)
      );
      const amount = randomInt(25, 200);
      const senderBalance = balances.get(sender.id) ?? 0;
      if (senderBalance < amount + feePiasters) {
        attempts += 1;
        continue;
      }
      await transactions.sendMoney({
        senderId: sender.id,
        amountPiasters: amount,
        recipientPhoneNumber: recipient.phone
      });
      balances.set(sender.id, senderBalance - amount - feePiasters);
      balances.set(recipient.id, (balances.get(recipient.id) ?? 0) + amount);
      break;
    }
  }

  await app.close();
  process.stdout.write(`Seeded database with batch ${seedBatchId}\n`);
}

main().catch((error) => {
  process.stderr.write(`Seed failed: ${error}\n`);
  process.exit(1);
});
