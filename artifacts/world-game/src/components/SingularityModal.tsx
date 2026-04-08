/**
 * SingularityModal.tsx
 *
 * Full-screen cinematic announcement for the 2045 Singularity event.
 * Two visual modes:
 *   great_transition — luminous gold/white "Solarpunk sunrise" aesthetic
 *   friction_crisis  — harsh red/orange "overload" aesthetic
 */
import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, AlertOctagon } from "lucide-react";
import type { SingularityState } from "@/data/singularity";
import { SINGULARITY_BUCKY_QUOTE, FRICTION_CRISIS_QUOTE } from "@/data/singularity";

interface SingularityModalProps {
  state: SingularityState;
  cohesion: number;
  isKhmer?: boolean;
  onDismiss: () => void;
}

function t(obj: { en: string; km: string }, isKhmer: boolean) {
  return isKhmer ? obj.km : obj.en;
}

// ── Particle aurora for great_transition ──────────────────────────────────────
function AuroraCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const particles = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.4 - 0.3,
      hue: 55 + Math.random() * 80,  // gold → lime → cyan range
      opacity: Math.random() * 0.7 + 0.2,
    }));
    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -5) { p.y = canvas.height + 5; p.x = Math.random() * canvas.width; }
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 85%, 65%, ${p.opacity})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

