import { useState } from "react";
import {
  X, Zap, Sun, Shield, Wheat, Wifi, Droplets, Heart,
  Plus, Trash2, ChevronDown, BookOpen, AlertTriangle
} from "lucide-react";
import {
  PRESET_SCENARIOS,
  type ScenarioDefinition,
  type CustomBreakthrough,
  BLANK_CUSTOM_BREAKTHROUGH,
} from "@/data/scenarios";
import type { VitalSigns } from "@/data/worldGameData";
import { useLanguage } from "@/context/LanguageContext";
import { vitalLabel } from "@/translations";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  Zap, Sun, Shield, Wheat, Wifi, Droplets, Heart, BookOpen,
};

const VITAL_KEYS: (keyof VitalSigns)[] = ["energy", "food", "water", "education", "health", "biodiversity"];

const CATEGORY_COLORS: Record<string, string> = {
  energy: "hsl(185, 90%, 55%)",
  food: "hsl(100, 85%, 55%)",
  water: "hsl(210, 95%, 65%)",
  education: "hsl(270, 80%, 65%)",
  health: "hsl(0, 80%, 65%)",
  political: "hsl(140, 90%, 55%)",
  technology: "hsl(38, 100%, 60%)",
};

interface ActiveScenario {
  definition: ScenarioDefinition;
  enabled: boolean;
}

interface ScenarioBuilderProps {
  activeScenarios: ActiveScenario[];
  onToggleScenario: (id: string) => void;
  onAddScenario: (scenario: ScenarioDefinition) => void;
  onRemoveScenario: (id: string) => void;
  customBreakthroughs: CustomBreakthrough[];
  onCustomBreakthroughChange: (bts: CustomBreakthrough[]) => void;
  onClose: () => void;
}

type Tab = "presets" | "custom";

function BreakthroughCard({
  bt,
  color,
  year,
}: {
  bt: { year: number; label: string; shortLabel: string; effects: { vital: keyof VitalSigns; instantBoost: number; ongoingBonus: number }[] };
  color: string;
  year: number;
}) {
  const lang = useLanguage();
  const isDeployed = year >= bt.year;
  const isPending = year < bt.year;

  return (
    <div
      className="rounded p-2 space-y-1 transition-all duration-300"
      style={{
        background: isDeployed ? `${color.replace(")", ", 0.08)").replace("hsl(", "hsla(")}` : "hsl(220, 20%, 10%)",
        border: `1px solid ${isDeployed ? color.replace(")", ", 0.4)").replace("hsl(", "hsla(") : "hsl(185, 40%, 14%)"}`,
        opacity: isPending ? 0.75 : 1,
      }}
    >
      <div className="flex items-center justify-between">
        <span className="hud-text text-[0.6rem] font-bold" style={{ color }}>
          {bt.year} — {bt.shortLabel}
        </span>
        <span
          className="hud-text text-[0.55rem] px-1.5 rounded"
          style={{
            background: isDeployed ? `${color.replace(")", ", 0.15)").replace("hsl(", "hsla(")}` : "hsl(220, 20%, 14%)",
            color: isDeployed ? color : "hsl(185, 30%, 40%)",
          }}
        >
          {isDeployed ? "DEPLOYED" : "PENDING"} {/* kept as technical term */}
        </span>
      </div>
      <p className="hud-text text-muted-foreground text-[0.58rem]">{bt.label}</p>
      <div className="flex flex-wrap gap-1 mt-1">
        {bt.effects.map((ef) => (
          <span
            key={ef.vital}
            className="hud-text text-[0.55rem] px-1.5 py-0.5 rounded"
            style={{
              background: "hsl(220, 20%, 14%)",
              border: "1px solid hsl(185, 40%, 16%)",
              color: "hsl(185, 60%, 65%)",
            }}
          >
            {vitalLabel(ef.vital, lang)} +{ef.instantBoost}% ({ef.ongoingBonus > 0 ? `+${ef.ongoingBonus}/yr` : "once"})
          </span>
        ))}
      </div>
    </div>
  );
}

