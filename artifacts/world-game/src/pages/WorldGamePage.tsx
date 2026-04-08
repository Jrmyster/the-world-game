import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GitBranch } from "lucide-react";
import HUDHeader from "@/components/HUDHeader";
import WorldMap from "@/components/WorldMap";
import VitalSignsPanel from "@/components/VitalSignsPanel";
import ResourceAllocator from "@/components/ResourceAllocator";
import TrendsEngine from "@/components/TrendsEngine";
import FullerPrinciplesPanel from "@/components/FullerPrinciplesPanel";
import CSVImporter from "@/components/CSVImporter";
import ScenarioBuilder from "@/components/ScenarioBuilder";
import {
  runSimulation,
  BASE_ALLOCATION,
  BASE_VITALS_2026,
  BASE_SIMULATION_2026,
  FULLER_PRINCIPLES,
  type ResourceAllocation,
  type SimulationYear,
  type VitalSigns,
} from "@/data/worldGameData";
import {
  runScenarioSimulation,
  type ScenarioDefinition,
  type CustomBreakthrough,
} from "@/data/scenarios";

type OverlayType = "none" | "population" | "energy" | "water" | "food";

const START_YEAR = 2026;
const END_YEAR = 2050;

interface ActiveScenario {
  definition: ScenarioDefinition;
  enabled: boolean;
}

