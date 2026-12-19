import type { EvaluationResult } from "./evaluation";
import { initDb, sql } from "./db";

export type { EvaluationResult } from "./evaluation";

export interface Contestant {
  id: string;
  name: string;
  imageUrl: string;
  result: EvaluationResult | null;
  position?: number;
}

export interface RankingEntry {
  position: number;
  contestant: Contestant;
}

export interface Competition {
  id: string;
  name: string;
  status: "open" | "evaluating" | "finalized";
  createdAt: number;
  contestants: Contestant[];
  ranking: RankingEntry[];
}

function generateId(): string {
  return Math.random().toString(36).slice(2, 11);
}

interface CompetitionRow {
  id: string;
  name: string;
  status: "open" | "evaluating" | "finalized";
  created_at: string;
}

interface ContestantRow {
  id: string;
  competition_id: string;
  name: string;
  image_url: string;
  result: EvaluationResult | null;
  position: number | null;
  created_at: string;
}

function rowToContestant(row: ContestantRow): Contestant {
  return {
    id: row.id,
    name: row.name,
    imageUrl: row.image_url,
    result: row.result,
    position: row.position ?? undefined,
  };
}

async function loadCompetition(id: string): Promise<Competition | undefined> {
  const compRows = (await sql`
    SELECT * FROM competitions WHERE id = ${id}
  `) as CompetitionRow[];
  if (compRows.length === 0) return undefined;
  const comp = compRows[0];

  const contestantRows = (await sql`
    SELECT * FROM contestants WHERE competition_id = ${id} ORDER BY created_at ASC
  `) as ContestantRow[];

  const contestants = contestantRows.map(rowToContestant);

  // Build ranking from contestants with results
  const evaluated = contestants.filter((c) => c.result);
  evaluated.sort((a, b) => (b.result?.final_score ?? 0) - (a.result?.final_score ?? 0));
  const ranking: RankingEntry[] = evaluated.map((contestant, index) => ({
    position: index + 1,
    contestant,
  }));

  return {
    id: comp.id,
    name: comp.name,
    status: comp.status,
    createdAt: Number(comp.created_at),
    contestants,
    ranking,
  };
}

export async function createCompetition(name: string): Promise<Competition> {
  await initDb();
  const id = generateId();
  const createdAt = Date.now();
  await sql`
    INSERT INTO competitions (id, name, status, created_at)
    VALUES (${id}, ${name}, 'open', ${createdAt})
  `;
  return {
    id,
    name,
    status: "open",
    createdAt,
    contestants: [],
    ranking: [],
  };
}

export async function getCompetition(id: string): Promise<Competition | undefined> {
  await initDb();
  return loadCompetition(id);
}

export async function listCompetitions(): Promise<Competition[]> {
  await initDb();
  const rows = (await sql`
    SELECT * FROM competitions ORDER BY created_at DESC
  `) as CompetitionRow[];
  const competitions: Competition[] = [];
  for (const row of rows) {
    const comp = await loadCompetition(row.id);
    if (comp) competitions.push(comp);
  }
  return competitions;
}

export async function addContestant(
  competitionId: string,
  name: string,
  imageUrl: string,
): Promise<Contestant | null> {
  await initDb();
  const rows = await sql`SELECT id FROM competitions WHERE id = ${competitionId}`;
  if (rows.length === 0) return null;

  const id = generateId();
  const createdAt = Date.now();
  await sql`
    INSERT INTO contestants (id, competition_id, name, image_url, created_at)
    VALUES (${id}, ${competitionId}, ${name}, ${imageUrl}, ${createdAt})
  `;
  return {
    id,
    name,
    imageUrl,
    result: null,
  };
}

export async function setContestantResult(
  contestantId: string,
  result: EvaluationResult,
): Promise<Contestant | null> {
  await initDb();
  const rows = (await sql`
    UPDATE contestants SET result = ${JSON.stringify(result)}
    WHERE id = ${contestantId}
    RETURNING *
  `) as ContestantRow[];
  if (rows.length === 0) return null;

  // Update competition status to 'evaluating'
  await sql`
    UPDATE competitions SET status = 'evaluating'
    WHERE id = (SELECT competition_id FROM contestants WHERE id = ${contestantId})
  `;

  return rowToContestant(rows[0]);
}

export async function getContestant(id: string): Promise<Contestant | undefined> {
  await initDb();
  const rows = (await sql`
    SELECT * FROM contestants WHERE id = ${id}
  `) as ContestantRow[];
  if (rows.length === 0) return undefined;
  return rowToContestant(rows[0]);
}

export async function finalizeCompetition(id: string): Promise<Competition | undefined> {
  await initDb();
  const rows = await sql`SELECT id FROM competitions WHERE id = ${id}`;
  if (rows.length === 0) return undefined;

  // Get all evaluated contestants sorted by score
  const evaluated = (await sql`
    SELECT * FROM contestants
    WHERE competition_id = ${id} AND result IS NOT NULL
    ORDER BY (result->>'final_score')::int DESC
  `) as ContestantRow[];

  // Assign positions
  for (let i = 0; i < evaluated.length; i++) {
    await sql`
      UPDATE contestants SET position = ${i + 1} WHERE id = ${evaluated[i].id}
    `;
  }

  // Mark competition as finalized
  await sql`
    UPDATE competitions SET status = 'finalized' WHERE id = ${id}
  `;

  return loadCompetition(id);
}