export default function SingularityModal({ state, cohesion, isKhmer = false, onDismiss }: SingularityModalProps) {
  const isTransition = state === "great_transition";

  const data = isTransition ? SINGULARITY_BUCKY_QUOTE : FRICTION_CRISIS_QUOTE;

  // Auto-dismiss after 12 seconds
  useEffect(() => {
    if (state === "none") return;
    const t = window.setTimeout(onDismiss, 12000);
    return () => clearTimeout(t);
  }, [state, onDismiss]);

  return (
    <AnimatePresence>
      {state !== "none" && (
        <motion.div
          key="singularity"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="fixed inset-0 z-[9998] flex items-center justify-center p-4"
          style={{
            background: isTransition
              ? "rgba(255, 252, 230, 0.92)"
              : "rgba(12, 4, 0, 0.95)",
          }}
          onClick={onDismiss}
        >
          {isTransition && <AuroraCanvas />}

          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
            className="relative z-10 w-full max-w-xl rounded-2xl overflow-hidden"
            style={{
              background: isTransition
                ? "linear-gradient(160deg, hsl(55,60%,97%) 0%, hsl(85,50%,94%) 100%)"
                : "linear-gradient(160deg, hsl(12,20%,7%) 0%, hsl(0,15%,5%) 100%)",
              border: isTransition
                ? "1.5px solid hsl(80, 60%, 55%, 0.6)"
                : "1.5px solid hsl(12, 70%, 40%, 0.5)",
              boxShadow: isTransition
                ? "0 0 100px hsl(75, 80%, 55%, 0.35), 0 8px 40px hsl(75, 60%, 50%, 0.2)"
                : "0 0 80px hsl(12, 80%, 35%, 0.3)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Year badge */}
            <div
              className="px-8 pt-8 pb-5 text-center"
              style={{
                borderBottom: isTransition
                  ? "1px solid hsl(80, 40%, 75%, 0.5)"
                  : "1px solid hsl(12, 40%, 22%, 0.5)",
              }}
            >
              {/* Year stamp */}
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full mb-4"
                style={{
                  background: isTransition ? "hsl(75, 70%, 45%, 0.12)" : "hsl(12, 70%, 40%, 0.12)",
                  border: isTransition ? "1px solid hsl(75, 60%, 50%, 0.4)" : "1px solid hsl(12, 60%, 35%, 0.4)",
                }}>
                <span className="font-mono text-[0.55rem] tracking-widest font-bold"
                  style={{ color: isTransition ? "hsl(75, 60%, 38%)" : "hsl(12, 60%, 52%)" }}>
                  SIMULATION YEAR 2045
                </span>
              </div>

              {/* Main icon */}
              <motion.div
                animate={isTransition
                  ? { scale: [1, 1.18, 1], rotate: [0, 5, -5, 0] }
                  : { scale: [1, 1.08, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1 }}
                className="flex justify-center mb-4"
              >
                {isTransition
                  ? <Zap size={58} style={{ color: "hsl(75, 80%, 42%)", filter: "drop-shadow(0 0 20px hsl(75, 80%, 55%))" }} />
                  : <AlertOctagon size={54} style={{ color: "hsl(12, 80%, 55%)", filter: "drop-shadow(0 0 14px hsl(12, 70%, 42%))" }} />}
              </motion.div>

              {/* Headline */}
              <div
                className="font-mono font-black tracking-[0.16em] mb-1"
                style={{
                  fontSize: "1.45rem",
                  color: isTransition ? "hsl(80, 55%, 30%)" : "hsl(12, 70%, 58%)",
                  textShadow: isTransition
                    ? "0 0 24px hsl(80, 70%, 55%, 0.4)"
                    : "0 0 20px hsl(12, 70%, 40%)",
                }}
              >
                {t(data.headline, isKhmer)}
              </div>

              {/* Cohesion display */}
              <div className="flex items-center justify-center gap-3 mt-2">
                <span className="font-mono text-[0.58rem] tracking-widest"
                  style={{ color: isTransition ? "hsl(75, 40%, 48%)" : "hsl(12, 30%, 44%)" }}>
                  POLITICAL COHESION AT TRIGGER
                </span>
                <span className="font-mono font-bold text-sm"
                  style={{ color: isTransition ? "hsl(75, 65%, 38%)" : "hsl(12, 65%, 55%)" }}>
                  {cohesion}%
                </span>
              </div>
            </div>

            {/* Quote block */}
            <div className="px-8 py-5">
              <div
                className="rounded-xl p-5"
                style={{
                  background: isTransition ? "hsl(75, 30%, 93%)" : "hsl(12, 15%, 7%)",
                  border: isTransition
                    ? "1px solid hsl(80, 35%, 72%, 0.6)"
                    : "1px solid hsl(12, 35%, 18%, 0.5)",
                }}
              >
                <p
                  className={`italic leading-relaxed mb-3 ${isKhmer ? "text-sm" : "font-mono text-[0.82rem]"}`}
                  style={{ color: isTransition ? "hsl(80, 40%, 28%)" : "hsl(12, 35%, 62%)" }}
                >
                  "{t(data.quote, isKhmer)}"
                </p>
                <p className="font-mono text-[0.52rem] tracking-widest"
                  style={{ color: isTransition ? "hsl(80, 30%, 48%)" : "hsl(12, 25%, 38%)" }}>
                  — {data.attribution}
                </p>
              </div>
            </div>

            {/* What happens next */}
            <div className="px-8 pb-5">
              <div className="rounded-lg px-4 py-3"
                style={{
                  background: isTransition ? "hsl(80, 50%, 88%)" : "hsl(0, 50%, 8%)",
                  border: isTransition ? "1px solid hsl(80, 45%, 65%, 0.5)" : "1px solid hsl(0, 45%, 22%, 0.5)",
                }}>
                <p className="font-mono text-[0.58rem] font-bold uppercase tracking-widest mb-1"
                  style={{ color: isTransition ? "hsl(80, 55%, 35%)" : "hsl(0, 55%, 50%)" }}>
                  {isTransition
                    ? (isKhmer ? "ផលប៉ះពាល់ — ការំណើនហ្វូម" : "Effect — Exponential Acceleration")
                    : (isKhmer ? "ផលប៉ះពាល់ — ការបង្កើនការស្ទះ" : "Effect — Inertia Multiplier Active")}
                </p>
                <p className={`leading-relaxed ${isKhmer ? "text-xs" : "font-mono text-[0.52rem]"}`}
                  style={{ color: isTransition ? "hsl(80, 35%, 38%)" : "hsl(0, 25%, 48%)" }}>
                  {isTransition
                    ? (isKhmer
                        ? "ថាមពល ការអប់រំ ជំងឺ ចំណីអាហារ ទឹក និងជីវៈចម្រុះ ទាំងអស់ចាប់ផ្ដើមដំណើរការហ្វូម ។ ចន្លោះ ២០៤៥–២០៥០ គ្រប់ការរំពឹងទុកធម្មតាត្រូវបានបំបែក ។"
                        : "Energy, education, health, food, water, and biodiversity all begin exponential growth. The 2045–2050 window breaks every normal projection. All green technology tipping points are automatically reached.")
                    : (isKhmer
                        ? "ការស្ទះនយោបាយ × ១.៥ ។ ការបដិវត្ត​ Tech ណាមួយ ចំណាយការខិតខំ ប្រើប្រាស់​ ២ ដងច្រើន ។ ស្ថាប័នស្ថិតនៅក្នុងការប្រឆាំង ។"
                        : "Political inertia ×1.55. Any new technology revolution requires double the effort to unlock. Institutions remain in opposition. Societal backlash peaks.")}
                </p>
              </div>
            </div>

            {/* Dismiss */}
            <div className="px-8 pb-7 flex justify-center">
              <button
                onClick={onDismiss}
                className="font-mono text-[0.62rem] tracking-widest px-6 py-2.5 rounded-lg transition-all"
                style={{
                  background: isTransition ? "hsl(80, 55%, 45%, 0.14)" : "hsl(12, 55%, 40%, 0.14)",
                  border: isTransition ? "1px solid hsl(80, 55%, 50%, 0.5)" : "1px solid hsl(12, 55%, 38%, 0.5)",
                  color: isTransition ? "hsl(80, 55%, 35%)" : "hsl(12, 60%, 58%)",
                }}
              >
                {isKhmer ? "បន្ត" : "CONTINUE SIMULATION"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
