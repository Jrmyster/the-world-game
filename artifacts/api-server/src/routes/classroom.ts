import { Router, type Request, type Response } from "express";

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
  sseClients: Response[];
}

// ── In-memory store ────────────────────────────────────────────────────────────

const sessions = new Map<string, Session>();

// Auto-expire sessions older than 2 hours
setInterval(() => {
  const cutoff = Date.now() - 2 * 60 * 60 * 1000;
  for (const [id, session] of sessions) {
    if (session.createdAt < cutoff) {
      session.sseClients.forEach((c) => { try { c.end(); } catch {} });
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
  const msg = `data: ${JSON.stringify(data)}\n\n`;
  session.sseClients = session.sseClients.filter((client) => {
    try { client.write(msg); return true; }
    catch { return false; }
  });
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
    sseClients: [],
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

// GET /classroom/:id/events  — SSE stream
router.get("/classroom/:id/events", (req: Request, res: Response) => {
  const session = sessions.get(req.params.id.toUpperCase());
  if (!session) { res.status(404).json({ error: "Session not found" }); return; }

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no");
  res.flushHeaders();

  res.write(
    `data: ${JSON.stringify({
      type: "init",
      voteCount: Object.keys(session.votes).length,
      status: session.status,
      result: session.result ?? null,
    })}\n\n`
  );

  session.sseClients.push(res);
  req.on("close", () => {
    session.sseClients = session.sseClients.filter((c) => c !== res);
  });
});

export default router;
