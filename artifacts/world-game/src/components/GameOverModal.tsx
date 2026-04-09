import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, AlertTriangle, RotateCcw, Zap, Leaf, Droplets, Sun, Heart, BookOpen, FileText } from "lucide-react";
import type { VitalSigns } from "@/data/worldGameData";
import type { DiscoveredRevolution } from "@/data/revolutions";
import { REVOLUTION_CATALOG } from "@/data/revolutions";
import { useTrans, useLanguage } from "@/context/LanguageContext";
import { vitalLabel } from "@/translations";
import ReportCardTemplate from "@/components/ReportCardTemplate";
import { generatePDF } from "@/utils/generatePDF";

export type GameResult = "victory" | "defeat" | null;

interface GameOverModalProps {
  result: GameResult;
  vitals: VitalSigns;
  discoveredRevolutions: DiscoveredRevolution[];
  finalYear: number;
  onReset: () => void;
}

const WIN_THRESHOLD = 95;

const VITAL_ICONS: { key: keyof VitalSigns; Icon: React.ComponentType<{ size?: number }> }[] = [
  { key: "energy",       Icon: Sun },
  { key: "food",         Icon: Leaf },
  { key: "water",        Icon: Droplets },
  { key: "education",    Icon: BookOpen },
  { key: "health",       Icon: Heart },
  { key: "biodiversity", Icon: Zap },
];

const BUCKY_VICTORY_QUOTE = {
  text: "We are called to be architects of the future, not its victims. You have proven that humanity, given the right tools, can do more with less — and make this world work for all of us.",
  attr: "R. Buckminster Fuller",
};

const SKEPTIC_DEFEAT_QUOTES: Record<string, string> = {
  energy:
    "Fossil fuel lock-in proved unbreakable. Forty years of incremental half-measures, and here we stand. The grid still runs on yesterday's mistakes.",
  food:
    "Supply chains don't care about ideals. Distribution networks built for profit, not people, delivered hunger right on schedule.",
  water:
    "Aquifer depletion follows physics, not policy. We promised desalination. We got committee reports.",
  education:
    "Literacy campaigns without funding are aspirations, not programs. A generation passed through without the tools to build the next.",
  health:
    "Healthcare systems optimized for revenue, not outcomes. The math was always there. We chose not to look.",
  biodiversity:
    "Habitat loss compounds. Every year of delay is a species ledger entry that can never be reversed.",
};

function StarCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.3,
      speed: Math.random() * 0.4 + 0.1,
      opacity: Math.random() * 0.6 + 0.2,
    }));
    let frame: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((s) => {
        s.y += s.speed;
        if (s.y > canvas.height) { s.y = 0; s.x = Math.random() * canvas.width; }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(150, 255, 245, ${s.opacity})`;
        ctx.fill();
      });
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

export default function GameOverModal({ result, vitals, discoveredRevolutions, finalYear, onReset }: GameOverModalProps) {
  const t = useTrans();
  const lang = useLanguage();
  const isVictory = result === "victory";
  const [commanderName, setCommanderName] = useState("");
  const [exporting, setExporting] = useState(false);

  async function handleExport() {
    setExporting(true);
    try {
      await generatePDF("report-card-template", "Spaceship_Earth_Debrief.pdf");
    } catch (e) {
      console.error("PDF export failed:", e);
    } finally {
      setExporting(false);
    }
  }

  const failingVitals = VITAL_ICONS.filter((v) => vitals[v.key] < WIN_THRESHOLD);
  const shortestFailing = failingVitals.sort((a, b) => vitals[a.key] - vitals[b.key]);
  const worstKey = shortestFailing[0]?.key ?? "energy";
  const skepticQuote = SKEPTIC_DEFEAT_QUOTES[worstKey];

  const discoveredDetails = discoveredRevolutions
    .map((d) => REVOLUTION_CATALOG.find((r) => r.id === d.id))
    .filter(Boolean)
    .slice(0, 5);

  const avgVitals = Math.round(
    Object.values(vitals).reduce((s, v) => s + v, 0) / Object.keys(vitals).length
  );

  return (
    <AnimatePresence>
      {result && (
        <motion.div
          key="game-over"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          style={{
            background: isVictory ? "rgba(4, 20, 22, 0.96)" : "rgba(8, 4, 4, 0.97)",
          }}
        >
          {isVictory && <StarCanvas />}

          <motion.div
            initial={{ scale: 0.88, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.1 }}
            className="relative z-10 w-full max-w-2xl rounded-2xl overflow-hidden"
            style={{
              background: isVictory
                ? "linear-gradient(160deg, hsl(185,30%,7%) 0%, hsl(185,25%,5%) 100%)"
                : "linear-gradient(160deg, hsl(0,20%,7%) 0%, hsl(0,15%,5%) 100%)",
              border: isVictory
                ? "1px solid hsl(185, 90%, 45%, 0.55)"
                : "1px solid hsl(0, 70%, 38%, 0.45)",
              boxShadow: isVictory
                ? "0 0 80px hsl(185, 90%, 40%, 0.3), 0 0 200px hsl(185, 90%, 35%, 0.12)"
                : "0 0 80px hsl(0, 80%, 30%, 0.25)",
              maxHeight: "90vh",
              overflowY: "auto",
              scrollbarWidth: "none",
            }}
          >
            {/* ── Header ─────────────────────────────────────────── */}
            <div
              className="px-8 pt-8 pb-6 text-center relative"
              style={{
                borderBottom: isVictory
                  ? "1px solid hsl(185, 90%, 40%, 0.2)"
                  : "1px solid hsl(0, 70%, 30%, 0.2)",
              }}
            >
              <motion.div
                animate={isVictory ? { rotate: [0, -8, 8, 0], scale: [1, 1.12, 1] } : {}}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="flex justify-center mb-4"
              >
                {isVictory
                  ? <Trophy size={52} style={{ color: "hsl(185, 90%, 60%)", filter: "drop-shadow(0 0 18px hsl(185,90%,50%))" }} />
                  : <AlertTriangle size={52} style={{ color: "hsl(0, 70%, 55%)", filter: "drop-shadow(0 0 14px hsl(0,70%,40%))" }} />
                }
              </motion.div>

              <div
                className="font-mono font-black tracking-[0.18em] mb-1"
                style={{
                  fontSize: "1.55rem",
                  color: isVictory ? "hsl(185, 90%, 68%)" : "hsl(0, 65%, 62%)",
                  textShadow: isVictory ? "0 0 28px hsl(185,90%,50%)" : "0 0 20px hsl(0,70%,40%)",
                }}
              >
                {isVictory ? t("victory_title") : t("defeat_title")}
              </div>

              <div className="font-mono text-[0.68rem] tracking-widest mb-3"
                style={{ color: isVictory ? "hsl(185, 50%, 50%)" : "hsl(0, 30%, 45%)" }}>
                {t("sim_year_engine")} {finalYear} — {t("world_game_engine")}
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full"
                style={{
                  background: isVictory ? "hsl(185, 90%, 50%, 0.1)" : "hsl(0, 70%, 40%, 0.1)",
                  border: isVictory ? "1px solid hsl(185, 90%, 45%, 0.3)" : "1px solid hsl(0, 60%, 35%, 0.3)",
                }}>
                <span className="font-mono text-[0.62rem] tracking-widest"
                  style={{ color: isVictory ? "hsl(185, 50%, 50%)" : "hsl(0, 30%, 45%)" }}>
                  {t("planetary_avg")}
                </span>
                <span className="font-mono font-bold text-sm"
                  style={{ color: isVictory ? "hsl(185, 90%, 65%)" : "hsl(0, 65%, 58%)" }}>
                  {avgVitals}%
                </span>
              </div>
            </div>

            {/* ── Vital signs grid ───────────────────────────────── */}
            <div className="px-8 py-5">
              <div className="font-mono text-[0.58rem] tracking-widest mb-3"
                style={{ color: isVictory ? "hsl(185, 50%, 42%)" : "hsl(0, 30%, 38%)" }}>
                {t("final_vitals_report")}
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {VITAL_ICONS.map(({ key, Icon }, idx) => {
                  const val = Math.round(vitals[key]);
                  const passed = val >= WIN_THRESHOLD;
                  return (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + idx * 0.06 }}
                      className="rounded-lg p-3"
                      style={{
                        background: passed ? "hsl(140, 60%, 10%, 0.6)" : "hsl(0, 50%, 8%, 0.6)",
                        border: passed ? "1px solid hsl(140, 60%, 30%, 0.4)" : "1px solid hsl(0, 55%, 28%, 0.45)",
                      }}
                    >
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <Icon size={11} style={{ color: passed ? "hsl(140, 70%, 55%)" : "hsl(0, 60%, 55%)" }} />
                        <span className="font-mono text-[0.52rem] tracking-wider"
                          style={{ color: passed ? "hsl(140, 50%, 50%)" : "hsl(0, 40%, 48%)" }}>
                          {vitalLabel(key, lang).toUpperCase()}
                        </span>
                      </div>
                      <div className="font-mono font-bold text-base leading-none mb-2"
                        style={{ color: passed ? "hsl(140, 80%, 65%)" : "hsl(0, 70%, 60%)" }}>
                        {val}%
                      </div>
                      <div className="relative h-1 rounded-full overflow-hidden" style={{ background: "hsl(220, 15%, 12%)" }}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(100, val)}%` }}
                          transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                          className="absolute inset-y-0 left-0 rounded-full"
                          style={{
                            background: passed
                              ? "linear-gradient(90deg, hsl(140, 70%, 35%), hsl(140, 80%, 55%))"
                              : "linear-gradient(90deg, hsl(0, 60%, 30%), hsl(0, 70%, 48%))",
                          }}
                        />
                        <div className="absolute top-0 bottom-0 w-px"
                          style={{ left: "95%", background: "hsl(38, 95%, 60%, 0.7)" }} />
                      </div>
                      <div className="font-mono text-[0.44rem] mt-1"
                        style={{ color: passed ? "hsl(140, 50%, 38%)" : "hsl(0, 40%, 38%)" }}>
                        {passed
                          ? `+${val - WIN_THRESHOLD}${t("above_target")}`
                          : `${WIN_THRESHOLD - val}${t("short_of")}`}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* ── Victory: revolutions deployed ──────────────────── */}
            {isVictory && discoveredDetails.length > 0 && (
              <div className="px-8 pb-5">
                <div className="font-mono text-[0.58rem] tracking-widest mb-3"
                  style={{ color: "hsl(185, 50%, 42%)" }}>
                  {t("revolutions_deployed")}
                </div>
                <div className="flex flex-wrap gap-2">
                  {discoveredDetails.map((rev) => rev && (
                    <div key={rev.id}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                      style={{ background: `${rev.color}12`, border: `1px solid ${rev.color}40` }}>
                      <div className="w-2 h-2 rounded-full" style={{ background: rev.color }} />
                      <span className="font-mono text-[0.58rem]" style={{ color: rev.color }}>
                        {rev.shortName}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Quote ──────────────────────────────────────────── */}
            <div className="px-8 pb-5">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="rounded-xl p-5"
                style={{
                  background: isVictory ? "hsl(185, 25%, 7%)" : "hsl(0, 15%, 7%)",
                  border: isVictory ? "1px solid hsl(185, 60%, 20%, 0.5)" : "1px solid hsl(0, 40%, 18%, 0.5)",
                }}
              >
                {isVictory ? (
                  <>
                    <p className="font-mono italic text-[0.82rem] leading-relaxed mb-3"
                      style={{ color: "hsl(185, 60%, 72%)" }}>
                      "{BUCKY_VICTORY_QUOTE.text}"
                    </p>
                    <p className="font-mono text-[0.58rem] tracking-widest"
                      style={{ color: "hsl(185, 40%, 42%)" }}>
                      — {BUCKY_VICTORY_QUOTE.attr}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="font-mono text-[0.56rem] tracking-widest mb-2"
                      style={{ color: "hsl(0, 40%, 38%)" }}>
                      {t("skeptics_verdict")}
                    </div>
                    <p className="font-mono italic text-[0.78rem] leading-relaxed mb-2"
                      style={{ color: "hsl(0, 35%, 62%)" }}>
                      "{skepticQuote}"
                    </p>
                    {failingVitals.length > 1 && (
                      <p className="font-mono text-[0.62rem]" style={{ color: "hsl(0, 25%, 42%)" }}>
                        {failingVitals.length - 1} other vital sign{failingVitals.length > 2 ? "s" : ""} also fell short of the {WIN_THRESHOLD}% threshold.
                      </p>
                    )}
                  </>
                )}
              </motion.div>
            </div>

            {/* ── Commander name input ─────────────────────────── */}
            <div className="px-8 pb-4">
              <div className="font-mono text-[0.58rem] tracking-widest mb-2" style={{ color: "hsl(185, 40%, 38%)" }}>
                {t("commander_name_label")}
              </div>
              <input
                type="text"
                value={commanderName}
                onChange={(e) => setCommanderName(e.target.value)}
                placeholder={t("commander_placeholder")}
                maxLength={48}
                className="w-full font-mono text-[0.75rem] px-3 py-2 rounded-lg outline-none"
                style={{
                  background: "hsl(185, 20%, 8%)",
                  border: "1px solid hsl(185, 40%, 18%)",
                  color: "hsl(185, 70%, 70%)",
                  letterSpacing: "0.06em",
                }}
              />
            </div>

            {/* ── Action buttons ───────────────────────────────────── */}
            <div className="px-8 pb-8 flex items-center justify-center gap-3 flex-wrap">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={onReset}
                className="flex items-center gap-2.5 px-6 py-3 rounded-xl font-mono text-[0.72rem] tracking-widest transition-all"
                style={{
                  background: isVictory ? "hsl(185, 90%, 50%, 0.14)" : "hsl(0, 60%, 40%, 0.14)",
                  border: isVictory ? "1px solid hsl(185, 90%, 50%, 0.5)" : "1px solid hsl(0, 60%, 40%, 0.5)",
                  color: isVictory ? "hsl(185, 90%, 65%)" : "hsl(0, 60%, 62%)",
                }}
              >
                <RotateCcw size={14} />
                {isVictory ? t("play_again") : t("try_again")}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleExport}
                disabled={exporting}
                className="flex items-center gap-2.5 px-6 py-3 rounded-xl font-mono text-[0.72rem] tracking-widest transition-all"
                style={{
                  background: "hsl(50, 90%, 50%, 0.12)",
                  border: "1px solid hsl(50, 80%, 50%, 0.45)",
                  color: exporting ? "hsl(50, 60%, 40%)" : "hsl(50, 90%, 68%)",
                  cursor: exporting ? "wait" : "pointer",
                }}
              >
                <FileText size={14} />
                {exporting ? t("generating_pdf") : t("export_report")}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Off-screen PDF template — always in DOM so html2canvas can capture it */}
      {result && (
        <ReportCardTemplate
          vitals={vitals}
          finalYear={finalYear}
          result={result}
          discoveredRevolutions={discoveredRevolutions}
          commanderName={commanderName}
          lang={lang as "en" | "km" | "fr" | "de" | "zh" | "es"}
        />
      )}
    </AnimatePresence>
  );
}

export { WIN_THRESHOLD };
