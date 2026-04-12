import { useEffect, useRef, useCallback } from "react";

// ── Icosahedron geometry ──────────────────────────────────────────────────────

const PHI = (1 + Math.sqrt(5)) / 2;

type V3 = readonly [number, number, number];
type Face3 = readonly [V3, V3, V3];

const BASE_VERTS: V3[] = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
];

const FACE_IDX: [number, number, number][] = [
  [0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],
  [1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],
  [3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],
  [4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1],
];

function norm(v: V3): V3 {
  const l = Math.sqrt(v[0] ** 2 + v[1] ** 2 + v[2] ** 2);
  return [v[0] / l, v[1] / l, v[2] / l];
}

function mid(a: V3, b: V3): V3 {
  return norm([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]);
}

function subdivide(faces: Face3[], depth: number): Face3[] {
  if (depth === 0) return faces;
  const out: Face3[] = [];
  for (const [a, b, c] of faces) {
    const ab = mid(a, b);
    const bc = mid(b, c);
    const ca = mid(c, a);
    out.push([a, ab, ca], [ab, b, bc], [ca, bc, c], [ab, bc, ca]);
  }
  return subdivide(out, depth - 1);
}

// Pre-build subdivided mesh at module level (once)
const FACES: Face3[] = subdivide(
  FACE_IDX.map(([a, b, c]) => [BASE_VERTS[a], BASE_VERTS[b], BASE_VERTS[c]] as Face3),
  2  // 2 levels → 20×16 = 320 faces
);

// ── Math helpers ──────────────────────────────────────────────────────────────

function rotateY(v: V3, sin: number, cos: number): V3 {
  return [v[0] * cos + v[2] * sin, v[1], -v[0] * sin + v[2] * cos];
}

function rotateX(v: V3, sin: number, cos: number): V3 {
  return [v[0], v[1] * cos - v[2] * sin, v[1] * sin + v[2] * cos];
}

function lerpColor(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): string {
  const r = Math.round(a[0] + (b[0] - a[0]) * t);
  const g = Math.round(a[1] + (b[1] - a[1]) * t);
  const bv = Math.round(a[2] + (b[2] - a[2]) * t);
  return `rgb(${r},${g},${bv})`;
}

const C_CYAN: [number, number, number]  = [0, 200, 212];
const C_GOLD: [number, number, number]  = [255, 200, 45];
const C_WHITE: [number, number, number] = [255, 248, 210];

// ── Sound synthesis ───────────────────────────────────────────────────────────

function playRisingHarmonics() {
  try {
    const AudioCtx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const totalSecs = 2.8;

    const freqs: [number, number, number][] = [
      [110, 440, 0],
      [165, 660, 4],
      [220, 880, -4],
      [275, 1100, 7],
    ];

    freqs.forEach(([start, end, detune], i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(start, now);
      osc.frequency.exponentialRampToValueAtTime(end, now + totalSecs * 0.85);
      osc.detune.value = detune;
      const vol = 0.18 - i * 0.03;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.25 + i * 0.06);
      gain.gain.linearRampToValueAtTime(vol * 0.6, now + totalSecs * 0.65);
      gain.gain.linearRampToValueAtTime(0, now + totalSecs * 0.95);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.04);
      osc.stop(now + totalSecs + 0.1);
    });

    // High sparkle sweep
    const sparkle = ctx.createOscillator();
    const sparkGain = ctx.createGain();
    sparkle.type = "sine";
    sparkle.frequency.setValueAtTime(2200, now + 0.8);
    sparkle.frequency.exponentialRampToValueAtTime(4800, now + 2.2);
    sparkGain.gain.setValueAtTime(0, now + 0.8);
    sparkGain.gain.linearRampToValueAtTime(0.06, now + 1.1);
    sparkGain.gain.linearRampToValueAtTime(0, now + 2.5);
    sparkle.connect(sparkGain);
    sparkGain.connect(ctx.destination);
    sparkle.start(now + 0.8);
    sparkle.stop(now + 2.6);
  } catch {
    // audio blocked
  }
}

// ── Component ─────────────────────────────────────────────────────────────────

const TOTAL_MS = 2800;

interface Props {
  active: boolean;
  onMidpoint?: () => void;
  onComplete?: () => void;
}

