import { useState, useEffect, useRef, useCallback } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import HUDHeader from "@/components/HUDHeader";
import WorldMap from "@/components/WorldMap";
import VitalSignsPanel from "@/components/VitalSignsPanel";
import ResourceAllocator from "@/components/ResourceAllocator";
import TrendsEngine from "@/components/TrendsEngine";
import FullerPrinciplesPanel from "@/components/FullerPrinciplesPanel";
import CSVImporter from "@/components/CSVImporter";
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

type OverlayType = "none" | "population" | "energy" | "water" | "food";

const START_YEAR = 2026;
const END_YEAR = 2050;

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

  // Effective baseline: imported or default
  const effectiveBaseline: VitalSigns = importedBaseline
    ? { ...BASE_VITALS_2026, ...importedBaseline }
    : BASE_VITALS_2026;

  // Compute full timeline based on current allocation + baseline
  const fullTimeline = runSimulation(allocation, START_YEAR, END_YEAR, importedBaseline || undefined);

  // Current snapshot
  const currentSimData: SimulationYear =
    fullTimeline.find((y) => y.year === currentYear) || BASE_SIMULATION_2026;

  const currentVitals = currentSimData.vitals;
  const simulationProgress = (currentYear - START_YEAR) / (END_YEAR - START_YEAR);

  // Vitals improvement score for map overlay
  const overallImprovement = Object.values(currentVitals).reduce((s, v) => s + v, 0) / 6
    - Object.values(effectiveBaseline).reduce((s, v) => s + v, 0) / 6;

  const handleAllocationChange = useCallback((key: keyof ResourceAllocation, value: number) => {
    setAllocation((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleTogglePlay = useCallback(() => {
    if (currentYear >= END_YEAR) {
      setCurrentYear(START_YEAR);
    }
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

  // Advance year on interval
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = window.setInterval(() => {
        setCurrentYear((prev) => {
          if (prev >= END_YEAR) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, simulationSpeed);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, simulationSpeed]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col p-2 sm:p-3 gap-2 sm:gap-3">
      {/* Scan line overlay */}
      <div className="scan-line fixed inset-0 pointer-events-none z-40" />

      {/* CSV Importer Modal */}
      {showImporter && (
        <CSVImporter
          onImport={handleImport}
          onClose={() => setShowImporter(false)}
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

      {/* Imported data badge */}
      {importedLabel && (
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg self-start"
          style={{
            background: "hsl(140, 80%, 50%, 0.08)",
            border: "1px solid hsl(140, 80%, 50%, 0.3)",
          }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-green-neon animate-pulse" />
          <span className="hud-text text-[0.6rem]" style={{ color: "hsl(140, 80%, 60%)" }}>
            REAL-WORLD DATA LOADED: {importedLabel}
          </span>
          <button
            onClick={() => { setImportedBaseline(null); setImportedLabel(null); }}
            className="hud-text text-[0.6rem] ml-2 hover:text-destructive transition-colors"
            style={{ color: "hsl(185, 30%, 45%)" }}
          >
            ✕
          </button>
        </div>
      )}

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
                <VitalSignsPanel
                  vitals={currentVitals}
                  baseline={effectiveBaseline}
                  year={currentYear}
                />
              </TabsContent>
              <TabsContent value="allocate" className="panel-border rounded-lg p-3 mt-2">
                <ResourceAllocator
                  allocation={allocation}
                  onChange={handleAllocationChange}
                  locked={isPlaying}
                />
              </TabsContent>
              <TabsContent value="trends" className="panel-border rounded-lg p-3 mt-2" style={{ minHeight: 400 }}>
                <TrendsEngine
                  timeline={fullTimeline}
                  currentYear={currentYear}
                />
              </TabsContent>
              <TabsContent value="principles" className="panel-border rounded-lg p-3 mt-2">
                <FullerPrinciplesPanel
                  principles={FULLER_PRINCIPLES}
                  currentData={currentSimData}
                />
              </TabsContent>
            </Tabs>
          </div>

          {/* Desktop: Vital Signs */}
          <div className="hidden lg:flex panel-border rounded-lg p-3 flex-col" style={{ minHeight: 380 }}>
            <VitalSignsPanel
              vitals={currentVitals}
              baseline={effectiveBaseline}
              year={currentYear}
            />
          </div>

          {/* Desktop: Fuller Principles */}
          <div className="hidden lg:flex panel-border rounded-lg p-3 flex-col flex-1">
            <FullerPrinciplesPanel
              principles={FULLER_PRINCIPLES}
              currentData={currentSimData}
            />
          </div>
        </div>

        {/* Center column */}
        <div className="hidden lg:flex flex-col gap-2 sm:gap-3">
          {/* World Map */}
          <div className="panel-border rounded-lg overflow-hidden flex-1" style={{ minHeight: 320 }}>
            <div className="p-2 border-b border-border flex items-center justify-between">
              <span className="hud-text text-cyan text-xs">DYMAXION PROJECTION — EARTH SYSTEMS MAP</span>
              <span className="hud-text text-muted-foreground text-[0.6rem]">
                OVERLAY: {overlay.toUpperCase()}
              </span>
            </div>
            <div className="h-[calc(100%-36px)]">
              <WorldMap
                overlay={overlay}
                simulationProgress={simulationProgress}
                vitalsImprovement={overallImprovement}
              />
            </div>
          </div>

          {/* Trends */}
          <div className="panel-border rounded-lg p-3" style={{ minHeight: 380 }}>
            <TrendsEngine
              timeline={fullTimeline}
              currentYear={currentYear}
            />
          </div>
        </div>

        {/* Right column — Resource Allocator */}
        <div className="hidden lg:flex panel-border rounded-lg p-3 flex-col">
          <ResourceAllocator
            allocation={allocation}
            onChange={handleAllocationChange}
            locked={isPlaying}
          />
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