export default function WorldGamePage() {
  const [allocation, setAllocation] = useState<ResourceAllocation>({ ...BASE_ALLOCATION });
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentYear, setCurrentYear] = useState(START_YEAR);
  const [simulationSpeed, setSimulationSpeed] = useState(250);
  const [overlay, setOverlay] = useState<OverlayType>("none");
  const [activeTab, setActiveTab] = useState("vitals");
  const intervalRef = useRef<number | undefined>(undefined);

  // CSV import state
  const [showImporter, setShowImporter] = useState(false);
  const [importedBaseline, setImportedBaseline] = useState<Partial<VitalSigns> | null>(null);
  const [importedLabel, setImportedLabel] = useState<string | null>(null);

  // Scenario builder state
  const [showScenarioBuilder, setShowScenarioBuilder] = useState(false);
  const [activeScenarios, setActiveScenarios] = useState<ActiveScenario[]>([]);
  const [customBreakthroughs, setCustomBreakthroughs] = useState<CustomBreakthrough[]>([]);

  // Effective baseline
  const effectiveBaseline: VitalSigns = importedBaseline
    ? { ...BASE_VITALS_2026, ...importedBaseline }
    : BASE_VITALS_2026;

  // Base simulation timeline
  const fullTimeline = runSimulation(allocation, START_YEAR, END_YEAR, importedBaseline || undefined);

  // Scenario timelines
  const scenarioOverlays = useMemo(() =>
    activeScenarios.map((s) => ({
      definition: s.definition,
      timeline: runScenarioSimulation(s.definition, fullTimeline, START_YEAR, END_YEAR),
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeScenarios, JSON.stringify(fullTimeline.map((y) => y.year))]
  );

  // Custom breakthrough simulation
  const customScenarioTimeline = useMemo((): SimulationYear[] | null => {
    if (customBreakthroughs.length === 0) return null;
    // Build a synthetic scenario from custom breakthroughs
    const syntheticScenario: ScenarioDefinition = {
      id: "custom",
      name: "Custom Theory",
      shortName: "Custom",
      color: "hsl(38, 95%, 60%)",
      icon: "Zap",
      category: "technology",
      theory: "Custom user-defined theory",
      detail: "",
      allocationShift: {},
      breakthroughs: customBreakthroughs.map((cb) => ({
        year: cb.year,
        label: cb.label || "Custom event",
        shortLabel: "CUSTOM",
        effects: [
          {
            vital: cb.targetVital,
            instantBoost: cb.instantBoost,
            ongoingBonus: cb.ongoingBonus,
          },
        ],
      })),
    };
    return runScenarioSimulation(syntheticScenario, fullTimeline, START_YEAR, END_YEAR);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [customBreakthroughs, JSON.stringify(fullTimeline.map((y) => y.year))]);

  const currentSimData: SimulationYear =
    fullTimeline.find((y) => y.year === currentYear) || BASE_SIMULATION_2026;
  const currentVitals = currentSimData.vitals;
  const simulationProgress = (currentYear - START_YEAR) / (END_YEAR - START_YEAR);

  const overallImprovement =
    Object.values(currentVitals).reduce((s, v) => s + v, 0) / 6
    - Object.values(effectiveBaseline).reduce((s, v) => s + v, 0) / 6;

  const handleAllocationChange = useCallback((key: keyof ResourceAllocation, value: number) => {
    setAllocation((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleTogglePlay = useCallback(() => {
    if (currentYear >= END_YEAR) setCurrentYear(START_YEAR);
    setIsPlaying((prev) => !prev);
  }, [currentYear]);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setCurrentYear(START_YEAR);
    setAllocation({ ...BASE_ALLOCATION });
    setImportedBaseline(null);
    setImportedLabel(null);
  }, []);

  const handleImport = useCallback((vitals: Partial<VitalSigns>, label: string) => {
    setImportedBaseline(vitals);
    setImportedLabel(label);
    setCurrentYear(START_YEAR);
    setIsPlaying(false);
    setShowImporter(false);
  }, []);

  // Scenario callbacks
  const handleAddScenario = useCallback((definition: ScenarioDefinition) => {
    setActiveScenarios((prev) => {
      if (prev.find((s) => s.definition.id === definition.id)) return prev;
      return [...prev, { definition, enabled: true }];
    });
  }, []);

  const handleRemoveScenario = useCallback((id: string) => {
    setActiveScenarios((prev) => prev.filter((s) => s.definition.id !== id));
  }, []);

  const handleToggleScenario = useCallback((id: string) => {
    setActiveScenarios((prev) =>
      prev.map((s) => (s.definition.id === id ? { ...s, enabled: !s.enabled } : s))
    );
  }, []);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = window.setInterval(() => {
        setCurrentYear((prev) => {
          if (prev >= END_YEAR) { setIsPlaying(false); return prev; }
          return prev + 1;
        });
      }, simulationSpeed);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, simulationSpeed]);

  const scenarioCount = activeScenarios.length + (customBreakthroughs.length > 0 ? 1 : 0);

  const trendsSection = (
    <TrendsEngine
      timeline={fullTimeline}
      currentYear={currentYear}
      scenarioOverlays={scenarioOverlays}
      customScenarioTimeline={customScenarioTimeline}
    />
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col p-2 sm:p-3 gap-2 sm:gap-3">
      {/* Scan line overlay */}
      <div className="scan-line fixed inset-0 pointer-events-none z-40" />

      {/* Modals */}
      {showImporter && (
        <CSVImporter onImport={handleImport} onClose={() => setShowImporter(false)} />
      )}
      {showScenarioBuilder && (
        <ScenarioBuilder
          activeScenarios={activeScenarios}
          onToggleScenario={handleToggleScenario}
          onAddScenario={handleAddScenario}
          onRemoveScenario={handleRemoveScenario}
          customBreakthroughs={customBreakthroughs}
          onCustomBreakthroughChange={setCustomBreakthroughs}
          onClose={() => setShowScenarioBuilder(false)}
        />
      )}

      {/* HUD Header */}
      <HUDHeader
        year={currentYear}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onReset={handleReset}
        overlay={overlay}
        onOverlayChange={setOverlay}
        simulationSpeed={simulationSpeed}
        onSpeedChange={setSimulationSpeed}
        population={currentSimData.population}
        hdi={currentSimData.humanDevelopmentIndex}
        hasImportedData={!!importedBaseline}
        onImportClick={() => setShowImporter(true)}
      />

      {/* Status badges row */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Imported data badge */}
        {importedLabel && (
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
            style={{ background: "hsl(140, 80%, 50%, 0.08)", border: "1px solid hsl(140, 80%, 50%, 0.3)" }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-green-neon animate-pulse" style={{ background: "hsl(140,80%,50%)" }} />
            <span className="hud-text text-[0.6rem]" style={{ color: "hsl(140, 80%, 60%)" }}>
              REAL-WORLD DATA LOADED: {importedLabel}
            </span>
            <button
              onClick={() => { setImportedBaseline(null); setImportedLabel(null); }}
              className="hud-text text-[0.6rem] ml-1 hover:text-destructive transition-colors"
              style={{ color: "hsl(185, 30%, 45%)" }}
            >
              ✕
            </button>
          </div>
        )}

        {/* What-If scenario button + badge */}
        <button
          onClick={() => setShowScenarioBuilder(true)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-200 group"
          style={{
            background: scenarioCount > 0 ? "hsl(270, 70%, 50%, 0.12)" : "hsl(220, 20%, 10%)",
            border: `1px solid ${scenarioCount > 0 ? "hsl(270, 70%, 65%, 0.45)" : "hsl(185, 40%, 18%)"}`,
          }}
        >
          <GitBranch
            size={11}
            style={{ color: scenarioCount > 0 ? "hsl(270, 70%, 70%)" : "hsl(185, 40%, 50%)" }}
          />
          <span
            className="hud-text text-[0.65rem]"
            style={{ color: scenarioCount > 0 ? "hsl(270, 70%, 75%)" : "hsl(185, 40%, 55%)" }}
          >
            {scenarioCount > 0 ? `WHAT-IF: ${scenarioCount} SCENARIO${scenarioCount > 1 ? "S" : ""} ACTIVE` : "WHAT-IF SCENARIOS"}
          </span>
          {scenarioCount > 0 && (
            <div className="flex gap-1">
              {activeScenarios.map((s) => (
                <div key={s.definition.id} className="w-1.5 h-1.5 rounded-full" style={{ background: s.definition.color }} />
              ))}
              {customBreakthroughs.length > 0 && (
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: "hsl(38, 95%, 60%)" }} />
              )}
            </div>
          )}
        </button>
      </div>

      {/* Main grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[280px_1fr_280px] gap-2 sm:gap-3 min-h-0">
        {/* Left column */}
        <div className="flex flex-col gap-2 sm:gap-3">
          {/* Mobile tabs */}
          <div className="lg:hidden">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="w-full bg-secondary border border-border" style={{ fontFamily: "monospace" }}>
                <TabsTrigger value="vitals" className="flex-1 text-xs uppercase tracking-wider">Vitals</TabsTrigger>
                <TabsTrigger value="allocate" className="flex-1 text-xs uppercase tracking-wider">Allocate</TabsTrigger>
                <TabsTrigger value="trends" className="flex-1 text-xs uppercase tracking-wider">Trends</TabsTrigger>
                <TabsTrigger value="principles" className="flex-1 text-xs uppercase tracking-wider">Fuller</TabsTrigger>
              </TabsList>
              <TabsContent value="vitals" className="panel-border rounded-lg p-3 mt-2">
                <VitalSignsPanel vitals={currentVitals} baseline={effectiveBaseline} year={currentYear} />
              </TabsContent>
              <TabsContent value="allocate" className="panel-border rounded-lg p-3 mt-2">
                <ResourceAllocator allocation={allocation} onChange={handleAllocationChange} locked={isPlaying} />
              </TabsContent>
              <TabsContent value="trends" className="panel-border rounded-lg p-3 mt-2" style={{ minHeight: 400 }}>
                {trendsSection}
              </TabsContent>
              <TabsContent value="principles" className="panel-border rounded-lg p-3 mt-2">
                <FullerPrinciplesPanel principles={FULLER_PRINCIPLES} currentData={currentSimData} />
              </TabsContent>
            </Tabs>
          </div>

          {/* Desktop: Vital Signs */}
          <div className="hidden lg:flex panel-border rounded-lg p-3 flex-col" style={{ minHeight: 380 }}>
            <VitalSignsPanel vitals={currentVitals} baseline={effectiveBaseline} year={currentYear} />
          </div>

          {/* Desktop: Fuller Principles */}
          <div className="hidden lg:flex panel-border rounded-lg p-3 flex-col flex-1">
            <FullerPrinciplesPanel principles={FULLER_PRINCIPLES} currentData={currentSimData} />
          </div>
        </div>

        {/* Center column */}
        <div className="hidden lg:flex flex-col gap-2 sm:gap-3">
          {/* World Map */}
          <div className="panel-border rounded-lg overflow-hidden flex-1" style={{ minHeight: 320 }}>
            <div className="p-2 border-b border-border flex items-center justify-between">
              <span className="hud-text text-cyan text-xs">DYMAXION PROJECTION — EARTH SYSTEMS MAP</span>
              <span className="hud-text text-muted-foreground text-[0.6rem]">OVERLAY: {overlay.toUpperCase()}</span>
            </div>
            <div className="h-[calc(100%-36px)]">
              <WorldMap overlay={overlay} simulationProgress={simulationProgress} vitalsImprovement={overallImprovement} />
            </div>
          </div>

          {/* Trends */}
          <div className="panel-border rounded-lg p-3" style={{ minHeight: 380 }}>
            {trendsSection}
          </div>
        </div>

        {/* Right column — Resource Allocator */}
        <div className="hidden lg:flex panel-border rounded-lg p-3 flex-col">
          <ResourceAllocator allocation={allocation} onChange={handleAllocationChange} locked={isPlaying} />
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center">
        <p className="hud-text text-muted-foreground text-[0.55rem]">
          WORLD GAME — INSPIRED BY R. BUCKMINSTER FULLER (1895–1983) — "MAKING THE WORLD WORK FOR 100% OF HUMANITY"
        </p>
      </footer>
    </div>
  );
}
