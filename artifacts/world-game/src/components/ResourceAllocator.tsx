import { type ResourceAllocation } from "@/data/worldGameData";
import { Zap, Wheat, Droplets, BookOpen, Heart, Shield, FlaskConical } from "lucide-react";
import { ui } from "@/translations";

type Lang = 'en' | 'km' | 'fr' | 'de' | 'zh' | 'es' | 'hi';

interface ResourceAllocatorProps {
  allocation: ResourceAllocation;
  onChange: (key: keyof ResourceAllocation, value: number) => void;
  locked: boolean;
  wide?: boolean;
  language?: Lang;
  workshopMode?: boolean;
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

function AllocationSlider({
  cfg,
  value,
  onChange,
  locked,
  lang,
}: {
  cfg: typeof SLIDERS[number];
  value: number;
  onChange: (v: number) => void;
  locked: boolean;
  lang: Lang;
}) {
  const Icon = cfg.icon;
  const isCyan = cfg.color === "cyan";
  const mainColor = isCyan ? "hsl(185, 90%, 50%)" : "hsl(38, 95%, 55%)";
  const pct = value;
  const isKm = lang === 'km';

  const labelText = ui(cfg.labelKey, lang);
  const synergyText = ui(cfg.synergyKey, lang);
  const multText = ui("mult_badge", lang);

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 flex-wrap">
          <Icon size={12} style={{ color: mainColor, flexShrink: 0 }} />
          <span
            className={isKm ? "tracking-wide leading-relaxed text-sm" : "hud-text text-[0.65rem]"}
            style={{ color: mainColor }}
          >
            {labelText}
          </span>
          {cfg.isMultiplier && (
            <span className="px-1 rounded hud-text text-[0.55rem]" style={{
              background: "hsl(185, 90%, 50%, 0.15)",
              color: "hsl(185, 90%, 65%)",
              border: "1px solid hsl(185, 90%, 50%, 0.3)",
            }}>{multText}</span>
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
          className={`slider-track ${isCyan ? "" : "slider-amber"}`}
          style={{
            background: `linear-gradient(to right, ${mainColor} 0%, ${mainColor} ${pct}%, hsl(220, 20%, 18%) ${pct}%, hsl(220, 20%, 18%) 100%)`,
            opacity: locked ? 0.45 : 1,
            cursor: locked ? "not-allowed" : "pointer",
          }}
        />
      </div>

      <p
        className={isKm ? "text-xs leading-relaxed tracking-wide" : "hud-text text-muted-foreground text-[0.58rem] leading-tight"}
        style={{ color: "hsl(185, 20%, 48%)" }}
      >
        {synergyText}
      </p>
    </div>
  );
}

export default function ResourceAllocator({ allocation, onChange, locked, wide = false, language = 'en', workshopMode = false }: ResourceAllocatorProps) {
  const total = Object.values(allocation).reduce((sum, v) => sum + v, 0);
  const maxBudget = workshopMode ? Infinity : 350;
  const isOverBudget = !workshopMode && total > 350;
  const pct = workshopMode ? Math.min(100, (total / (total || 1)) * 100) : Math.min(100, (total / 350) * 100);
  const isKm = language === 'km';

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2
            className={isKm ? "text-sm tracking-wide leading-relaxed" : "hud-text text-cyan text-sm"}
            style={{ color: "hsl(185, 90%, 50%)" }}
          >
            {ui("resource_allocation", language)}
          </h2>
          <p
            className={isKm ? "text-xs leading-relaxed" : "hud-text text-muted-foreground text-[0.6rem]"}
            style={{ color: "hsl(185, 30%, 55%)" }}
          >
            {ui("design_science_engine", language)}
          </p>
        </div>
        <div className="text-right">
          {workshopMode ? (
            <>
              <div className="text-sm font-mono font-bold" style={{ color: "hsl(38, 95%, 60%)" }}>
                {total} / ∞
              </div>
              <div className="hud-text text-[0.6rem]" style={{ color: "hsl(38, 70%, 45%)" }}>
                WORKSHOP · UNLIMITED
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

      {/* Budget bar */}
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

      {locked && (
        <div className="mb-3 panel-border rounded p-2 text-center">
          <span className={isKm ? "text-xs leading-relaxed tracking-wide text-amber" : "hud-text text-amber text-xs"}>
            {ui("simulation_running", language)}
          </span>
        </div>
      )}

      {/* Slider list */}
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
          />
        ))}
      </div>

      <div className="mt-3 pt-3 border-t border-border">
        <div className="panel-border rounded p-2">
          <div className={isKm ? "text-xs leading-relaxed mb-1" : "hud-text text-muted-foreground text-[0.6rem] mb-1"}
            style={{ color: "hsl(185, 30%, 45%)" }}
          >
            {ui("fuller_principle", language)}
          </div>
          <p className={isKm ? "text-sm leading-relaxed tracking-wide" : "hud-text text-cyan text-[0.65rem] leading-relaxed"}
            style={{ color: "hsl(185, 80%, 65%)" }}
          >
            {ui("fuller_quote", language)}
          </p>
        </div>
      </div>
    </div>
  );
}
