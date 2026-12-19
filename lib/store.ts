import type { EvaluationResult } from "./evaluation";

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
  contestants: Map<string, Contestant>;
  ranking: RankingEntry[];
}

const competitions = new Map<string, Competition>();
const contestants = new Map<string, Contestant>();

function generateId(): string {
  return Math.random().toString(36).slice(2, 11);
}

export function createCompetition(name: string): Competition {
  const id = generateId();
  const competition: Competition = {
    id,
    name,
    status: "open",
    createdAt: Date.now(),
    contestants: new Map(),
    ranking: [],
  };
  competitions.set(id, competition);
  return competition;
}

export function getCompetition(id: string): Competition | undefined {
  return competitions.get(id);
}

export function listCompetitions(): Competition[] {
  return Array.from(competitions.values()).sort(
    (a, b) => b.createdAt - a.createdAt,
  );
}

export function addContestant(
  competitionId: string,
  name: string,
  imageUrl: string,
): Contestant | null {
  const competition = competitions.get(competitionId);
  if (!competition) return null;
  const id = generateId();
  const contestant: Contestant = {
    id,
    name,
    imageUrl,
    result: null,
  };
  competition.contestants.set(id, contestant);
  contestants.set(id, contestant);
  return contestant;
}

export function setContestantResult(
  contestantId: string,
  result: EvaluationResult,
): Contestant | null {
  const contestant = contestants.get(contestantId);
  if (!contestant) return null;
  contestant.result = result;
  contestants.set(contestantId, contestant);
  const competition = Array.from(competitions.values()).find((entry) =>
    entry.contestants.has(contestantId),
  );
  if (competition) competition.status = "evaluating";
  return contestant;
}

export function getContestant(id: string): Contestant | undefined {
  return contestants.get(id);
}

export function finalizeCompetition(id: string): Competition | undefined {
  const competition = competitions.get(id);
  if (!competition) return undefined;
  const evaluated = Array.from(competition.contestants.values()).filter(
    (contestant) => contestant.result,
  );
  evaluated.sort(
    (a, b) => (b.result?.final_score ?? 0) - (a.result?.final_score ?? 0),
  );
  const ranking: RankingEntry[] = evaluated.map((contestant, index) => ({
    position: index + 1,
    contestant,
  }));
  ranking.forEach((entry, index) => {
    entry.contestant.position = entry.position;
  });
  competition.ranking = ranking;
  competition.status = "finalized";
  competitions.set(id, competition);
  return competition;
}
