import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.POSTGRES_URL || process.env.DATABASE_URL || "");

let initialized = false;

export async function initDb() {
  if (initialized) return;

  await sql`
    CREATE TABLE IF NOT EXISTS competitions (
      id VARCHAR(20) PRIMARY KEY,
      name TEXT NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'open',
      created_at BIGINT NOT NULL
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS contestants (
      id VARCHAR(20) PRIMARY KEY,
      competition_id VARCHAR(20) NOT NULL REFERENCES competitions(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      image_url TEXT NOT NULL,
      result JSONB,
      position INTEGER,
      created_at BIGINT NOT NULL
    )
  `;

  await sql`
    CREATE INDEX IF NOT EXISTS idx_contestants_competition ON contestants(competition_id)
  `;

  initialized = true;
}

export { sql };