export default function DymaxionTransition({ active, onMidpoint, onComplete }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);
  const midFired = useRef(false);

  const playSound = useCallback(playRisingHarmonics, []);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;

    startRef.current = performance.now();
    midFired.current = false;

    playSound();

    function draw(now: number) {
      const elapsed = now - startRef.current;
      const t = Math.min(elapsed / TOTAL_MS, 1);

      // ── Midpoint callback ──────────────────────────────────────────────
      if (!midFired.current && elapsed >= TOTAL_MS * 0.44) {
        midFired.current = true;
        onMidpoint?.();
      }

      const ctx2d = canvas!.getContext("2d", { alpha: true });
      if (!ctx2d) return;
      const W = canvas!.width;
      const H = canvas!.height;
      const cx = W / 2;
      const cy = H / 2;

      ctx2d.clearRect(0, 0, W, H);

      // ── Dark curtain ─────────────────────────────────────────────────
      // Rises in, peaks at t≈0.5, then falls back out
      const curtainT = t < 0.55 ? t / 0.55 : 1 - (t - 0.55) / 0.45;
      const curtainAlpha = Math.min(0.88, curtainT * 1.2);
      ctx2d.fillStyle = `rgba(4,2,10,${curtainAlpha})`;
      ctx2d.fillRect(0, 0, W, H);

      // ── Scale ────────────────────────────────────────────────────────
      // Ease: small rotating object → expands to cover screen → stays full
      const growT  = Math.min(t / 0.7, 1);
      const eased  = 1 - Math.pow(1 - growT, 2.8);
      const halfDiag = Math.sqrt(W * W + H * H) / 2;
      const minScale = halfDiag * 0.05;
      const maxScale = halfDiag * 1.15;
      const scale   = minScale + (maxScale - minScale) * eased;

      // ── Rotation ─────────────────────────────────────────────────────
      // Starts spinning fast then slows as it fills screen
      const spinRate = 1.4 * (1 - growT * 0.6);
      const angle    = (elapsed / 1000) * spinRate;
      const ry = angle;
      const rx = angle * 0.55;
      const sinRY = Math.sin(ry), cosRY = Math.cos(ry);
      const sinRX = Math.sin(rx), cosRX = Math.cos(rx);

      // ── Color ─────────────────────────────────────────────────────────
      let strokeColor: string;
      if (t < 0.45) {
        strokeColor = lerpColor(C_CYAN, C_GOLD, t / 0.45);
      } else if (t < 0.72) {
        strokeColor = lerpColor(C_GOLD, C_WHITE, (t - 0.45) / 0.27);
      } else {
        strokeColor = lerpColor(C_WHITE, C_GOLD, (t - 0.72) / 0.28);
      }

      // ── Line alpha: fade in at start, fade out at end ─────────────────
      let lineAlpha: number;
      if (t < 0.07) {
        lineAlpha = t / 0.07;
      } else if (t < 0.72) {
        lineAlpha = 1;
      } else {
        lineAlpha = 1 - (t - 0.72) / 0.28;
      }

      // ── Glow ──────────────────────────────────────────────────────────
      const glowPeak = t < 0.55 ? t / 0.55 : 1 - (t - 0.55) / 0.45;
      ctx2d.shadowBlur   = 3 + glowPeak * 28;
      ctx2d.shadowColor  = strokeColor;
      ctx2d.lineWidth    = 0.4 + eased * 1.4;
      ctx2d.strokeStyle  = strokeColor;
      ctx2d.globalAlpha  = lineAlpha;

      // ── Draw triangles ─────────────────────────────────────────────────
      ctx2d.beginPath();
      for (const [a, b, c] of FACES) {
        // Rotate vertices
        const ra = rotateX(rotateY(a, sinRY, cosRY), sinRX, cosRX);
        const rb = rotateX(rotateY(b, sinRY, cosRY), sinRX, cosRX);
        const rc = rotateX(rotateY(c, sinRY, cosRY), sinRX, cosRX);

        // Orthographic project  (x,y only; z gives depth for culling)
        const pax = cx + ra[0] * scale, pay = cy - ra[1] * scale;
        const pbx = cx + rb[0] * scale, pby = cy - rb[1] * scale;
        const pcx = cx + rc[0] * scale, pcy = cy - rc[1] * scale;

        ctx2d.moveTo(pax, pay);
        ctx2d.lineTo(pbx, pby);
        ctx2d.lineTo(pcx, pcy);
        ctx2d.closePath();
      }
      ctx2d.stroke();

      // ── Inner pulse ring at origin ─────────────────────────────────────
      if (t < 0.55) {
        const ring = ctx2d;
        ring.globalAlpha = (1 - t / 0.55) * 0.35 * lineAlpha;
        ring.shadowBlur  = 20;
        ring.shadowColor = strokeColor;
        ring.beginPath();
        ring.arc(cx, cy, scale * 0.06, 0, Math.PI * 2);
        ring.strokeStyle = strokeColor;
        ring.lineWidth   = 1.5;
        ring.stroke();
      }

      // ── Gold burst flash at midpoint ──────────────────────────────────
      if (t > 0.4 && t < 0.52) {
        const burstT = (t - 0.4) / 0.12;
        const flashAlpha = Math.sin(burstT * Math.PI) * 0.18;
        ctx2d.globalAlpha  = flashAlpha;
        ctx2d.shadowBlur   = 0;
        const grad = ctx2d.createRadialGradient(cx, cy, 0, cx, cy, halfDiag);
        grad.addColorStop(0,   "hsl(45, 95%, 70%)");
        grad.addColorStop(0.4, "hsl(270, 70%, 60%)");
        grad.addColorStop(1,   "transparent");
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, W, H);
      }

      ctx2d.globalAlpha = 1;
      ctx2d.shadowBlur  = 0;

      if (t < 1) {
        rafRef.current = requestAnimationFrame(draw);
      } else {
        onComplete?.();
      }
    }

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, [active, onMidpoint, onComplete, playSound]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9998,
        pointerEvents: "none",
        width: "100vw",
        height: "100vh",
      }}
    />
  );
}
