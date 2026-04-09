import { type VitalSigns } from "@/data/worldGameData";
import { Zap, Wheat, Droplets, BookOpen, Heart, Leaf } from "lucide-react";
import { ui } from "@/translations";

type Lang = 'en' | 'km' | 'fr' | 'de' | 'zh' | 'es';

interface VitalSignsPanelProps {
  vitals: VitalSigns;
  baseline: VitalSigns;
  year: number;
  language?: Lang;
}

const VITALS_CONFIG = [
  {
    key: "energy" as keyof VitalSigns,
    labelKey: "clean_energy",
    unitKey: "of_needs",
    icon: Zap,
    color: "cyan",
    description: "Renewable energy as % of global energy demand",
    criticalThreshold: 30,
    goodThreshold: 70,
  },
  {
    key: "food" as keyof VitalSigns,
    labelKey: "food_security",
    unitKey: "pop_fed",
    icon: Wheat,
    color: "amber",
    description: "Population with access to adequate caloric nutrition",
    criticalThreshold: 60,
    goodThreshold: 90,
  },
  {
    key: "water" as keyof VitalSigns,
    labelKey: "clean_water",
    unitKey: "pct_access",
    icon: Droplets,
    color: "cyan",
    description: "Population with access to safe drinking water",
    criticalThreshold: 65,
    goodThreshold: 90,
  },
  {
    key: "education" as keyof VitalSigns,
    labelKey: "education",
    unitKey: "pct_literate",
    icon: BookOpen,
    color: "amber",
    description: "Global literacy and basic education index",
    criticalThreshold: 75,
    goodThreshold: 95,
  },
  {
    key: "health" as keyof VitalSigns,
    labelKey: "global_health",
    unitKey: "hdi_health",
    icon: Heart,
    color: "cyan",
    description: "Composite health and life expectancy index",
    criticalThreshold: 55,
    goodThreshold: 85,
  },
  {
    key: "biodiversity" as keyof VitalSigns,
    labelKey: "biodiversity",
    unitKey: "ecosystem",
    icon: Leaf,
    color: "amber",
    description: "Planetary ecosystem health and species diversity index",
    criticalThreshold: 40,
    goodThreshold: 75,
  },
];

function getValueColor(value: number, critical: number, good: number): string {
  if (value < critical) return "hsl(0, 80%, 55%)";
  if (value < good) return "hsl(38, 95%, 55%)";
  return "hsl(140, 80%, 50%)";
}

function VitalBar({ value, baseline, critical, good, color }: {
  value: number;
  baseline: number;
  critical: number;
  good: number;
  color: string;
}) {
  const barColor = getValueColor(value, critical, good);
  const delta = value - baseline;

  return (
    <div className="space-y-1">
      <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="absolute left-0 top-0 h-full rounded-full transition-all duration-700"
          style={{
            width: `${value}%`,
            background: `linear-gradient(90deg, ${barColor}88, ${barColor})`,
            boxShadow: `0 0 6px ${barColor}66`,
          }}
        />
        <div
          className="absolute top-0 h-full w-0.5 bg-white/30"
          style={{ left: `${critical}%` }}
        />
        <div
          className="absolute top-0 h-full w-0.5 bg-white/20"
          style={{ left: `${good}%` }}
        />
      </div>
      <div className="flex justify-between items-center">
        <span className="hud-text" style={{ color: barColor }}>
          {value.toFixed(1)}%
        </span>
        <span className={`hud-text text-[0.6rem] ${delta > 0 ? "text-green-neon" : delta < 0 ? "text-destructive" : "text-muted-foreground"}`}>
          {delta > 0 ? "+" : ""}{delta.toFixed(1)}
        </span>
      </div>
    </div>
  );
}

export default function VitalSignsPanel({ vitals, baseline, year, language = 'en' }: VitalSignsPanelProps) {
  const overallScore = Math.round(
    Object.values(vitals).reduce((sum, v) => sum + v, 0) / Object.values(vitals).length
  );
  const overallBaseline = Math.round(
    Object.values(baseline).reduce((sum, v) => sum + v, 0) / Object.values(baseline).length
  );

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="hud-text text-cyan text-sm">{ui("global_vital_signs", language)}</h2>
          <p className="hud-text text-muted-foreground text-[0.6rem]">
            {ui("spaceship_earth", language)} — {ui("year_label", language)} {year}
          </p>
        </div>
        <div className="text-right">
          <div
            className="text-2xl font-bold font-mono"
            style={{ color: getValueColor(overallScore, 50, 80) }}
          >
            {overallScore}
          </div>
          <div className="hud-text text-muted-foreground text-[0.6rem]">
            {ui("overall", language)} / {overallBaseline} {ui("base", language)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 flex-1">
        {VITALS_CONFIG.map((cfg) => {
          const Icon = cfg.icon;
          const val = vitals[cfg.key];
          const base = baseline[cfg.key];
          const color = cfg.color === "cyan" ? "hsl(185, 90%, 50%)" : "hsl(38, 95%, 55%)";

          return (
            <div key={cfg.key} className="space-y-1">
              <div className="flex items-center gap-2">
                <Icon size={12} style={{ color }} />
                <span className="hud-text" style={{ color, fontSize: language === 'km' ? "0.65rem" : undefined }}>
                  {ui(cfg.labelKey, language)}
                </span>
                <span className="hud-text text-muted-foreground ml-auto text-[0.58rem]">
                  {ui(cfg.unitKey, language)}
                </span>
              </div>
              <VitalBar
                value={val}
                baseline={base}
                critical={cfg.criticalThreshold}
                good={cfg.goodThreshold}
                color={cfg.color}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-3 pt-3 border-t border-border">
        <div className="grid grid-cols-2 gap-2">
          <div className="panel-border rounded p-2 text-center">
            <div className="hud-text text-muted-foreground text-[0.6rem]">{ui("population_met", language)}</div>
            <div className="hud-text text-cyan text-sm mt-0.5">
              {Math.round(vitals.food * 82).toLocaleString()}M
            </div>
          </div>
          <div className="panel-border rounded p-2 text-center">
            <div className="hud-text text-muted-foreground text-[0.6rem]">{ui("unmet_needs", language)}</div>
            <div className="hud-text text-amber text-sm mt-0.5">
              {Math.round((100 - vitals.food) * 82).toLocaleString()}M
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
