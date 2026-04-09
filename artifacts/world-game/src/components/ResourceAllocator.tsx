import { type ResourceAllocation } from "@/data/worldGameData";
import { Zap, Wheat, Droplets, BookOpen, Heart, Shield, FlaskConical } from "lucide-react";

interface ResourceAllocatorProps {
  allocation: ResourceAllocation;
  onChange: (key: keyof ResourceAllocation, value: number) => void;
  locked: boolean;
  wide?: boolean;
}

const SLIDERS = [
  {
    key: "renewableEnergy" as keyof ResourceAllocation,
    label: "Renewable Energy",
    icon: Zap,
    color: "cyan",
    description: "Shift budget toward solar, wind, fusion R&D",
    synergy: "↑ Water access, ↓ CO₂, ↑ Biodiversity",
  },
  {
    key: "foodDistribution" as keyof ResourceAllocation,
    label: "Food Distribution",
    icon: Wheat,
    color: "amber",
    description: "Global food logistics and agricultural aid",
    synergy: "↑ Health, ↑ Education outcomes",
  },
  {
    key: "waterInfrastructure" as keyof ResourceAllocation,
    label: "Water Infrastructure",
    icon: Droplets,
    color: "cyan",
    description: "Wells, filtration, desalination, sanitation",
    synergy: "↑ Health, ↑ Food security",
  },
  {
    key: "education" as keyof ResourceAllocation,
    label: "Education",
    icon: BookOpen,
    color: "amber",
    description: "Universal literacy, STEM, and vocational training",
    synergy: "↑ Birth rates stabilize, ↑ Energy efficiency",
  },
  {
    key: "healthcare" as keyof ResourceAllocation,
    label: "Healthcare",
    icon: Heart,
    color: "cyan",
    description: "Preventive care, vaccines, and medical access",
    synergy: "↑ Productivity, ↑ Education capacity",
  },
  {
    key: "militaryDisarmament" as keyof ResourceAllocation,
    label: "Disarmament Fund",
    icon: Shield,
    color: "amber",
    description: "Redirect military spending to civilian sectors",
    synergy: "↑ All sectors, ↑ Biodiversity",
    danger: true,
  },
  {
    key: "researchAndDev" as keyof ResourceAllocation,
    label: "R&D / Ephemeralization",
    icon: FlaskConical,
    color: "cyan",
    description: "Do more with less — tech multiplier for all sectors",
    synergy: "✕ Multiplier on all other investments",
    isMultiplier: true,
  },
];

function AllocationSlider({
  cfg,
  value,
  onChange,
  locked,
}: {
  cfg: typeof SLIDERS[number];
  value: number;
  onChange: (v: number) => void;
  locked: boolean;
}) {
  const Icon = cfg.icon;
  const isCyan = cfg.color === "cyan";
  const mainColor = isCyan ? "hsl(185, 90%, 50%)" : "hsl(38, 95%, 55%)";
  const pct = value;

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Icon size={12} style={{ color: mainColor }} />
          <span className="hud-text text-[0.65rem]" style={{ color: mainColor }}>{cfg.label}</span>
          {cfg.isMultiplier && (
            <span className="px-1 rounded hud-text text-[0.55rem]" style={{
              background: "hsl(185, 90%, 50%, 0.15)",
              color: "hsl(185, 90%, 65%)",
              border: "1px solid hsl(185, 90%, 50%, 0.3)",
            }}>MULT</span>
          )}
        </div>
        {/* Large value badge for easy reading on mobile */}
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

      {/* slider-wrapper expands tap area top/bottom, passes vertical scroll to parent */}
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

      <p className="hud-text text-muted-foreground text-[0.58rem] leading-tight">{cfg.synergy}</p>
    </div>
  );
}

export default function ResourceAllocator({ allocation, onChange, locked, wide = false }: ResourceAllocatorProps) {
  const total = Object.values(allocation).reduce((sum, v) => sum + v, 0);
  const maxBudget = 350;
  const isOverBudget = total > maxBudget;
  const pct = Math.min(100, (total / maxBudget) * 100);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="hud-text text-cyan text-sm">RESOURCE ALLOCATION</h2>
          <p className="hud-text text-muted-foreground text-[0.6rem]">DESIGN SCIENCE ENGINE</p>
        </div>
        <div className="text-right">
          <div
            className="text-sm font-mono font-bold"
            style={{ color: isOverBudget ? "hsl(0, 80%, 55%)" : "hsl(140, 80%, 50%)" }}
          >
            {total}
          </div>
          <div className="hud-text text-muted-foreground text-[0.6rem]">/ 350 BUDGET</div>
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
          <span className="hud-text text-amber text-xs">SIMULATION RUNNING — PAUSE TO ADJUST</span>
        </div>
      )}

      {/* Slider list — 1-col or 2-col grid */}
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
          />
        ))}
      </div>

      <div className="mt-3 pt-3 border-t border-border">
        <div className="panel-border rounded p-2">
          <div className="hud-text text-muted-foreground text-[0.6rem] mb-1">FULLER PRINCIPLE</div>
          <p className="hud-text text-cyan text-[0.65rem] leading-relaxed">
            "We are called to be architects of the future, not its victims."
          </p>
        </div>
      </div>
    </div>
  );
}
