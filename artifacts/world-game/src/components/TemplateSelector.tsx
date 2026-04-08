/**
 * TemplateSelector — UI for choosing a built-in river preset or configuring
 * a custom river template. Persists custom templates to localStorage.
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, ChevronUp, Plus, Trash2, Save, CheckCircle } from "lucide-react";
import {
  BUILT_IN_TEMPLATES,
  MEKONG_TEMPLATE,
  loadCustomTemplate,
  saveCustomTemplate,
  deleteCustomTemplate,
  bboxFromStations,
  riverPathFromStations,
  type RiverTemplate,
  type RiverStation,
  type LocalCommunity,
  type WaterBody,
} from "@/data/riverTemplates";

// ── Colour accent per preset ────────────────────────────────────────────────────
const PRESET_COLORS: Record<string, string> = {
  mekong:  "hsl(185, 90%, 50%)",
  nile:    "hsl(38, 90%, 55%)",
  ganges:  "hsl(270, 70%, 60%)",
  amazon:  "hsl(140, 80%, 50%)",
  rhine:   "hsl(210, 80%, 55%)",
  custom:  "hsl(0, 70%, 60%)",
};

const MONTH_NAMES = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

// ── Blank station row for the custom form ──────────────────────────────────────
function blankStation(i: number): RiverStation {
  return { id: `station_${i}`, name: "", lat: 0, lon: 0, alertLevel: 5, dangerLevel: 7, normalLowDry: 1, normalPeakWet: 6 };
}

// ── Custom form state ──────────────────────────────────────────────────────────
interface CustomFormState {
  riverName: string;
  country: string;
  description: string;
  primaryCrop: string;
  wetPeakMonth: number;
  stations: RiverStation[];
  hasWaterBody: boolean;
  waterBodyName: string;
  waterBodyLon: string;
  waterBodyLat: string;
  waterBodyDryKm2: string;
  waterBodyFloodKm2: string;
  hasCommunity: boolean;
  communityName: string;
  communityLon: string;
  communityLat: string;
  communityLiteracy: string;
  communityWater: string;
  communityIllness: string;
  communitySchool: string;
  notes: string;
}

function defaultFormState(existing?: RiverTemplate): CustomFormState {
  const e = existing;
  return {
    riverName:         e?.riverName       ?? "",
    country:           e?.country         ?? "",
    description:       e?.description     ?? "",
    primaryCrop:       e?.primaryCrop     ?? "",
    wetPeakMonth:      e?.wetPeakMonth    ?? 9,
    stations:          e?.stations?.length ? [...e.stations] : [blankStation(1), blankStation(2)],
    hasWaterBody:      !!e?.waterBody,
    waterBodyName:     e?.waterBody?.name ?? "",
    waterBodyLon:      String(e?.waterBody?.centerLon ?? ""),
    waterBodyLat:      String(e?.waterBody?.centerLat ?? ""),
    waterBodyDryKm2:   String(e?.waterBody?.dryAreaKm2 ?? ""),
    waterBodyFloodKm2: String(e?.waterBody?.floodAreaKm2 ?? ""),
    hasCommunity:      !!e?.localCommunity,
    communityName:     e?.localCommunity?.name ?? "",
    communityLon:      String(e?.localCommunity?.lon ?? ""),
    communityLat:      String(e?.localCommunity?.lat ?? ""),
    communityLiteracy: String(e?.localCommunity?.literacyPct ?? ""),
    communityWater:    String(e?.localCommunity?.potableWaterPct ?? ""),
    communityIllness:  String(e?.localCommunity?.waterborneIllnessPct ?? ""),
    communitySchool:   String(e?.localCommunity?.schoolAttendancePct ?? ""),
    notes:             e?.notes ?? "",
  };
}

function formToTemplate(f: CustomFormState): RiverTemplate {
  const stations = f.stations.filter((s) => s.name.trim());
  const bbox = bboxFromStations(stations.length >= 2 ? stations : f.stations);
  const riverPath = riverPathFromStations(stations.length >= 2 ? stations : f.stations);
  const waterBody: WaterBody | undefined = f.hasWaterBody && f.waterBodyName ? {
    name: f.waterBodyName,
    centerLon: parseFloat(f.waterBodyLon) || 0,
    centerLat: parseFloat(f.waterBodyLat) || 0,
    dryAreaKm2: parseFloat(f.waterBodyDryKm2) || 100,
    floodAreaKm2: parseFloat(f.waterBodyFloodKm2) || 500,
  } : undefined;
  const localCommunity: LocalCommunity | undefined = f.hasCommunity && f.communityName ? {
    name: f.communityName,
    lon: parseFloat(f.communityLon) || 0,
    lat: parseFloat(f.communityLat) || 0,
    literacyPct: parseFloat(f.communityLiteracy) || 0,
    potableWaterPct: parseFloat(f.communityWater) || 0,
    waterborneIllnessPct: parseFloat(f.communityIllness) || 0,
    schoolAttendancePct: parseFloat(f.communitySchool) || 0,
  } : undefined;
  return {
    id: "custom",
    riverName: f.riverName || "Custom River",
    country: f.country || "Unknown",
    description: f.description || "",
    bbox,
    wetPeakMonth: f.wetPeakMonth,
    primaryCrop: f.primaryCrop || "Mixed crops",
    stations,
    riverPath,
    waterBody,
    localCommunity,
    notes: f.notes,
  };
}

// ── Station row input ──────────────────────────────────────────────────────────
function StationRow({ station, index, onChange, onRemove, canRemove }: {
  station: RiverStation;
  index: number;
  onChange: (updated: RiverStation) => void;
  onRemove: () => void;
  canRemove: boolean;
}) {
  const u = (field: keyof RiverStation, value: string | number) =>
    onChange({ ...station, [field]: field === "name" || field === "id" ? value : parseFloat(value as string) || 0 });

  const inp = "hud-text text-[0.6rem] w-full rounded px-1.5 py-1 bg-transparent border border-border focus:border-cyan focus:outline-none";

  return (
    <div className="rounded-lg p-2 space-y-1.5" style={{ background: "hsl(220, 22%, 9%)", border: "1px solid hsl(185, 40%, 14%)" }}>
      <div className="flex items-center justify-between mb-1">
        <span className="hud-text text-[0.55rem] text-cyan">STATION {index + 1}</span>
        {canRemove && (
          <button onClick={onRemove} className="text-muted-foreground hover:text-destructive transition-colors">
            <Trash2 size={10} />
          </button>
        )}
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <div>
          <label className="hud-text text-[0.5rem] text-muted-foreground">NAME</label>
          <input className={inp} value={station.name} placeholder="e.g. Kampong Cham"
            onChange={(e) => u("name", e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-1">
          <div>
            <label className="hud-text text-[0.5rem] text-muted-foreground">LAT</label>
            <input className={inp} type="number" value={station.lat || ""} step="0.01" placeholder="12.0"
              onChange={(e) => u("lat", e.target.value)} />
          </div>
          <div>
            <label className="hud-text text-[0.5rem] text-muted-foreground">LON</label>
            <input className={inp} type="number" value={station.lon || ""} step="0.01" placeholder="105.5"
              onChange={(e) => u("lon", e.target.value)} />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-1">
        {(["alertLevel","dangerLevel","normalLowDry","normalPeakWet"] as const).map((field) => (
          <div key={field}>
            <label className="hud-text text-[0.48rem] text-muted-foreground">
              {field === "alertLevel" ? "ALERT m" : field === "dangerLevel" ? "DANGER m"
                : field === "normalLowDry" ? "DRY LOW m" : "WET PEAK m"}
            </label>
            <input className={inp} type="number" value={station[field] || ""} step="0.1"
              onChange={(e) => u(field, e.target.value)} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Custom form ────────────────────────────────────────────────────────────────
function CustomForm({ initial, onSave }: { initial: CustomFormState; onSave: (t: RiverTemplate) => void }) {
  const [f, setF] = useState<CustomFormState>(initial);
  const [saved, setSaved] = useState(false);
  const u = (patch: Partial<CustomFormState>) => setF((prev) => ({ ...prev, ...patch }));

  const inp = "hud-text text-[0.6rem] w-full rounded px-2 py-1.5 bg-transparent border border-border focus:border-cyan focus:outline-none";
  const sel = "hud-text text-[0.6rem] w-full rounded px-2 py-1.5 bg-background border border-border focus:border-cyan focus:outline-none";

  const isValid = f.riverName.trim().length > 0 && f.stations.filter((s) => s.name.trim()).length >= 2;

  function handleSave() {
    const template = formToTemplate(f);
    saveCustomTemplate(template);
    setSaved(true);
    onSave(template);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-3 pb-2">
      {/* Basic info */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="hud-text text-[0.52rem] text-muted-foreground">RIVER NAME *</label>
          <input className={inp} placeholder="e.g. Irrawaddy River" value={f.riverName}
            onChange={(e) => u({ riverName: e.target.value })} />
        </div>
        <div>
          <label className="hud-text text-[0.52rem] text-muted-foreground">COUNTRY / REGION *</label>
          <input className={inp} placeholder="e.g. Myanmar" value={f.country}
            onChange={(e) => u({ country: e.target.value })} />
        </div>
      </div>
      <div>
        <label className="hud-text text-[0.52rem] text-muted-foreground">DESCRIPTION</label>
        <input className={inp} placeholder="Brief description of the river and its significance" value={f.description}
          onChange={(e) => u({ description: e.target.value })} />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="hud-text text-[0.52rem] text-muted-foreground">PRIMARY CROP</label>
          <input className={inp} placeholder="e.g. Rice" value={f.primaryCrop}
            onChange={(e) => u({ primaryCrop: e.target.value })} />
        </div>
        <div>
          <label className="hud-text text-[0.52rem] text-muted-foreground">WET SEASON PEAK MONTH</label>
          <select className={sel} value={f.wetPeakMonth}
            onChange={(e) => u({ wetPeakMonth: parseInt(e.target.value) })}>
            {MONTH_NAMES.map((m, i) => <option key={i + 1} value={i + 1}>{m}</option>)}
          </select>
        </div>
      </div>

      {/* Stations */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="hud-text text-[0.6rem] text-cyan">MONITORING STATIONS (2–4) *</span>
          {f.stations.length < 4 && (
            <button
              onClick={() => u({ stations: [...f.stations, blankStation(f.stations.length + 1)] })}
              className="flex items-center gap-1 hud-text text-[0.55rem] text-cyan hover:opacity-70 transition-opacity"
            >
              <Plus size={10} /> Add Station
            </button>
          )}
        </div>
        <div className="space-y-2">
          {f.stations.map((st, i) => (
            <StationRow
              key={i} station={st} index={i}
              onChange={(updated) => u({ stations: f.stations.map((s, j) => j === i ? updated : s) })}
              onRemove={() => u({ stations: f.stations.filter((_, j) => j !== i) })}
              canRemove={f.stations.length > 2}
            />
          ))}
        </div>
        <p className="hud-text text-[0.5rem] text-muted-foreground mt-1">
          Add stations in upstream → downstream order. Map & hydrograph auto-computed from these coordinates.
        </p>
      </div>

      {/* Optional water body */}
      <div>
        <label className="flex items-center gap-2 cursor-pointer mb-1">
          <input type="checkbox" checked={f.hasWaterBody} onChange={(e) => u({ hasWaterBody: e.target.checked })}
            className="w-3 h-3 accent-cyan-500" />
          <span className="hud-text text-[0.6rem] text-cyan">OPTIONAL: Associated Lake / Reservoir / Floodplain</span>
        </label>
        {f.hasWaterBody && (
          <div className="space-y-1.5 pl-4 border-l border-border">
            <div className="grid grid-cols-3 gap-1.5">
              <div className="col-span-3">
                <label className="hud-text text-[0.5rem] text-muted-foreground">WATER BODY NAME</label>
                <input className={inp} placeholder="e.g. Lake Volta" value={f.waterBodyName}
                  onChange={(e) => u({ waterBodyName: e.target.value })} />
              </div>
              {(["waterBodyLon","waterBodyLat","waterBodyDryKm2","waterBodyFloodKm2"] as const).map((key) => (
                <div key={key}>
                  <label className="hud-text text-[0.5rem] text-muted-foreground">
                    {key === "waterBodyLon" ? "CENTER LON" : key === "waterBodyLat" ? "CENTER LAT"
                      : key === "waterBodyDryKm2" ? "DRY AREA km²" : "FLOOD AREA km²"}
                  </label>
                  <input className={inp} type="number" step="0.01" value={f[key]}
                    onChange={(e) => u({ [key]: e.target.value } as Pick<CustomFormState, typeof key>)} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Optional community */}
      <div>
        <label className="flex items-center gap-2 cursor-pointer mb-1">
          <input type="checkbox" checked={f.hasCommunity} onChange={(e) => u({ hasCommunity: e.target.checked })}
            className="w-3 h-3 accent-cyan-500" />
          <span className="hud-text text-[0.6rem] text-cyan">OPTIONAL: Local Community Stats</span>
        </label>
        {f.hasCommunity && (
          <div className="space-y-1.5 pl-4 border-l border-border">
            <div className="grid grid-cols-2 gap-1.5">
              <div>
                <label className="hud-text text-[0.5rem] text-muted-foreground">COMMUNITY NAME</label>
                <input className={inp} placeholder="e.g. Mandalay" value={f.communityName}
                  onChange={(e) => u({ communityName: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-1">
                <div>
                  <label className="hud-text text-[0.5rem] text-muted-foreground">LON</label>
                  <input className={inp} type="number" step="0.01" value={f.communityLon}
                    onChange={(e) => u({ communityLon: e.target.value })} />
                </div>
                <div>
                  <label className="hud-text text-[0.5rem] text-muted-foreground">LAT</label>
                  <input className={inp} type="number" step="0.01" value={f.communityLat}
                    onChange={(e) => u({ communityLat: e.target.value })} />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-1">
              {(["communityLiteracy","communityWater","communityIllness","communitySchool"] as const).map((key) => (
                <div key={key}>
                  <label className="hud-text text-[0.48rem] text-muted-foreground">
                    {key === "communityLiteracy" ? "LITERACY %" : key === "communityWater" ? "WATER ACCESS %"
                      : key === "communityIllness" ? "ILLNESS %" : "SCHOOL %"}
                  </label>
                  <input className={inp} type="number" min={0} max={100} step={0.1} value={f[key]}
                    onChange={(e) => u({ [key]: e.target.value } as Pick<CustomFormState, typeof key>)} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Notes */}
      <div>
        <label className="hud-text text-[0.52rem] text-muted-foreground">NOTES (optional)</label>
        <input className={inp} placeholder="Data sources, context, local contacts..." value={f.notes}
          onChange={(e) => u({ notes: e.target.value })} />
      </div>

      {/* Save */}
      <button
        onClick={handleSave}
        disabled={!isValid}
        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg transition-all"
        style={{
          background: isValid ? (saved ? "hsl(140, 70%, 10%)" : "hsl(185, 90%, 50%, 0.12)") : "hsl(220, 20%, 12%)",
          border: isValid ? (saved ? "1px solid hsl(140, 70%, 35%)" : "1px solid hsl(185, 90%, 40%)") : "1px solid hsl(185, 20%, 20%)",
          opacity: isValid ? 1 : 0.5,
          cursor: isValid ? "pointer" : "not-allowed",
        }}
      >
        {saved ? <CheckCircle size={13} style={{ color: "hsl(140, 80%, 55%)" }} /> : <Save size={13} style={{ color: "hsl(185, 90%, 60%)" }} />}
        <span className="hud-text text-[0.65rem]" style={{ color: saved ? "hsl(140, 80%, 65%)" : "hsl(185, 90%, 65%)" }}>
          {saved ? "SAVED — LOADING TEMPLATE" : "SAVE & ACTIVATE CUSTOM TEMPLATE"}
        </span>
      </button>
      {!isValid && (
        <p className="hud-text text-[0.52rem] text-center" style={{ color: "hsl(38, 90%, 55%)" }}>
          Enter a river name and at least 2 stations with names to save.
        </p>
      )}
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────
interface Props {
  current: RiverTemplate;
  onSelect: (template: RiverTemplate) => void;
  onClose: () => void;
}

export default function TemplateSelector({ current, onSelect, onClose }: Props) {
  const [customTemplate, setCustomTemplate] = useState<RiverTemplate | null>(null);
  const [showCustomForm, setShowCustomForm] = useState(false);

  useEffect(() => {
    setCustomTemplate(loadCustomTemplate());
  }, []);

  function handleSelectPreset(template: RiverTemplate) {
    onSelect(template);
    onClose();
  }

  function handleCustomSaved(template: RiverTemplate) {
    setCustomTemplate(template);
    onSelect(template);
  }

  function handleDeleteCustom() {
    deleteCustomTemplate();
    setCustomTemplate(null);
    if (current.id === "custom") onSelect(MEKONG_TEMPLATE);
  }

  const allTemplates = customTemplate
    ? [...BUILT_IN_TEMPLATES, customTemplate]
    : BUILT_IN_TEMPLATES;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 px-4"
      style={{ background: "hsla(220, 25%, 4%, 0.92)", backdropFilter: "blur(4px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        initial={{ y: -20, scale: 0.97 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: -20, scale: 0.97 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="w-full max-w-2xl rounded-xl overflow-hidden flex flex-col"
        style={{ background: "hsl(220, 22%, 7%)", border: "1px solid hsl(185, 40%, 16%)", maxHeight: "85vh" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border shrink-0">
          <div>
            <h2 className="hud-text text-cyan text-sm font-bold">RIVER SYSTEM TEMPLATE</h2>
            <p className="hud-text text-[0.55rem] text-muted-foreground">
              Select a built-in preset or configure your own river monitoring network
            </p>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors p-1">
            <X size={16} />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ scrollbarWidth: "none" }}>

          {/* Preset grid */}
          <div>
            <h3 className="hud-text text-[0.6rem] text-muted-foreground mb-2">BUILT-IN PRESETS</h3>
            <div className="grid grid-cols-1 gap-2">
              {allTemplates.map((template) => {
                const isActive = current.id === template.id;
                const color = PRESET_COLORS[template.id] ?? "hsl(185, 60%, 55%)";
                return (
                  <button
                    key={template.id}
                    onClick={() => handleSelectPreset(template)}
                    className="w-full text-left rounded-lg p-3 flex items-center gap-3 transition-all group"
                    style={{
                      background: isActive ? `${color}12` : "hsl(220, 20%, 10%)",
                      border: `1px solid ${isActive ? color + "55" : "hsl(185, 20%, 14%)"}`,
                    }}
                  >
                    <div
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ background: color, boxShadow: isActive ? `0 0 8px ${color}` : "none" }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="hud-text text-[0.68rem] font-bold" style={{ color }}>
                          {template.riverName}
                        </span>
                        <span className="hud-text text-[0.52rem] text-muted-foreground">
                          {template.country}
                        </span>
                        {isActive && (
                          <span className="hud-text text-[0.48rem] px-1.5 py-0.5 rounded ml-auto"
                            style={{ background: `${color}20`, color, border: `1px solid ${color}44` }}>
                            ACTIVE
                          </span>
                        )}
                      </div>
                      <p className="hud-text text-[0.55rem] text-muted-foreground line-clamp-1">{template.description}</p>
                      <div className="flex gap-3 mt-1">
                        <span className="hud-text text-[0.5rem]" style={{ color: `${color}aa` }}>
                          {template.stations.length} stations
                        </span>
                        <span className="hud-text text-[0.5rem]" style={{ color: `${color}aa` }}>
                          Peak: {["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][template.wetPeakMonth - 1]}
                        </span>
                        <span className="hud-text text-[0.5rem]" style={{ color: `${color}aa` }}>
                          {template.primaryCrop}
                        </span>
                        {template.id === "custom" && (
                          <button
                            onClick={(e) => { e.stopPropagation(); handleDeleteCustom(); }}
                            className="ml-auto hud-text text-[0.5rem] flex items-center gap-1 hover:text-destructive transition-colors"
                            style={{ color: "hsl(185, 20%, 40%)" }}
                          >
                            <Trash2 size={9} /> Remove custom
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="shrink-0 text-muted-foreground group-hover:text-cyan transition-colors">
                      <ChevronDown size={13} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom form section */}
          <div className="border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => setShowCustomForm((v) => !v)}
              className="w-full flex items-center justify-between p-3 transition-all"
              style={{ background: showCustomForm ? "hsl(220, 20%, 10%)" : "transparent" }}
            >
              <div className="flex items-center gap-2">
                <Plus size={12} style={{ color: "hsl(0, 70%, 60%)" }} />
                <span className="hud-text text-[0.65rem] font-bold" style={{ color: "hsl(0, 70%, 65%)" }}>
                  CONFIGURE CUSTOM RIVER TEMPLATE
                </span>
              </div>
              {showCustomForm ? <ChevronUp size={13} className="text-muted-foreground" /> : <ChevronDown size={13} className="text-muted-foreground" />}
            </button>

            <AnimatePresence>
              {showCustomForm && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-3 pt-2 pb-3 border-t border-border">
                    <CustomForm
                      initial={defaultFormState(customTemplate ?? undefined)}
                      onSave={handleCustomSaved}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className="hud-text text-[0.5rem] text-muted-foreground text-center">
            Custom templates are saved locally in your browser. Built-in presets use calibrated MRC / USGS / EEA hydrological data.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
