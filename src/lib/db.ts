/**
 * 데이터베이스 연결.
 * Vercel에 연결한 Neon이 넣어 주는 DATABASE_URL을 씁니다.
 * DATABASE_URL이 "pglite:"로 시작하면 테스트용 메모리 데이터베이스를 씁니다.
 */

type Row = Record<string, unknown>;
type Runner = (text: string, params?: unknown[]) => Promise<Row[]>;

let runner: Runner | null = null;
let ready: Promise<void> | null = null;

function dbUrl() {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
}

export function dbConfigured() {
  return Boolean(dbUrl());
}

async function getRunner(): Promise<Runner> {
  if (runner) return runner;
  const url = dbUrl();
  if (!url) throw new Error("DATABASE_URL is not set");

  if (url.startsWith("pglite:")) {
    const { PGlite } = await import("@electric-sql/pglite");
    const g = globalThis as unknown as { __pglite?: InstanceType<typeof PGlite> };
    g.__pglite ??= new PGlite();
    const db = g.__pglite;
    runner = async (text, params = []) => (await db.query<Row>(text, params as unknown[])).rows;
  } else {
    const { neon } = await import("@neondatabase/serverless");
    const sql = neon(url);
    runner = async (text, params = []) => (await sql.query(text, params as unknown[])) as Row[];
  }
  return runner;
}

async function init(run: Runner) {
  await run(`
    CREATE TABLE IF NOT EXISTS inquiries (
      id SERIAL PRIMARY KEY,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      company TEXT NOT NULL,
      contact_name TEXT NOT NULL,
      position TEXT,
      phone TEXT NOT NULL,
      email TEXT,
      industry TEXT,
      headcount TEXT,
      due TEXT,
      message TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT '접수',
      answer TEXT,
      answered_at TIMESTAMPTZ
    )
  `);
}

export async function q<T = Row>(text: string, params: unknown[] = []): Promise<T[]> {
  const run = await getRunner();
  if (!ready) {
    ready = init(run).catch((e) => {
      ready = null;
      throw e;
    });
  }
  await ready;
  return (await run(text, params)) as T[];
}
