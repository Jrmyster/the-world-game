/**
 * VitalGaugesRow.tsx
 * Large horizontal "Power Gauge" cards for all 6 Spaceship Earth vital signs.
 * Fully localised — responds to EN / KM / FR / DE language prop.
 */
import { motion } from "framer-motion";
import { Zap, Wheat, Droplets, BookOpen, Heart, Leaf } from "lucide-react";
import type { VitalSigns } from "@/data/worldGameData";
import { ui } from "@/translations";

type Lang = 'en' | 'km' | 'fr' | 'de' | 'zh' | 'es' | 'hi';

interface Props {
  vitals: VitalSigns;
  baseline: VitalSigns;
  year: number;
  language?: Lang;
}

const VITALS_CONFIG = [
  { key: "energy"       as keyof VitalSigns, labelKey: "clean_energy",  unitKey: "of_needs",    Icon: Zap,      hue: 185, critical: 30, good: 70  },
  { key: "food"         as keyof VitalSigns, labelKey: "food_security", unitKey: "pop_fed",     Icon: Wheat,    hue: 38,  critical: 60, good: 90  },
  { key: "water"        as keyof VitalSigns, labelKey: "clean_water",   unitKey: "pct_access",  Icon: Droplets, hue: 200, critical: 65, good: 90  },
  { key: "education"    as keyof VitalSigns, labelKey: "education",     unitKey: "pct_literate",Icon: BookOpen, hue: 260, critical: 75, good: 95  },
  { key: "health"       as keyof VitalSigns, labelKey: "global_health", unitKey: "hdi_health",  Icon: Heart,    hue: 350, critical: 55, good: 85  },
  { key: "biodiversity" as keyof VitalSigns, labelKey: "biodiversity",  unitKey: "ecosystem",   Icon: Leaf,     hue: 140, critical: 40, good: 75  },
] as const;

function valueColor(value: number, critical: number, good: number): string {
  if (value < critical) return "hsl(0, 80%, 58%)";
  if (value < good)     return "hsl(38, 95%, 58%)";
  return "hsl(140, 80%, 52%)";
}

function GaugeCard({
  cfg, value, delta, idx, lang,
}: {
  cfg: typeof VITALS_CONFIG[number];
  value: number;
  delta: number;
  idx: number;
  lang: Lang;
}) {
  const color = valueColor(value, cfg.critical, cfg.good);
  const trackBg = "hsl(220, 22%, 13%)";
  const fillGrad = value < cfg.critical
    ? `linear-gradient(90deg, hsl(0,65%,30%), hsl(0,80%,55%))`
    : value < cfg.good
    ? `linear-gradient(90deg, hsl(38,70%,30%), hsl(38,95%,58%))`
    : `linear-gradient(90deg, hsl(${cfg.hue},60%,28%), hsl(${cfg.hue},75%,52%))`;

  const label = ui(cfg.labelKey, lang);
  const unit  = ui(cfg.unitKey,  lang);
  const pts   = ui("pts",        lang);

  const isCJK  = lang === 'zh';
  const isHi   = lang === 'hi';
  const cjkFont   = "'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif";
  const devaFont  = "'Noto Sans Devanagari', 'Inter', sans-serif";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: idx * 0.06, ease: "easeOut" }}
      className="rounded-2xl p-6 flex flex-col gap-4"
      style={{
        background: "hsl(220, 22%, 8%)",
        border: `1px solid ${color}40`,
        boxShadow: `0 2px 20px ${color}14, 0 0 0 0 transparent`,
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg" style={{ background: `${color}18` }}>
          <cfg.Icon size={22} style={{ color }} />
        </div>
        <div>
          <div
            className="font-mono font-bold tracking-wider"
            style={{
              color,
              fontSize: lang === 'km' ? "0.88rem" : (isCJK || isHi) ? "0.92rem" : "1rem",
              lineHeight: isCJK ? 1.4 : 1.2,
              fontFamily: isCJK ? cjkFont : isHi ? devaFont : undefined,
              letterSpacing: isCJK ? "0.04em" : undefined,
            }}
          >
            {label}
          </div>
          <div
            className="font-mono tracking-widest"
            style={{
              color: "hsl(185,20%,38%)",
              fontSize: lang === 'km' ? "0.6rem" : (isCJK || isHi) ? "0.65rem" : "0.7rem",
              fontFamily: isCJK ? cjkFont : isHi ? devaFont : undefined,
              letterSpacing: isCJK ? "0.04em" : undefined,
            }}
          >
            {unit}
          </div>
        </div>
      </div>

      {/* Big number */}
      <div className="flex items-end gap-1">
        <span
          className="font-mono font-black tabular-nums leading-none"
          style={{ fontSize: "clamp(2rem, 8vw, 3.5rem)", color, textShadow: `0 0 32px ${color}55` }}
        >
          {value.toFixed(1)}
        </span>
        <span className="font-mono font-bold pb-1" style={{ fontSize: "clamp(1.2rem, 4vw, 1.5rem)", color: `${color}aa` }}>%</span>
      </div>

      {/* Progress bar */}
      <div className="relative h-3 rounded-full overflow-hidden" style={{ background: trackBg }}>
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ background: fillGrad }}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, value)}%` }}
          transition={{ duration: 0.8, delay: idx * 0.06 + 0.2, ease: "easeOut" }}
        />
        <div
          className="absolute inset-y-0 w-px opacity-40"
          style={{ left: `${cfg.critical}%`, background: "hsl(0,70%,55%)" }}
        />
        <div
          className="absolute inset-y-0 w-px opacity-40"
          style={{ left: `${cfg.good}%`, background: "hsl(140,70%,50%)" }}
        />
      </div>

      {/* Threshold labels + delta */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[0.52rem] tracking-widest" style={{ color: "hsl(0,60%,42%)" }}>
            ⚠ {cfg.critical}%
          </span>
          <span className="font-mono text-[0.52rem] tracking-widest" style={{ color: "hsl(140,55%,40%)" }}>
            ✓ {cfg.good}%
          </span>
        </div>
        <div
          className="font-mono text-sm font-bold flex items-center gap-1"
          style={{ color: delta >= 0 ? "hsl(140,75%,50%)" : "hsl(0,75%,55%)" }}
        >
          {delta >= 0 ? "▲" : "▼"}{" "}
          {Math.abs(delta).toFixed(1)}
          <span
            className="text-xs opacity-70"
            style={{ fontFamily: isCJK ? cjkFont : isHi ? devaFont : undefined }}
          >{pts}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function VitalGaugesRow({ vitals, baseline, language = 'en' }: Props) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
      {VITALS_CONFIG.map((cfg, idx) => (
        <GaugeCard
          key={cfg.key}
          cfg={cfg}
          value={vitals[cfg.key]}
          delta={vitals[cfg.key] - baseline[cfg.key]}
          idx={idx}
          lang={language}
        />
      ))}
    </div>
  );
}
