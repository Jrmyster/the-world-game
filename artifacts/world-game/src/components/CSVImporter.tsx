import { useState, useRef, useCallback } from "react";
import {
  Upload, X, FileText, RefreshCw, CheckCircle, AlertTriangle,
  ChevronDown, Download, ExternalLink
} from "lucide-react";
import {
  parseCSV, autoDetectColumns, extractVitals, getAvailableYears,
  type ParsedCSV, type ColumnMapping, type ImportedVitals,
  CSV_TEMPLATES, SAMPLE_CSV,
} from "@/data/csvParser";
import type { VitalSigns } from "@/data/worldGameData";

interface CSVImporterProps {
  onImport: (vitals: Partial<VitalSigns>, label: string) => void;
  onClose: () => void;
}

const VITAL_LABELS: Record<string, string> = {
  energy: "Clean Energy",
  food: "Food Security",
  water: "Clean Water",
  education: "Education",
  health: "Global Health",
  biodiversity: "Biodiversity",
  yearColumn: "Year Column",
  countryColumn: "Country Column",
};

const MAPPING_KEYS: (keyof ColumnMapping)[] = [
  "countryColumn", "yearColumn",
  "energy", "food", "water", "education", "health", "biodiversity",
];

type Step = "upload" | "map" | "preview" | "done";

