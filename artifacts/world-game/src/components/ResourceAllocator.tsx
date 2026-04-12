import { type ResourceAllocation } from "@/data/worldGameData";
import {
  type SandboxAllocation,
  SANDBOX_SLIDER_CONFIG,
  SANDBOX_THEME,
} from "@/data/sandboxMode";
import { Zap, Wheat, Droplets, BookOpen, Heart, Shield, FlaskConical, Orbit, Atom, BrainCircuit, Sparkles } from "lucide-react";
import { ui } from "@/translations";

type Lang = 'en' | 'km' | 'fr' | 'de' | 'zh' | 'es' | 'hi';

interface ResourceAllocatorProps {
  allocation: ResourceAllocation;
  onChange: (key: keyof ResourceAllocation, value: number) => void;
  locked: boolean;
  wide?: boolean;
  language?: Lang;
  workshopMode?: boolean;
  sandboxMode?: boolean;
  sandboxAllocation?: SandboxAllocation;
  onSandboxChange?: (key: keyof SandboxAllocation, value: number) => void;
}

const SLIDERS = [
  {
    key: "renewableEnergy" as keyof ResourceAllocation,
    labelKey: "renewable_energy",
    synergyKey: "syn_energy",
    icon: Zap,
    color: "cyan",
  },
  {
    key: "foodDistribution" as keyof ResourceAllocation,
    labelKey: "food_distribution",
    synergyKey: "syn_food",
    icon: Wheat,
    color: "amber",
  },
  {
    key: "waterInfrastructure" as keyof ResourceAllocation,
    labelKey: "water_infrastructure",
    synergyKey: "syn_water",
    icon: Droplets,
    color: "cyan",
  },
  {
    key: "education" as keyof ResourceAllocation,
    labelKey: "education_slider",
    synergyKey: "syn_edu",
    icon: BookOpen,
    color: "amber",
  },
  {
    key: "healthcare" as keyof ResourceAllocation,
    labelKey: "healthcare",
    synergyKey: "syn_health",
    icon: Heart,
    color: "cyan",
  },
  {
    key: "militaryDisarmament" as keyof ResourceAllocation,
    labelKey: "disarmament_fund",
    synergyKey: "syn_disarm",
    icon: Shield,
    color: "amber",
    danger: true,
  },
  {
    key: "researchAndDev" as keyof ResourceAllocation,
    labelKey: "rd_ephemeralization",
    synergyKey: "syn_rd",
    icon: FlaskConical,
    color: "cyan",
    isMultiplier: true,
  },
] as const;

const SANDBOX_ICONS = {
  orbitalEnergyRings: Orbit,
  molecularReassembly: Atom,
  globalTelepathicEdu: BrainCircuit,
} as const;

// ── Regular slider ───────────────────────────────────────────────────────────

