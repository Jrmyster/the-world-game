import { Router, type Request, type Response } from "express";
import { WebSocket, type RawData } from "ws";
import type { IncomingMessage } from "http";

// ── Types ──────────────────────────────────────────────────────────────────────

export interface ResourceAllocation {
  renewableEnergy: number;
  foodDistribution: number;
  waterInfrastructure: number;
  education: number;
  healthcare: number;
  militaryDisarmament: number;
  researchAndDev: number;
}

const ALLOCATION_KEYS: (keyof ResourceAllocation)[] = [
  "renewableEnergy", "foodDistribution", "waterInfrastructure",
  "education", "healthcare", "militaryDisarmament", "researchAndDev",
];

interface Session {
  id: string;
  hostToken: string;
  votes: Record<string, ResourceAllocation>;
  status: "open" | "executed";
  result?: ResourceAllocation;
  createdAt: number;
  wsClients: Set<WebSocket>;
}

// ── In-memory store ────────────────────────────────────────────────────────────

const sessions = new Map<string, Session>();

// Auto-expire sessions older than 2 hours
setInterval(() => {
  const cutoff = Date.now() - 2 * 60 * 60 * 1000;
  for (const [id, session] of sessions) {
    if (session.createdAt < cutoff) {
      for (const ws of session.wsClients) {
        try { ws.close(1001, "Session expired"); } catch {}
      }
      sessions.delete(id);
    }
  }
}, 10 * 60 * 1000);

// ── Helpers ────────────────────────────────────────────────────────────────────

const ID_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function generateId(): string {
  return Array.from({ length: 4 }, () =>
    ID_CHARS[Math.floor(Math.random() * ID_CHARS.length)]
  ).join("");
}

function generateToken(): string {
  return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
}

function broadcast(session: Session, data: object): void {
  const msg = JSON.stringify(data);
  for (const client of session.wsClients) {
    if (client.readyState === WebSocket.OPEN) {
      try { client.send(msg); } catch {}
    }
  }
}

function computeAverage(votes: Record<string, ResourceAllocation>): ResourceAllocation | null {
  const list = Object.values(votes);
  if (list.length === 0) return null;
  const sum = Object.fromEntries(ALLOCATION_KEYS.map((k) => [k, 0])) as Record<keyof ResourceAllocation, number>;
  for (const v of list) {
    for (const k of ALLOCATION_KEYS) sum[k] += v[k] ?? 0;
  }
  const n = list.length;
  return Object.fromEntries(ALLOCATION_KEYS.map((k) => [k, Math.round(sum[k] / n)])) as ResourceAllocation;
}

// ── WebSocket handler (attached in index.ts) ───────────────────────────────────

export function handleClassroomWS(ws: WebSocket, req: IncomingMessage): void {
  const url = req.url ?? "";
  // Matches both /classroom/XXXX/ws and /api/classroom/XXXX/ws
  const match = url.match(/\/classroom\/([A-Z0-9]{2,8})\/ws/i);
  if (!match) {
    ws.close(1008, "Invalid path");
    return;
  }

  const sessionId = match[1].toUpperCase();
  const session = sessions.get(sessionId);
  if (!session) {
    ws.send(JSON.stringify({ type: "error", message: "Session not found" }));
    ws.close(1008, "Session not found");
    return;
  }

  // Register client
  session.wsClients.add(ws);

  // Send init state immediately
  ws.send(JSON.stringify({
    type: "init",
    voteCount: Object.keys(session.votes).length,
    status: session.status,
    result: session.result ?? null,
  }));

  // Handle pings for keepalive
  ws.on("message", (raw: RawData) => {
    try {
      const msg = JSON.parse(raw.toString()) as { type?: string };
      if (msg.type === "ping") ws.send(JSON.stringify({ type: "pong" }));
    } catch {}
  });

  ws.on("close", () => session.wsClients.delete(ws));
  ws.on("error", () => {
    try { ws.close(); } catch {}
    session.wsClients.delete(ws);
  });
}

// ── Router ────────────────────────────────────────────────────────────────────

const router = Router();

// POST /classroom/create
router.post("/classroom/create", (_req: Request, res: Response) => {
  let id: string;
  do { id = generateId(); } while (sessions.has(id));

  const session: Session = {
    id,
    hostToken: generateToken(),
    votes: {},
    status: "open",
    createdAt: Date.now(),
    wsClients: new Set(),
  };
  sessions.set(id, session);
  res.json({ sessionId: id, hostToken: session.hostToken });
});

// GET /classroom/:id
router.get("/classroom/:id", (req: Request, res: Response) => {
  const session = sessions.get(req.params.id.toUpperCase());
  if (!session) { res.status(404).json({ error: "Session not found" }); return; }
  res.json({
    sessionId: session.id,
    voteCount: Object.keys(session.votes).length,
    status: session.status,
    result: session.result ?? null,
  });
});

// POST /classroom/:id/vote
router.post("/classroom/:id/vote", (req: Request, res: Response) => {
  const session = sessions.get(req.params.id.toUpperCase());
  if (!session) { res.status(404).json({ error: "Session not found" }); return; }
  if (session.status !== "open") { res.status(400).json({ error: "Session already executed" }); return; }

  const { studentId, allocation } = req.body as { studentId?: string; allocation?: ResourceAllocation };
  if (!studentId || !allocation) { res.status(400).json({ error: "Missing studentId or allocation" }); return; }

  session.votes[studentId] = allocation;
  const voteCount = Object.keys(session.votes).length;
  broadcast(session, { type: "vote_update", voteCount });
  res.json({ ok: true, voteCount });
});

// POST /classroom/:id/execute
router.post("/classroom/:id/execute", (req: Request, res: Response) => {
  const session = sessions.get(req.params.id.toUpperCase());
  if (!session) { res.status(404).json({ error: "Session not found" }); return; }
  if ((req.body as { hostToken?: string }).hostToken !== session.hostToken) {
    res.status(403).json({ error: "Invalid host token" }); return;
  }
  if (session.status === "executed") { res.json({ ok: true, result: session.result ?? null }); return; }

  const result = computeAverage(session.votes);
  session.status = "executed";
  session.result = result ?? undefined;

  broadcast(session, { type: "executed", result });
  res.json({ ok: true, result });
});

export default router;
