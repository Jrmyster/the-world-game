/**
 * classroomApi.ts
 * Client-side helpers for the Classroom Mode real-time session API.
 * All calls go to /api/classroom/* which is proxied to the API server.
 */

export interface ClassroomAllocation {
  renewableEnergy: number;
  foodDistribution: number;
  waterInfrastructure: number;
  education: number;
  healthcare: number;
  militaryDisarmament: number;
  researchAndDev: number;
}

export interface SessionState {
  sessionId: string;
  voteCount: number;
  status: "open" | "executed";
  result: ClassroomAllocation | null;
}

export type SSEMessage =
  | { type: "init"; voteCount: number; status: "open" | "executed"; result: ClassroomAllocation | null }
  | { type: "vote_update"; voteCount: number }
  | { type: "executed"; result: ClassroomAllocation | null };

const BASE = "/api/classroom";

export async function createSession(): Promise<{ sessionId: string; hostToken: string }> {
  const res = await fetch(`${BASE}/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error("Failed to create session");
  return res.json() as Promise<{ sessionId: string; hostToken: string }>;
}

export async function getSession(id: string): Promise<SessionState> {
  const res = await fetch(`${BASE}/${id.toUpperCase()}`);
  if (!res.ok) throw new Error("Session not found");
  return res.json() as Promise<SessionState>;
}

export async function submitVote(
  id: string,
  studentId: string,
  allocation: ClassroomAllocation
): Promise<void> {
  const res = await fetch(`${BASE}/${id.toUpperCase()}/vote`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ studentId, allocation }),
  });
  if (!res.ok) throw new Error("Failed to submit vote");
}

export async function executeSession(
  id: string,
  hostToken: string
): Promise<{ result: ClassroomAllocation | null }> {
  const res = await fetch(`${BASE}/${id.toUpperCase()}/execute`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ hostToken }),
  });
  if (!res.ok) throw new Error("Failed to execute session");
  return res.json() as Promise<{ result: ClassroomAllocation | null }>;
}

export function subscribeToEvents(
  id: string,
  onMessage: (msg: SSEMessage) => void,
  onError?: () => void
): () => void {
  const es = new EventSource(`${BASE}/${id.toUpperCase()}/events`);
  es.onmessage = (e) => {
    try { onMessage(JSON.parse(e.data) as SSEMessage); } catch {}
  };
  if (onError) es.onerror = onError;
  return () => es.close();
}