function AllocationSlider({
  cfg,
  value,
  onChange,
  locked,
  lang,
  sandboxMode = false,
}: {
  cfg: typeof SLIDERS[number];
  value: number;
  onChange: (v: number) => void;
  locked: boolean;
  lang: Lang;
  sandboxMode?: boolean;
}) {
  const Icon = cfg.icon;
  const isKm = lang === 'km';

  // In sandbox mode, regular sliders use gold (was-cyan) / violet (was-amber) palette
  const mainColor = sandboxMode
    ? cfg.color === "cyan" ? SANDBOX_THEME.gold : SANDBOX_THEME.violet
    : cfg.color === "cyan" ? "hsl(185, 90%, 50%)" : "hsl(38, 95%, 55%)";

  const trackFill = sandboxMode
    ? cfg.color === "cyan"
      ? `linear-gradient(to right, ${SANDBOX_THEME.gold} 0%, ${SANDBOX_THEME.gold} ${value}%, hsl(220, 20%, 18%) ${value}%, hsl(220, 20%, 18%) 100%)`
      : `linear-gradient(to right, ${SANDBOX_THEME.violet} 0%, ${SANDBOX_THEME.violet} ${value}%, hsl(220, 20%, 18%) ${value}%, hsl(220, 20%, 18%) 100%)`
    : `linear-gradient(to right, ${mainColor} 0%, ${mainColor} ${value}%, hsl(220, 20%, 18%) ${value}%, hsl(220, 20%, 18%) 100%)`;

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 flex-wrap">
          <Icon size={12} style={{ color: mainColor, flexShrink: 0 }} />
          <span
            className={isKm ? "tracking-wide leading-relaxed text-sm" : "hud-text text-[0.65rem]"}
            style={{ color: mainColor }}
          >
            {ui(cfg.labelKey, lang)}
          </span>
          {cfg.isMultiplier && (
            <span className="px-1 rounded hud-text text-[0.55rem]" style={{
              background: sandboxMode ? `${SANDBOX_THEME.gold}22` : "hsl(185, 90%, 50%, 0.15)",
              color: sandboxMode ? SANDBOX_THEME.gold : "hsl(185, 90%, 65%)",
              border: `1px solid ${sandboxMode ? SANDBOX_THEME.goldBorder : "hsl(185, 90%, 50%, 0.3)"}`,
            }}>{ui("mult_badge", lang)}</span>
          )}
        </div>
        <span
          className="hud-text font-bold text-sm px-2 py-0.5 rounded min-w-[3rem] text-center"
          style={{
            color: mainColor,
            background: `${mainColor.replace("hsl(", "hsla(").replace(")", ", 0.08)")}`,
            border: `1px solid ${mainColor.replace("hsl(", "hsla(").replace(")", ", 0.2)")}`,
          }}
        >
          {value}%
        </span>
      </div>

      <div className="slider-wrapper">
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          disabled={locked}
          onChange={(e) => onChange(Number(e.target.value))}
          className={`slider-track ${cfg.color === "amber" && !sandboxMode ? "slider-amber" : ""}`}
          style={{
            background: trackFill,
            opacity: locked ? 0.45 : 1,
            cursor: locked ? "not-allowed" : "pointer",
          }}
        />
      </div>

      <p
        className={isKm ? "text-xs leading-relaxed tracking-wide" : "hud-text text-muted-foreground text-[0.58rem] leading-tight"}
        style={{ color: "hsl(185, 20%, 48%)" }}
      >
        {ui(cfg.synergyKey, lang)}
      </p>
    </div>
  );
}

// ── Sandbox Future-Tech slider ───────────────────────────────────────────────

