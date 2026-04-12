/**
 * classroomApi.ts
 * Client-side helpers for the Classroom Mode real-time session API.
 * HTTP calls go to /api/classroom/* (proxied to the API server).
 * Real-time events use native WebSocket with exponential-backoff auto-reconnect.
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
  | { type: "executed"; result: ClassroomAllocation | null }
  | { type: "pong" }
  | { type: "error"; message: string };

const BASE = "/api/classroom";

// ── HTTP helpers ──────────────────────────────────────────────────────────────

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

// ── WebSocket subscription with exponential-backoff auto-reconnect ────────────

function getWsUrl(id: string): string {
  const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
  return `${proto}//${window.location.host}/api/classroom/${id.toUpperCase()}/ws`;
}

export function subscribeToEvents(
  id: string,
  onMessage: (msg: SSEMessage) => void,
  onError?: () => void
): () => void {
  let closed = false;
  let ws: WebSocket | null = null;
  let reconnectTimer: ReturnType<typeof setTimeout> | undefined;
  let pingTimer: ReturnType<typeof setInterval> | undefined;
  let delay = 1000; // ms, doubles on each failure up to 30 s

  function connect() {
    if (closed) return;

    ws = new WebSocket(getWsUrl(id));

    ws.onopen = () => {
      delay = 1000; // reset backoff on success
      // Send a ping every 20 s to keep the connection alive through proxies
      pingTimer = setInterval(() => {
        if (ws?.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: "ping" }));
        }
      }, 20_000);
    };

    ws.onmessage = (e: MessageEvent) => {
      try {
        const msg = JSON.parse(e.data as string) as SSEMessage;
        if (msg.type !== "pong") onMessage(msg);
      } catch {}
    };

    ws.onerror = () => {
      onError?.();
    };

    ws.onclose = () => {
      clearInterval(pingTimer);
      if (!closed) {
        // Exponential backoff: 1 s, 2 s, 4 s, … capped at 30 s
        reconnectTimer = setTimeout(() => {
          delay = Math.min(delay * 2, 30_000);
          connect();
        }, delay);
      }
    };
  }

  connect();

  return () => {
    closed = true;
    clearTimeout(reconnectTimer);
    clearInterval(pingTimer);
    ws?.close();
  };
}