export default function CSVImporter({ onImport, onClose }: CSVImporterProps) {
  const [step, setStep] = useState<Step>("upload");
  const [parsed, setParsed] = useState<ParsedCSV | null>(null);
  const [mapping, setMapping] = useState<ColumnMapping | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [availableYears, setAvailableYears] = useState<number[]>([]);
  const [result, setResult] = useState<ImportedVitals | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback(async (file: File) => {
    if (!file.name.toLowerCase().endsWith(".csv")) {
      setError("Please upload a .csv file.");
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const data = await parseCSV(file);
      if (data.rowCount === 0) {
        setError("The CSV file appears to be empty.");
        setIsLoading(false);
        return;
      }
      const detected = autoDetectColumns(data.headers);
      setParsed(data);
      setFileName(file.name);
      setMapping(detected);
      if (detected.yearColumn) {
        const years = getAvailableYears(data, detected.yearColumn);
        setAvailableYears(years);
        setSelectedYear(years[0] || null);
      }
      setStep("map");
    } catch (e) {
      setError((e as Error).message || "Failed to parse CSV.");
    }
    setIsLoading(false);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleExtract = () => {
    if (!parsed || !mapping) return;
    const imported = extractVitals(parsed, mapping, selectedYear);
    setResult(imported);
    setStep("preview");
  };

  const handleConfirm = () => {
    if (!result) return;
    onImport(result.vitals, fileName || "CSV Import");
    setStep("done");
  };

  const downloadSample = () => {
    const blob = new Blob([SAMPLE_CSV], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "world-game-sample.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}
    >
      <div
        className="relative rounded-xl overflow-hidden flex flex-col"
        style={{
          width: "min(760px, 96vw)",
          maxHeight: "90vh",
          background: "hsl(220, 22%, 8%)",
          border: "1px solid hsl(185, 90%, 50%, 0.3)",
          boxShadow: "0 0 40px hsl(185, 90%, 50%, 0.1)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: "hsl(185, 90%, 50%, 0.2)" }}
        >
          <div>
            <h2 className="hud-text text-cyan text-sm">DATA IMPORT — CSV PARSER</h2>
            <p className="hud-text text-muted-foreground text-[0.6rem]">
              WORLD BANK / UN / FAO / WHO / CUSTOM FORMAT
            </p>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Step indicator */}
        <div className="flex items-center px-5 py-2 gap-3" style={{ borderBottom: "1px solid hsl(185, 40%, 12%)" }}>
          {(["upload", "map", "preview"] as Step[]).map((s, i) => {
            const steps = ["upload", "map", "preview", "done"];
            const active = steps.indexOf(step) >= steps.indexOf(s);
            return (
              <div key={s} className="flex items-center gap-2">
                {i > 0 && (
                  <div className="w-8 h-px" style={{ background: active ? "hsl(185, 90%, 50%)" : "hsl(185, 30%, 20%)" }} />
                )}
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-4 h-4 rounded-full flex items-center justify-center hud-text text-[0.55rem]"
                    style={{
                      background: active ? "hsl(185, 90%, 50%, 0.2)" : "hsl(220, 20%, 14%)",
                      border: `1px solid ${active ? "hsl(185, 90%, 50%)" : "hsl(185, 30%, 20%)"}`,
                      color: active ? "hsl(185, 90%, 60%)" : "hsl(185, 30%, 40%)",
                    }}
                  >
                    {i + 1}
                  </div>
                  <span
                    className="hud-text text-[0.6rem] uppercase hidden sm:block"
                    style={{ color: active ? "hsl(185, 90%, 60%)" : "hsl(185, 30%, 40%)" }}
                  >
                    {s === "upload" ? "Upload" : s === "map" ? "Map Columns" : "Preview & Import"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto scrollbar-thin p-5 space-y-5">

          {/* ── STEP: UPLOAD ── */}
          {step === "upload" && (
            <div className="space-y-5">
              {/* Drop zone */}
              <div
                className="relative rounded-lg border-2 border-dashed p-10 flex flex-col items-center justify-center gap-3 cursor-pointer transition-colors"
                style={{
                  borderColor: isDragging
                    ? "hsl(185, 90%, 55%)"
                    : "hsl(185, 40%, 20%)",
                  background: isDragging
                    ? "hsl(185, 90%, 50%, 0.05)"
                    : "hsl(220, 20%, 6%)",
                }}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={() => setIsDragging(false)}
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={28} style={{ color: "hsl(185, 90%, 50%)", opacity: 0.8 }} />
                <div className="text-center">
                  <p className="hud-text text-cyan text-xs">DRAG & DROP A CSV FILE</p>
                  <p className="hud-text text-muted-foreground text-[0.6rem] mt-1">
                    OR CLICK TO BROWSE — .CSV FORMAT ONLY
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv"
                  className="hidden"
                  onChange={handleFileChange}
                />
                {isLoading && (
                  <div className="flex items-center gap-2">
                    <RefreshCw size={12} className="animate-spin text-cyan" />
                    <span className="hud-text text-cyan text-xs">PARSING...</span>
                  </div>
                )}
              </div>

              {error && (
                <div className="flex items-center gap-2 p-3 rounded" style={{ background: "hsl(0, 80%, 10%)", border: "1px solid hsl(0, 80%, 30%)" }}>
                  <AlertTriangle size={13} className="text-destructive shrink-0" />
                  <span className="hud-text text-destructive text-xs">{error}</span>
                </div>
              )}

              {/* Supported sources */}
              <div>
                <p className="hud-text text-muted-foreground text-[0.6rem] mb-3">SUPPORTED DATA SOURCES</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {CSV_TEMPLATES.map((t) => (
                    <div
                      key={t.name}
                      className="rounded-lg p-3 space-y-1.5"
                      style={{ background: "hsl(220, 20%, 10%)", border: "1px solid hsl(185, 40%, 14%)" }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="hud-text text-cyan text-xs">{t.name}</span>
                        {t.url && (
                          <a
                            href={t.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-muted-foreground hover:text-cyan transition-colors"
                          >
                            <ExternalLink size={11} />
                          </a>
                        )}
                      </div>
                      <p className="hud-text text-muted-foreground text-[0.58rem]">{t.description}</p>
                      <p className="hud-text text-[0.58rem]" style={{ color: "hsl(185, 50%, 50%)" }}>
                        {t.mappingHint}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={downloadSample}
                  className="flex items-center gap-2 px-3 py-1.5 rounded transition-colors"
                  style={{
                    background: "hsl(220, 20%, 12%)",
                    border: "1px solid hsl(185, 40%, 18%)",
                    color: "hsl(185, 60%, 60%)",
                  }}
                >
                  <Download size={11} />
                  <span className="hud-text text-[0.65rem]">DOWNLOAD SAMPLE CSV</span>
                </button>
              </div>
            </div>
          )}

          {/* ── STEP: MAP ── */}
          {step === "map" && parsed && mapping && (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <FileText size={14} className="text-cyan" />
                <div>
                  <p className="hud-text text-cyan text-xs">{fileName}</p>
                  <p className="hud-text text-muted-foreground text-[0.58rem]">
                    {parsed.rowCount} ROWS · {parsed.headers.length} COLUMNS DETECTED
                  </p>
                </div>
              </div>

              {/* Year filter */}
              {mapping.yearColumn && availableYears.length > 0 && (
                <div className="space-y-1.5">
                  <label className="hud-text text-amber text-[0.65rem]">FILTER BY YEAR</label>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() => setSelectedYear(null)}
                      className="hud-text text-[0.6rem] px-2.5 py-1 rounded transition-colors"
                      style={{
                        background: selectedYear === null ? "hsl(38, 95%, 55%, 0.2)" : "hsl(220, 20%, 12%)",
                        border: `1px solid ${selectedYear === null ? "hsl(38, 95%, 55%)" : "hsl(185, 40%, 18%)"}`,
                        color: selectedYear === null ? "hsl(38, 95%, 65%)" : "hsl(185, 30%, 50%)",
                      }}
                    >
                      ALL YEARS (AVG)
                    </button>
                    {availableYears.slice(0, 12).map((y) => (
                      <button
                        key={y}
                        onClick={() => setSelectedYear(y)}
                        className="hud-text text-[0.6rem] px-2.5 py-1 rounded transition-colors"
                        style={{
                          background: selectedYear === y ? "hsl(185, 90%, 50%, 0.15)" : "hsl(220, 20%, 12%)",
                          border: `1px solid ${selectedYear === y ? "hsl(185, 90%, 50%)" : "hsl(185, 40%, 16%)"}`,
                          color: selectedYear === y ? "hsl(185, 90%, 60%)" : "hsl(185, 30%, 50%)",
                        }}
                      >
                        {y}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Column mapping */}
              <div>
                <p className="hud-text text-muted-foreground text-[0.6rem] mb-3">
                  COLUMN MAPPING — AUTO-DETECTED FROM HEADERS (ADJUST AS NEEDED)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {MAPPING_KEYS.map((key) => {
                    const isVital = !["yearColumn", "countryColumn"].includes(key);
                    const label = VITAL_LABELS[key] || key;
                    const color = isVital ? "hsl(185, 90%, 55%)" : "hsl(38, 95%, 55%)";

                    return (
                      <div key={key} className="space-y-1">
                        <label className="hud-text text-[0.6rem]" style={{ color }}>
                          {label.toUpperCase()}
                          {isVital && <span className="text-muted-foreground ml-1">(VITAL SIGN)</span>}
                        </label>
                        <div className="relative">
                          <select
                            value={mapping[key] || ""}
                            onChange={(e) => {
                              setMapping((prev) =>
                                prev ? { ...prev, [key]: e.target.value || null } : prev
                              );
                              if (key === "yearColumn" && e.target.value && parsed) {
                                const years = getAvailableYears(parsed, e.target.value);
                                setAvailableYears(years);
                                setSelectedYear(years[0] || null);
                              }
                            }}
                            className="w-full hud-text text-[0.65rem] rounded px-2 py-1.5 appearance-none pr-6"
                            style={{
                              background: "hsl(220, 20%, 12%)",
                              border: `1px solid ${mapping[key] ? "hsl(185, 40%, 22%)" : "hsl(220, 20%, 18%)"}`,
                              color: mapping[key] ? "hsl(185, 80%, 80%)" : "hsl(185, 30%, 45%)",
                            }}
                          >
                            <option value="">— not mapped —</option>
                            {parsed.headers.map((h) => (
                              <option key={h} value={h}>{h}</option>
                            ))}
                          </select>
                          <ChevronDown
                            size={11}
                            className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"
                            style={{ color: "hsl(185, 30%, 45%)" }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Data preview table */}
              <div>
                <p className="hud-text text-muted-foreground text-[0.6rem] mb-2">DATA PREVIEW (FIRST 5 ROWS)</p>
                <div className="overflow-x-auto rounded" style={{ border: "1px solid hsl(185, 40%, 14%)" }}>
                  <table className="w-full text-left" style={{ borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ background: "hsl(220, 20%, 10%)" }}>
                        {parsed.headers.slice(0, 8).map((h) => (
                          <th
                            key={h}
                            className="hud-text text-[0.58rem] px-2 py-1.5 whitespace-nowrap"
                            style={{
                              color: Object.values(mapping).includes(h)
                                ? "hsl(185, 90%, 60%)"
                                : "hsl(185, 30%, 45%)",
                              borderBottom: "1px solid hsl(185, 40%, 12%)",
                            }}
                          >
                            {h}
                            {Object.values(mapping).includes(h) && (
                              <span className="ml-1 text-cyan">◆</span>
                            )}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {parsed.rows.slice(0, 5).map((row, i) => (
                        <tr
                          key={i}
                          style={{ background: i % 2 === 0 ? "transparent" : "hsl(220, 20%, 8%)" }}
                        >
                          {parsed.headers.slice(0, 8).map((h) => (
                            <td
                              key={h}
                              className="hud-text text-[0.58rem] px-2 py-1 whitespace-nowrap"
                              style={{
                                color: Object.values(mapping).includes(h)
                                  ? "hsl(185, 80%, 78%)"
                                  : "hsl(185, 20%, 50%)",
                              }}
                            >
                              {String(row[h] ?? "—")}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => { setStep("upload"); setParsed(null); setMapping(null); setFileName(null); setError(null); }}
                  className="hud-text text-[0.65rem] px-3 py-1.5 rounded"
                  style={{
                    background: "hsl(220, 20%, 12%)",
                    border: "1px solid hsl(185, 40%, 16%)",
                    color: "hsl(185, 30%, 50%)",
                  }}
                >
                  ← BACK
                </button>
                <button
                  onClick={handleExtract}
                  className="hud-text text-[0.65rem] px-4 py-1.5 rounded glow-cyan transition-all"
                  style={{
                    background: "hsl(185, 90%, 50%, 0.15)",
                    border: "1px solid hsl(185, 90%, 50%, 0.5)",
                    color: "hsl(185, 90%, 65%)",
                  }}
                >
                  EXTRACT VITALS →
                </button>
              </div>
            </div>
          )}

          {/* ── STEP: PREVIEW ── */}
          {step === "preview" && result && (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <CheckCircle size={16} className="text-green-neon" />
                <div>
                  <p className="hud-text text-cyan text-xs">EXTRACTION COMPLETE</p>
                  <p className="hud-text text-muted-foreground text-[0.58rem]">
                    {result.rowsUsed} ROWS PROCESSED
                    {result.year ? ` · YEAR ${result.year}` : " · ALL YEARS (AVERAGED)"}
                  </p>
                </div>
              </div>

              {Object.keys(result.vitals).length === 0 ? (
                <div className="p-4 rounded" style={{ background: "hsl(38, 95%, 10%)", border: "1px solid hsl(38, 95%, 30%)" }}>
                  <div className="flex items-center gap-2">
                    <AlertTriangle size={13} className="text-amber" />
                    <span className="hud-text text-amber text-xs">
                      NO VITAL SIGNS EXTRACTED — Go back and adjust column mapping.
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="hud-text text-muted-foreground text-[0.6rem]">EXTRACTED VITAL SIGNS — WILL REPLACE SIMULATION BASELINE</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {(Object.entries(result.vitals) as [keyof VitalSigns, number][]).map(([key, value]) => {
                      const color = value < 50 ? "hsl(0, 80%, 55%)" : value < 75 ? "hsl(38, 95%, 55%)" : "hsl(140, 80%, 50%)";
                      return (
                        <div
                          key={key}
                          className="rounded-lg p-3 space-y-2"
                          style={{ background: "hsl(220, 20%, 10%)", border: "1px solid hsl(185, 40%, 14%)" }}
                        >
                          <p className="hud-text text-[0.6rem] text-muted-foreground">{VITAL_LABELS[key]?.toUpperCase()}</p>
                          <div className="hud-text text-xl font-bold" style={{ color }}>
                            {value.toFixed(1)}%
                          </div>
                          <div className="h-1 bg-secondary rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${value}%`, background: color, boxShadow: `0 0 4px ${color}66` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="p-3 rounded" style={{ background: "hsl(185, 40%, 8%)", border: "1px solid hsl(185, 40%, 16%)" }}>
                <p className="hud-text text-[0.6rem] text-cyan mb-1">WHAT HAPPENS NEXT</p>
                <p className="hud-text text-muted-foreground text-[0.58rem] leading-relaxed">
                  The extracted values will become the 2026 baseline for the simulation. Your resource allocation sliders then project from this real-world starting point through 2050. Vital signs not found in the CSV remain at their default values.
                </p>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep("map")}
                  className="hud-text text-[0.65rem] px-3 py-1.5 rounded"
                  style={{
                    background: "hsl(220, 20%, 12%)",
                    border: "1px solid hsl(185, 40%, 16%)",
                    color: "hsl(185, 30%, 50%)",
                  }}
                >
                  ← ADJUST MAPPING
                </button>
                <button
                  onClick={handleConfirm}
                  disabled={Object.keys(result.vitals).length === 0}
                  className="hud-text text-[0.65rem] px-4 py-1.5 rounded glow-green transition-all"
                  style={{
                    background: Object.keys(result.vitals).length === 0 ? "hsl(220, 20%, 12%)" : "hsl(140, 80%, 50%, 0.15)",
                    border: `1px solid ${Object.keys(result.vitals).length === 0 ? "hsl(185, 40%, 16%)" : "hsl(140, 80%, 50%, 0.5)"}`,
                    color: Object.keys(result.vitals).length === 0 ? "hsl(185, 30%, 35%)" : "hsl(140, 80%, 65%)",
                    cursor: Object.keys(result.vitals).length === 0 ? "not-allowed" : "pointer",
                  }}
                >
                  IMPORT TO SIMULATION ✓
                </button>
              </div>
            </div>
          )}

          {/* ── STEP: DONE ── */}
          {step === "done" && (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <CheckCircle size={36} style={{ color: "hsl(140, 80%, 50%)" }} />
              <div className="text-center">
                <p className="hud-text text-cyan text-sm">IMPORT SUCCESSFUL</p>
                <p className="hud-text text-muted-foreground text-[0.6rem] mt-1">
                  Simulation baseline updated with real-world data.
                </p>
                <p className="hud-text text-muted-foreground text-[0.6rem] mt-0.5">
                  Adjust allocations and run the simulation to project from your data.
                </p>
              </div>
              <button
                onClick={onClose}
                className="hud-text text-[0.7rem] px-5 py-2 rounded glow-cyan"
                style={{
                  background: "hsl(185, 90%, 50%, 0.15)",
                  border: "1px solid hsl(185, 90%, 50%, 0.5)",
                  color: "hsl(185, 90%, 65%)",
                }}
              >
                RETURN TO WORLD GAME
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