function SandboxSlider({
  cfg,
  value,
  onChange,
  lang,
}: {
  cfg: typeof SANDBOX_SLIDER_CONFIG[number];
  value: number;
  onChange: (v: number) => void;
  lang: Lang;
}) {
  const isKm = lang === 'km';
  const isGold = cfg.colorFamily === "gold";
  const mainColor = isGold ? SANDBOX_THEME.gold : SANDBOX_THEME.violet;
  const Icon = SANDBOX_ICONS[cfg.key];

  return (
    <div
      className="rounded-lg p-3 space-y-2"
      style={{
        background: isGold ? "hsl(45, 30%, 6%)" : "hsl(270, 30%, 6%)",
        border: `1px solid ${isGold ? SANDBOX_THEME.goldBorder : SANDBOX_THEME.violetBorder}`,
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon size={12} style={{ color: mainColor, flexShrink: 0 }} />
          <span
            className={isKm ? "tracking-wide leading-relaxed text-sm" : "hud-text text-[0.65rem] font-bold"}
            style={{ color: mainColor }}
          >
            {ui(cfg.labelKey, lang)}
          </span>
        </div>
        <span
          className="hud-text font-bold text-sm px-2 py-0.5 rounded min-w-[3rem] text-center"
          style={{
            color: mainColor,
            background: isGold ? SANDBOX_THEME.goldGlow : SANDBOX_THEME.violetGlow,
            border: `1px solid ${isGold ? SANDBOX_THEME.goldBorder : SANDBOX_THEME.violetBorder}`,
          }}
        >
          {value}%
        </span>
      </div>

      <p
        className={isKm ? "text-xs leading-relaxed" : "hud-text text-[0.56rem] leading-relaxed"}
        style={{ color: isGold ? SANDBOX_THEME.goldDim : SANDBOX_THEME.violetDim }}
      >
        {ui(cfg.descKey, lang)}
      </p>

      <div className="slider-wrapper">
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="slider-track"
          style={{
            background: `linear-gradient(to right, ${mainColor} 0%, ${mainColor} ${value}%, hsl(220, 20%, 18%) ${value}%, hsl(220, 20%, 18%) 100%)`,
            cursor: "pointer",
          }}
        />
      </div>

      <p
        className="hud-text text-[0.54rem] leading-tight"
        style={{ color: isGold ? "hsl(45, 40%, 38%)" : "hsl(270, 30%, 45%)" }}
      >
        {ui(cfg.synergyKey, lang)}
      </p>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function ResourceAllocator({
  allocation, onChange, locked, wide = false, language = 'en',
  workshopMode = false,
  sandboxMode = false,
  sandboxAllocation,
  onSandboxChange,
}: ResourceAllocatorProps) {
  const total = Object.values(allocation).reduce((sum, v) => sum + v, 0);
  const maxBudget = workshopMode || sandboxMode ? Infinity : 350;
  const isOverBudget = !workshopMode && !sandboxMode && total > 350;
  const pct = (workshopMode || sandboxMode) ? Math.min(100, (total / (total || 1)) * 100) : Math.min(100, (total / 350) * 100);
  const isKm = language === 'km';

  const accentColor = sandboxMode ? SANDBOX_THEME.gold : "hsl(185, 90%, 50%)";
  const accentDim = sandboxMode ? SANDBOX_THEME.goldDim : "hsl(185, 30%, 55%)";

  return (
    <div className="flex flex-col h-full">

      {/* ── Post-Scarcity ERA Banner ─────────────────────────────────── */}
      {sandboxMode && (
        <div
          className="mb-4 rounded-xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, hsl(45,50%,7%), hsl(270,30%,7%))",
            border: `1px solid ${SANDBOX_THEME.goldBorder}`,
            boxShadow: `0 0 32px hsl(45, 80%, 40%, 0.12), 0 0 8px hsl(45, 95%, 55%, 0.06)`,
          }}
        >
          {/* Animated shimmer line */}
          <div
            style={{
              height: 2,
              background: `linear-gradient(90deg, transparent, ${SANDBOX_THEME.gold}, ${SANDBOX_THEME.violet}, transparent)`,
              animation: "shimmer 3s ease-in-out infinite",
            }}
          />
          <div className="px-4 py-3 flex items-center gap-3">
            <Sparkles size={14} style={{ color: SANDBOX_THEME.gold, flexShrink: 0 }} />
            <div>
              <p
                className={isKm ? "text-sm tracking-wide" : "hud-text text-sm font-bold tracking-[0.2em]"}
                style={{ color: SANDBOX_THEME.gold }}
              >
                {ui("sandbox_era_header", language)}
              </p>
              <p
                className="hud-text text-[0.54rem]"
                style={{ color: SANDBOX_THEME.goldDim }}
              >
                {ui("sandbox_era_sub", language)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── Header row ──────────────────────────────────────────────── */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2
            className={isKm ? "text-sm tracking-wide leading-relaxed" : "hud-text text-sm"}
            style={{ color: accentColor }}
          >
            {ui("resource_allocation", language)}
          </h2>
          <p
            className={isKm ? "text-xs leading-relaxed" : "hud-text text-muted-foreground text-[0.6rem]"}
            style={{ color: accentDim }}
          >
            {ui("design_science_engine", language)}
          </p>
        </div>
        <div className="text-right">
          {workshopMode || sandboxMode ? (
            <>
              <div className="text-sm font-mono font-bold" style={{ color: sandboxMode ? SANDBOX_THEME.gold : "hsl(38, 95%, 60%)" }}>
                {total} / ∞
              </div>
              <div className="hud-text text-[0.6rem]" style={{ color: sandboxMode ? SANDBOX_THEME.goldDim : "hsl(38, 70%, 45%)" }}>
                {sandboxMode ? ui("sandbox_era_header", language) : "WORKSHOP · UNLIMITED"}
              </div>
            </>
          ) : (
            <>
              <div
                className="text-sm font-mono font-bold"
                style={{ color: isOverBudget ? "hsl(0, 80%, 55%)" : "hsl(140, 80%, 50%)" }}
              >
                {total}
              </div>
              <div className="hud-text text-muted-foreground text-[0.6rem]">/ 350 {ui("budget", language)}</div>
            </>
          )}
        </div>
      </div>

      {/* ── Budget bar ──────────────────────────────────────────────── */}
      {!sandboxMode && (
        <div className="mb-3 h-1.5 rounded-full overflow-hidden" style={{ background: "hsl(220, 20%, 14%)" }}>
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${pct}%`,
              background: isOverBudget
                ? "hsl(0, 80%, 55%)"
                : `linear-gradient(to right, hsl(185,90%,50%), hsl(140,80%,50%))`,
            }}
          />
        </div>
      )}

      {/* Sandbox: subtle gold progress bar */}
      {sandboxMode && (
        <div className="mb-3 h-1 rounded-full overflow-hidden" style={{ background: "hsl(220, 20%, 12%)" }}>
          <div
            className="h-full rounded-full"
            style={{
              width: `${Math.min(100, (total / 700) * 100)}%`,
              background: `linear-gradient(to right, ${SANDBOX_THEME.gold}, ${SANDBOX_THEME.violet})`,
            }}
          />
        </div>
      )}

      {locked && (
        <div className="mb-3 panel-border rounded p-2 text-center">
          <span className={isKm ? "text-xs leading-relaxed tracking-wide text-amber" : "hud-text text-amber text-xs"}>
            {ui("simulation_running", language)}
          </span>
        </div>
      )}

      {/* ── Standard sliders ────────────────────────────────────────── */}
      <div
        className={wide
          ? "grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5"
          : "flex-1 space-y-4 overflow-y-auto scrollbar-thin pr-1"}
        style={{ touchAction: "pan-y", WebkitOverflowScrolling: "touch" } as React.CSSProperties}
      >
        {SLIDERS.map((cfg) => (
          <AllocationSlider
            key={cfg.key}
            cfg={cfg}
            value={allocation[cfg.key]}
            onChange={(v) => onChange(cfg.key, v)}
            locked={locked}
            lang={language}
            sandboxMode={sandboxMode}
          />
        ))}
      </div>

      {/* ── Future Tech Sliders (sandbox only) ──────────────────────── */}
      {sandboxMode && sandboxAllocation && onSandboxChange && (
        <div className="mt-6 space-y-3">
          {/* Section header */}
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-lg"
            style={{
              background: "hsl(45, 20%, 6%)",
              border: `1px solid ${SANDBOX_THEME.goldBorder}`,
            }}
          >
            <Sparkles size={11} style={{ color: SANDBOX_THEME.gold, flexShrink: 0 }} />
            <div>
              <p className="hud-text text-[0.62rem] font-bold tracking-widest" style={{ color: SANDBOX_THEME.gold }}>
                {ui("sandbox_future_tech", language)}
              </p>
              <p className="hud-text text-[0.52rem]" style={{ color: SANDBOX_THEME.goldDim }}>
                {ui("sandbox_future_tech_desc", language)}
              </p>
            </div>
          </div>

          {SANDBOX_SLIDER_CONFIG.map((cfg) => (
            <SandboxSlider
              key={cfg.key}
              cfg={cfg}
              value={sandboxAllocation[cfg.key]}
              onChange={(v) => onSandboxChange(cfg.key, v)}
              lang={language}
            />
          ))}

          {/* Fuller note */}
          <div
            className="rounded p-2.5"
            style={{ background: "hsl(255, 20%, 7%)", border: `1px solid ${SANDBOX_THEME.violetBorder}` }}
          >
            <p className="hud-text text-[0.56rem] leading-relaxed italic" style={{ color: SANDBOX_THEME.violetDim }}>
              {ui("sandbox_note", language)}
            </p>
          </div>
        </div>
      )}

      {/* ── Footer: Fuller quote ─────────────────────────────────────── */}
      <div className="mt-3 pt-3 border-t border-border">
        <div className="panel-border rounded p-2">
          <div
            className={isKm ? "text-xs leading-relaxed mb-1" : "hud-text text-muted-foreground text-[0.6rem] mb-1"}
            style={{ color: sandboxMode ? "hsl(45, 30%, 35%)" : "hsl(185, 30%, 45%)" }}
          >
            {ui("fuller_principle", language)}
          </div>
          <p
            className={isKm ? "text-sm leading-relaxed tracking-wide" : "hud-text text-[0.65rem] leading-relaxed"}
            style={{ color: sandboxMode ? SANDBOX_THEME.gold : "hsl(185, 80%, 65%)" }}
          >
            {ui("fuller_quote", language)}
          </p>
        </div>
      </div>
    </div>
  );
}