function PresetCard({
  scenario,
  isActive,
  onToggle,
  currentYear,
}: {
  scenario: ScenarioDefinition;
  isActive: boolean;
  onToggle: () => void;
  currentYear: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const Icon = ICON_MAP[scenario.icon] || Zap;
  const color = scenario.color;
  const catColor = CATEGORY_COLORS[scenario.category] || color;

  return (
    <div
      className="rounded-lg overflow-hidden transition-all duration-200"
      style={{
        border: `1px solid ${isActive ? color.replace(")", ", 0.5)").replace("hsl(", "hsla(") : "hsl(185, 40%, 14%)"}`,
        background: isActive
          ? color.replace(")", ", 0.06)").replace("hsl(", "hsla(")
          : "hsl(220, 20%, 9%)",
      }}
    >
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 flex-1 min-w-0">
            <Icon size={14} style={{ color, marginTop: 2, flexShrink: 0 }} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="hud-text text-xs" style={{ color }}>
                  {scenario.name}
                </span>
                <span
                  className="hud-text text-[0.55rem] px-1.5 py-0.5 rounded"
                  style={{
                    background: `${catColor.replace(")", ", 0.1)").replace("hsl(", "hsla(")}`,
                    color: catColor,
                    border: `1px solid ${catColor.replace(")", ", 0.3)").replace("hsl(", "hsla(")}`,
                  }}
                >
                  {scenario.category.toUpperCase()}
                </span>
              </div>
              <p className="hud-text text-muted-foreground text-[0.58rem] mt-0.5 leading-relaxed">
                {scenario.theory.slice(0, 120)}...
              </p>
            </div>
          </div>
          <button
            onClick={onToggle}
            className="shrink-0 hud-text text-[0.6rem] px-2 py-1 rounded transition-all duration-200"
            style={{
              background: isActive
                ? color.replace(")", ", 0.2)").replace("hsl(", "hsla(")
                : "hsl(220, 20%, 14%)",
              border: `1px solid ${isActive ? color : "hsl(185, 40%, 20%)"}`,
              color: isActive ? color : "hsl(185, 30%, 50%)",
            }}
          >
            {isActive ? "ACTIVE ✓" : "+ ADD"} {/* technical toggle, left in EN */}
          </button>
        </div>

        <button
          onClick={() => setExpanded((e) => !e)}
          className="flex items-center gap-1 mt-2"
          style={{ color: "hsl(185, 40%, 45%)" }}
        >
          <ChevronDown
            size={10}
            style={{ transform: expanded ? "rotate(180deg)" : undefined, transition: "transform 0.2s" }}
          />
          <span className="hud-text text-[0.58rem]">
            {expanded ? "HIDE DETAILS" : `VIEW ${scenario.breakthroughs.length} BREAKTHROUGHS`}
          </span>
        </button>
      </div>

      {expanded && (
        <div
          className="px-3 pb-3 space-y-2 border-t"
          style={{ borderColor: "hsl(185, 40%, 12%)" }}
        >
          <p className="hud-text text-muted-foreground text-[0.6rem] leading-relaxed pt-2">
            {scenario.detail}
          </p>
          <div className="space-y-2">
            {scenario.breakthroughs.map((bt) => (
              <BreakthroughCard
                key={bt.year}
                bt={bt}
                color={color}
                year={currentYear}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function CustomBreakthroughEditor({
  bts,
  onChange,
}: {
  bts: CustomBreakthrough[];
  onChange: (bts: CustomBreakthrough[]) => void;
}) {
  const lang = useLanguage();
  const addBt = () => {
    const id = Math.random().toString(36).slice(2);
    onChange([...bts, { ...BLANK_CUSTOM_BREAKTHROUGH, id }]);
  };

  const updateBt = (id: string, patch: Partial<CustomBreakthrough>) => {
    onChange(bts.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  };

  const removeBt = (id: string) => {
    onChange(bts.filter((b) => b.id !== id));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="hud-text text-cyan text-xs">CUSTOM THEORY</p>
          <p className="hud-text text-muted-foreground text-[0.58rem]">
            Define your own breakthrough events and see their impact
          </p>
        </div>
        <button
          onClick={addBt}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded"
          style={{
            background: "hsl(185, 90%, 50%, 0.1)",
            border: "1px solid hsl(185, 90%, 50%, 0.35)",
            color: "hsl(185, 90%, 60%)",
          }}
        >
          <Plus size={11} />
          <span className="hud-text text-[0.65rem]">ADD BREAKTHROUGH</span>
        </button>
      </div>

      {bts.length === 0 ? (
        <div
          className="rounded-lg p-6 text-center"
          style={{ background: "hsl(220, 20%, 8%)", border: "1px dashed hsl(185, 40%, 18%)" }}
        >
          <p className="hud-text text-muted-foreground text-[0.65rem]">
            No custom breakthroughs yet. Add one to build your theory.
          </p>
          <p className="hud-text text-[0.6rem] mt-1" style={{ color: "hsl(185, 60%, 50%)" }}>
            Example: "2033 — AI-optimized water distribution deployed globally → Water +18%"
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {bts.map((bt) => (
            <div
              key={bt.id}
              className="rounded-lg p-3 space-y-2.5"
              style={{
                background: "hsl(220, 20%, 9%)",
                border: "1px solid hsl(185, 40%, 16%)",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="hud-text text-cyan text-[0.65rem]">BREAKTHROUGH EVENT</span>
                <button onClick={() => removeBt(bt.id)}>
                  <Trash2 size={12} style={{ color: "hsl(0, 60%, 50%)" }} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="hud-text text-[0.58rem] text-muted-foreground">YEAR</label>
                  <input
                    type="number"
                    min={2027}
                    max={2050}
                    value={bt.year}
                    onChange={(e) => updateBt(bt.id, { year: Number(e.target.value) })}
                    className="w-full hud-text text-[0.65rem] rounded px-2 py-1"
                    style={{
                      background: "hsl(220, 20%, 12%)",
                      border: "1px solid hsl(185, 40%, 18%)",
                      color: "hsl(185, 80%, 80%)",
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <label className="hud-text text-[0.58rem] text-muted-foreground">VITAL SIGN TARGET</label>
                  <select
                    value={bt.targetVital}
                    onChange={(e) => updateBt(bt.id, { targetVital: e.target.value as keyof VitalSigns })}
                    className="w-full hud-text text-[0.65rem] rounded px-2 py-1 appearance-none"
                    style={{
                      background: "hsl(220, 20%, 12%)",
                      border: "1px solid hsl(185, 40%, 18%)",
                      color: "hsl(185, 80%, 80%)",
                    }}
                  >
                    {VITAL_KEYS.map((k) => (
                      <option key={k} value={k}>{vitalLabel(k, lang)}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="hud-text text-[0.58rem] text-muted-foreground">EVENT DESCRIPTION</label>
                <input
                  type="text"
                  placeholder="e.g. Global wireless charging grid deployed"
                  value={bt.label}
                  onChange={(e) => updateBt(bt.id, { label: e.target.value })}
                  className="w-full hud-text text-[0.65rem] rounded px-2 py-1"
                  style={{
                    background: "hsl(220, 20%, 12%)",
                    border: "1px solid hsl(185, 40%, 18%)",
                    color: "hsl(185, 80%, 80%)",
                  }}
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="hud-text text-[0.58rem] text-muted-foreground">
                    INSTANT BOOST ({bt.instantBoost}%)
                  </label>
                  <div className="slider-wrapper">
                    <input
                      type="range"
                      min={0}
                      max={40}
                      value={bt.instantBoost}
                      onChange={(e) => updateBt(bt.id, { instantBoost: Number(e.target.value) })}
                      className="slider-track w-full"
                      style={{
                        background: `linear-gradient(to right, hsl(185, 90%, 50%) 0%, hsl(185, 90%, 50%) ${(bt.instantBoost / 40) * 100}%, hsl(220, 20%, 18%) ${(bt.instantBoost / 40) * 100}%, hsl(220, 20%, 18%) 100%)`,
                      }}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="hud-text text-[0.58rem] text-muted-foreground">
                    ONGOING +{bt.ongoingBonus}%/yr
                  </label>
                  <div className="slider-wrapper">
                    <input
                      type="range"
                      min={0}
                      max={5}
                      step={0.1}
                      value={bt.ongoingBonus}
                      onChange={(e) => updateBt(bt.id, { ongoingBonus: Number(e.target.value) })}
                      className="slider-track slider-amber w-full"
                      style={{
                        background: `linear-gradient(to right, hsl(38, 95%, 55%) 0%, hsl(38, 95%, 55%) ${(bt.ongoingBonus / 5) * 100}%, hsl(220, 20%, 18%) ${(bt.ongoingBonus / 5) * 100}%, hsl(220, 20%, 18%) 100%)`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {bts.length > 0 && (
        <div
          className="p-2 rounded"
          style={{ background: "hsl(38, 95%, 10%)", border: "1px solid hsl(38, 95%, 25%)" }}
        >
          <div className="flex items-start gap-2">
            <AlertTriangle size={11} className="text-amber mt-0.5 shrink-0" />
            <p className="hud-text text-amber text-[0.6rem] leading-relaxed">
              Custom breakthroughs plot as a dashed orange line on the Trends chart, separate from all preset scenarios.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ScenarioBuilder({
  activeScenarios,
  onToggleScenario,
  onAddScenario,
  onRemoveScenario,
  customBreakthroughs,
  onCustomBreakthroughChange,
  onClose,
}: ScenarioBuilderProps) {
  const [tab, setTab] = useState<Tab>("presets");
  const [currentYear] = useState(2026);
  const activeIds = new Set(activeScenarios.map((s) => s.definition.id));
  const maxActive = 3;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(4px)" }}
    >
      <div
        className="relative rounded-xl overflow-hidden flex flex-col"
        style={{
          width: "min(820px, 96vw)",
          maxHeight: "92vh",
          background: "hsl(220, 22%, 7%)",
          border: "1px solid hsl(185, 90%, 50%, 0.3)",
          boxShadow: "0 0 50px hsl(185, 90%, 50%, 0.08)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: "hsl(185, 90%, 50%, 0.15)" }}
        >
          <div>
            <h2 className="hud-text text-cyan text-sm">WHAT-IF SCENARIO BUILDER</h2>
            <p className="hud-text text-muted-foreground text-[0.6rem]">
              TEST THEORIES — COMPARE FUTURES — DESIGN SCIENCE IN ACTION
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div
              className="hud-text text-[0.6rem] px-2.5 py-1 rounded"
              style={{
                background: "hsl(185, 90%, 50%, 0.1)",
                border: "1px solid hsl(185, 90%, 50%, 0.25)",
                color: "hsl(185, 60%, 60%)",
              }}
            >
              {activeIds.size}/{maxActive} ACTIVE
            </div>
            <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div
          className="flex border-b"
          style={{ borderColor: "hsl(185, 40%, 12%)" }}
        >
          {([["presets", "PRESET THEORIES"], ["custom", "CUSTOM THEORY"]] as [Tab, string][]).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className="hud-text text-[0.65rem] px-5 py-3 transition-colors relative"
              style={{
                color: tab === key ? "hsl(185, 90%, 60%)" : "hsl(185, 30%, 45%)",
                borderBottom: tab === key ? "2px solid hsl(185, 90%, 50%)" : "2px solid transparent",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Active scenarios bar */}
        {activeIds.size > 0 && (
          <div
            className="flex items-center gap-2 px-5 py-2 flex-wrap border-b"
            style={{ borderColor: "hsl(185, 40%, 10%)", background: "hsl(220, 22%, 6%)" }}
          >
            <span className="hud-text text-[0.58rem] text-muted-foreground">ACTIVE:</span>
            {activeScenarios.map(({ definition: s }) => (
              <div
                key={s.id}
                className="flex items-center gap-1.5 px-2 py-0.5 rounded"
                style={{
                  background: s.color.replace(")", ", 0.1)").replace("hsl(", "hsla("),
                  border: `1px solid ${s.color.replace(")", ", 0.35)").replace("hsl(", "hsla(")}`,
                }}
              >
                <div className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                <span className="hud-text text-[0.6rem]" style={{ color: s.color }}>{s.shortName}</span>
                <button
                  onClick={() => onRemoveScenario(s.id)}
                  style={{ color: s.color, opacity: 0.7 }}
                  className="hover:opacity-100 transition-opacity ml-0.5"
                >
                  <X size={9} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto scrollbar-thin scroll-ios p-5 space-y-4">
          {tab === "presets" && (
            <>
              {activeIds.size >= maxActive && (
                <div
                  className="flex items-center gap-2 p-2.5 rounded"
                  style={{ background: "hsl(38, 95%, 8%)", border: "1px solid hsl(38, 95%, 25%)" }}
                >
                  <AlertTriangle size={12} className="text-amber shrink-0" />
                  <span className="hud-text text-amber text-[0.65rem]">
                    Maximum {maxActive} scenarios active. Remove one to add another.
                  </span>
                </div>
              )}
              <div className="space-y-3">
                {PRESET_SCENARIOS.map((scenario) => (
                  <PresetCard
                    key={scenario.id}
                    scenario={scenario}
                    isActive={activeIds.has(scenario.id)}
                    onToggle={() => {
                      if (activeIds.has(scenario.id)) {
                        onRemoveScenario(scenario.id);
                      } else if (activeIds.size < maxActive) {
                        onAddScenario(scenario);
                      }
                    }}
                    currentYear={currentYear}
                  />
                ))}
              </div>
            </>
          )}

          {tab === "custom" && (
            <CustomBreakthroughEditor
              bts={customBreakthroughs}
              onChange={onCustomBreakthroughChange}
            />
          )}
        </div>

        {/* Footer */}
        <div
          className="flex items-center justify-between px-5 py-3 border-t"
          style={{ borderColor: "hsl(185, 40%, 12%)", background: "hsl(220, 22%, 6%)" }}
        >
          <p className="hud-text text-muted-foreground text-[0.6rem]">
            Selected scenarios appear as colored lines on the Trends chart
          </p>
          <button
            onClick={onClose}
            className="hud-text text-[0.7rem] px-4 py-1.5 rounded glow-cyan"
            style={{
              background: "hsl(185, 90%, 50%, 0.12)",
              border: "1px solid hsl(185, 90%, 50%, 0.4)",
              color: "hsl(185, 90%, 60%)",
            }}
          >
            CLOSE & COMPARE →
          </button>
        </div>
      </div>
    </div>
  );
}
