import fs from "fs";
import path from "path";
import { Client } from "pg";
import dotenv from "dotenv";

type Migration = {
  name: string;
  sql: string;
};

async function loadMigrations(dir: string): Promise<Migration[]> {
  const files = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".sql"))
    .sort();
  return files.map((file) => ({
    name: file,
    sql: fs.readFileSync(path.join(dir, file), "utf8")
  }));
}

async function main() {
  const root = path.resolve(__dirname, "../../../..");
  dotenv.config({ path: path.join(root, ".env") });
  const migrationsDir = path.join(root, "infra", "db", "migrations");
  const client = new Client({
    connectionString: process.env.DATABASE_URL
  });
  await client.connect();
  await client.query(
    `CREATE TABLE IF NOT EXISTS schema_migrations (
      id SERIAL PRIMARY KEY,
      name TEXT UNIQUE NOT NULL,
      applied_at TIMESTAMP NOT NULL DEFAULT NOW()
    )`
  );

  const migrations = await loadMigrations(migrationsDir);
  for (const migration of migrations) {
    const exists = await client.query(
      `SELECT 1 FROM schema_migrations WHERE name = $1`,
      [migration.name]
    );
    if (exists.rows.length > 0) {
      continue;
    }
    await client.query("BEGIN");
    try {
      await client.query(migration.sql);
      await client.query(`INSERT INTO schema_migrations (name) VALUES ($1)`, [
        migration.name
      ]);
      await client.query("COMMIT");
      process.stdout.write(`Applied ${migration.name}\n`);
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    }
  }
  await client.end();
}

main().catch((error) => {
  process.stderr.write(`Migration failed: ${error}\n`);
  process.exit(1);
});
