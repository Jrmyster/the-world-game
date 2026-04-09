import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GitBranch, Waves, FlaskConical, Microscope, PanelRight, MapPin, Globe } from "lucide-react";
import HUDHeader from "@/components/HUDHeader";
import MekongDeepDive from "@/components/MekongDeepDive";
import WorldMap, { type OverlayType, type RipplePoint } from "@/components/WorldMap";
import VitalSignsPanel from "@/components/VitalSignsPanel";
import ResourceAllocator from "@/components/ResourceAllocator";
import TrendsEngine from "@/components/TrendsEngine";
import FullerPrinciplesPanel from "@/components/FullerPrinciplesPanel";
import CSVImporter from "@/components/CSVImporter";
import ScenarioBuilder from "@/components/ScenarioBuilder";
import ClimateDataPanel from "@/components/ClimateDataPanel";
import LocationSearch from "@/components/LocationSearch";
import EnergyEconomicsPanel from "@/components/EnergyEconomicsPanel";
import SynergyPanel from "@/components/SynergyPanel";
import ResearchLab from "@/components/ResearchLab";
import AdvisorSidebar from "@/components/AdvisorSidebar";
import DebateModal from "@/components/DebateModal";
import GameOverModal, { type GameResult, WIN_THRESHOLD } from "@/components/GameOverModal";
import SingularityModal from "@/components/SingularityModal";
import {
  computePoliticalCohesion,
  checkSingularityTrigger,
  computeSingularityBoosts,
  SINGULARITY_YEAR,
  type SingularityState,
} from "@/data/singularity";
import { useClimateData } from "@/hooks/useClimateData";
import { useEnergyPrices } from "@/hooks/useEnergyPrices";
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
import {
  computeSynergyState,
  type ActiveInvestment,
} from "@/data/synergyEngine";
import {
  computeRevolutionBoosts,
  REVOLUTION_CATALOG,
  type DiscoveredRevolution,
} from "@/data/revolutions";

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
  const [leftPanelTab, setLeftPanelTab] = useState("principles");
  const [centerBottomTab, setCenterBottomTab] = useState<"trends" | "economics" | "synergy" | "lab">("trends");
  const [deepDiveMode, setDeepDiveMode] = useState(false);
  const [localFocus, setLocalFocus] = useState(false);
  const [gameResult, setGameResult] = useState<GameResult>(null);
  const [singularityState, setSingularityState] = useState<SingularityState>("none");
  const [showSingularityModal, setShowSingularityModal] = useState(false);
  const [activeInvestments, setActiveInvestments] = useState<ActiveInvestment[]>([]);
  const [discoveredRevolutions, setDiscoveredRevolutions] = useState<DiscoveredRevolution[]>([]);
  const [activeRipples, setActiveRipples] = useState<RipplePoint[]>([]);
  const [pendingDiscovery, setPendingDiscovery] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const intervalRef = useRef<number | undefined>(undefined);

  // Live climate data (NASA POWER + OpenWeatherMap)
  const climate = useClimateData();

  // Live energy price data (EIA + IRENA/Ember LCOE)
  const energyPrices = useEnergyPrices();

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

  // Synergy engine — compute boosts from active investments
  const synergyState = useMemo(
    () => computeSynergyState(activeInvestments, currentYear),
    [activeInvestments, currentYear],
  );

  // Revolution boosts from discovered Design Science Revolutions
  const revolutionBoosts = useMemo(
    () => computeRevolutionBoosts(discoveredRevolutions),
    [discoveredRevolutions],
  );

  // Apply synergy boosts + revolution boosts on top of base simulation vitals
  const boostedVitals = useMemo((): VitalSigns => {
    const b = synergyState.vitalBoosts;
    const r = revolutionBoosts;
    return {
      energy:       Math.min(100, currentVitals.energy       + (b.energy       ?? 0) + (r.energy       ?? 0)),
      food:         Math.min(100, currentVitals.food         + (b.food         ?? 0) + (r.food         ?? 0)),
      water:        Math.min(100, currentVitals.water        + (b.water        ?? 0) + (r.water        ?? 0)),
      education:    Math.min(100, currentVitals.education    + (b.education    ?? 0) + (r.education    ?? 0)),
      health:       Math.min(100, currentVitals.health       + (b.health       ?? 0) + (r.health       ?? 0)),
      biodiversity: Math.min(100, currentVitals.biodiversity + (b.biodiversity ?? 0) + (r.biodiversity ?? 0)),
    };
  }, [currentVitals, synergyState.vitalBoosts, revolutionBoosts]);

  // ── Political Cohesion ────────────────────────────────────────────────────
  const politicalCohesion = useMemo(
    () => computePoliticalCohesion(boostedVitals, allocation, discoveredRevolutions, activeInvestments),
    [boostedVitals, allocation, discoveredRevolutions, activeInvestments],
  );

  // ── Singularity boosts on top of everything else ──────────────────────────
  const singularityBoostedVitals = useMemo((): VitalSigns => {
    if (singularityState !== "great_transition") return boostedVitals;
    const yearsActive = Math.max(0, currentYear - SINGULARITY_YEAR);
    const boosts = computeSingularityBoosts("great_transition", yearsActive);
    return {
      energy:       Math.min(100, boostedVitals.energy       + (boosts.energy       ?? 0)),
      food:         Math.min(100, boostedVitals.food         + (boosts.food         ?? 0)),
      water:        Math.min(100, boostedVitals.water        + (boosts.water        ?? 0)),
      education:    Math.min(100, boostedVitals.education    + (boosts.education    ?? 0)),
      health:       Math.min(100, boostedVitals.health       + (boosts.health       ?? 0)),
      biodiversity: Math.min(100, boostedVitals.biodiversity + (boosts.biodiversity ?? 0)),
    };
  }, [boostedVitals, singularityState, currentYear]);

  const overallImprovement =
    Object.values(singularityBoostedVitals).reduce((s, v) => s + v, 0) / 6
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
    setActiveInvestments([]);
    setDiscoveredRevolutions([]);
    setActiveRipples([]);
    setGameResult(null);
    setSingularityState("none");
    setShowSingularityModal(false);
  }, []);

  // Stage 1: open debate modal instead of immediately discovering
  const handleDiscover = useCallback((revolutionId: string) => {
    // Already discovered — no debate needed
    if (discoveredRevolutions.find((d) => d.id === revolutionId)) return;
    setPendingDiscovery(revolutionId);
  }, [discoveredRevolutions]);

  // Stage 2: confirmed through debate modal — commit the discovery
  const confirmDiscovery = useCallback(() => {
    if (!pendingDiscovery) return;
    const revolutionId = pendingDiscovery;
    setPendingDiscovery(null);
    const rev = REVOLUTION_CATALOG.find((r) => r.id === revolutionId);
    if (!rev) return;
    setDiscoveredRevolutions((prev) => {
      if (prev.find((d) => d.id === revolutionId)) return prev;
      return [...prev, { id: revolutionId, discoveredYear: currentYear }];
    });
    // Trigger ripple on the map from the revolution's origin
    const ripple: RipplePoint = {
      id: revolutionId,
      lat: rev.originLat,
      lon: rev.originLon,
      color: rev.color,
      triggeredAt: Date.now(),
    };
    setActiveRipples((prev) => [...prev, ripple]);
    window.setTimeout(() => {
      setActiveRipples((prev) => prev.filter((r) => r.id !== revolutionId));
    }, 6000);
  }, [pendingDiscovery, currentYear]);

  const cancelDiscovery = useCallback(() => setPendingDiscovery(null), []);

  const handleInvest = useCallback((definitionId: string) => {
    setActiveInvestments((prev) => {
      if (prev.find((i) => i.definitionId === definitionId)) return prev;
      return [...prev, { definitionId, investedYear: currentYear }];
    });
  }, [currentYear]);

  const handleImport = useCallback((vitals: Partial<VitalSigns>, label: string) => {
    setImportedBaseline(vitals);
    setImportedLabel(label);
    setCurrentYear(START_YEAR);
    setIsPlaying(false);
    setShowImporter(false);
  }, []);

  // Map click → fetch location climate data; also switch to climate tab
  const handleMapClick = useCallback((lat: number, lon: number) => {
    if (overlay === "temperature" || overlay === "airquality") {
      climate.fetchLocation(lat, lon);
      setLeftPanelTab("climate");
      setActiveTab("climate");
    }
  }, [overlay, climate]);

  // Overlay change: when switching to climate overlays, open climate panel
  const handleOverlayChange = useCallback((o: OverlayType) => {
    setOverlay(o);
    if (o === "temperature" || o === "airquality") {
      setLeftPanelTab("climate");
    }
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

  // ── Singularity trigger ───────────────────────────────────────────────────
  const checkSingularity = useCallback((year: number, cohesion: number) => {
    if (year < SINGULARITY_YEAR) return;
    setSingularityState((prev) => {
      if (prev !== "none") return prev; // already triggered — don't re-trigger
      const result = checkSingularityTrigger(year, cohesion);
      if (result && result !== "none") {
        setShowSingularityModal(true);
        return result;
      }
      return prev;
    });
  }, []);

  // ── Win/loss condition check ──────────────────────────────────────────────
  const checkWinCondition = useCallback((year: number, vitals: typeof boostedVitals) => {
    if (year < END_YEAR) return;
    // All 6 vitals must reach WIN_THRESHOLD to declare victory
    const allPassed = Object.values(vitals).every((v) => v >= WIN_THRESHOLD);
    setIsPlaying(false);
    setGameResult(allPassed ? "victory" : "defeat");
  }, []);

  useEffect(() => {
    if (isPlaying && gameResult === null) {
      intervalRef.current = window.setInterval(() => {
        setCurrentYear((prev) => {
          const next = prev >= END_YEAR ? prev : prev + 1;
          // Defer checks so vitals memos have updated
          window.setTimeout(() => {
            setCurrentYear((latest) => {
              if (latest >= SINGULARITY_YEAR) checkSingularity(latest, politicalCohesion);
              if (latest >= END_YEAR) checkWinCondition(latest, singularityBoostedVitals);
              return latest;
            });
          }, 80);
          return next;
        });
      }, simulationSpeed);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, simulationSpeed, gameResult]);

  // Also check when player manually scrubs to 2045 or 2050
  useEffect(() => {
    if (currentYear >= SINGULARITY_YEAR) {
      const timer = window.setTimeout(() => checkSingularity(currentYear, politicalCohesion), 200);
      return () => clearTimeout(timer);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentYear]);

  useEffect(() => {
    if (currentYear >= END_YEAR && gameResult === null) {
      const timer = window.setTimeout(() => checkWinCondition(currentYear, singularityBoostedVitals), 200);
      return () => clearTimeout(timer);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentYear]);

  const scenarioCount = activeScenarios.length + (customBreakthroughs.length > 0 ? 1 : 0);

  const trendsSection = (
    <TrendsEngine
      timeline={fullTimeline}
      currentYear={currentYear}
      scenarioOverlays={scenarioOverlays}
      customScenarioTimeline={customScenarioTimeline}
    />
  );

  // NASA data badge indicator
  const nasaDataLoaded = Object.keys(climate.regionalClimate).length > 0;

  const isSolarpunk = singularityState === "great_transition";

  return (
    <div className={`bg-background text-foreground overflow-x-hidden${isSolarpunk ? " solarpunk-mode" : ""}`}>
      {/* Scan line overlay */}
      <div className="scan-line fixed inset-0 pointer-events-none z-40" />

      {/* 2045 Singularity Modal */}
      {showSingularityModal && (
        <SingularityModal
          state={singularityState}
          cohesion={politicalCohesion}
          onDismiss={() => setShowSingularityModal(false)}
        />
      )}

      {/* Game Over Modal */}
      <GameOverModal
        result={gameResult}
        vitals={singularityBoostedVitals}
        discoveredRevolutions={discoveredRevolutions}
        finalYear={currentYear}
        onReset={handleReset}
      />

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

      {/* ── Dashboard row: fixed viewport height, internal scroll only ── */}
      <div className="h-screen overflow-hidden flex">

      {/* Main content column */}
      <div className="flex-1 min-w-0 flex flex-col p-2 sm:p-3 gap-2 sm:gap-3 overflow-hidden">

      {/* HUD Header */}
      <HUDHeader
        year={currentYear}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onReset={handleReset}
        overlay={overlay}
        onOverlayChange={handleOverlayChange}
        simulationSpeed={simulationSpeed}
        onSpeedChange={setSimulationSpeed}
        population={currentSimData.population}
        hdi={currentSimData.humanDevelopmentIndex}
        hasImportedData={!!importedBaseline}
        onImportClick={() => setShowImporter(true)}
        vitals={singularityBoostedVitals}
        gameOver={gameResult !== null}
      />

      {/* Status badges row */}
      <div className="flex flex-wrap items-center gap-2">
        {/* NASA POWER live data badge */}
        {nasaDataLoaded && (
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
            style={{ background: "hsl(185, 90%, 50%, 0.06)", border: "1px solid hsl(185, 90%, 50%, 0.25)" }}
          >
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "hsl(185, 90%, 50%)" }} />
            <span className="hud-text text-[0.6rem]" style={{ color: "hsl(185, 70%, 60%)" }}>
              NASA POWER LIVE · {Object.keys(climate.regionalClimate).length}/9 REGIONS
              {climate.regionalClimate[Object.keys(climate.regionalClimate)[0]]?.source === "nasa-power" ? " · API" : " · FALLBACK"}
            </span>
          </div>
        )}

        {/* Imported data badge */}
        {importedLabel && (
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
            style={{ background: "hsl(140, 80%, 50%, 0.08)", border: "1px solid hsl(140, 80%, 50%, 0.3)" }}
          >
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "hsl(140,80%,50%)" }} />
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

        {/* Mekong Deep-Dive button */}
        <button
          onClick={() => setDeepDiveMode((d) => !d)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-300"
          style={{
            background: deepDiveMode ? "hsl(210, 85%, 50%, 0.15)" : "hsl(220, 20%, 10%)",
            border: `1px solid ${deepDiveMode ? "hsl(210, 85%, 55%, 0.5)" : "hsl(185, 40%, 18%)"}`,
          }}
        >
          <Waves size={11} style={{ color: deepDiveMode ? "hsl(210, 85%, 65%)" : "hsl(185, 40%, 50%)" }} />
          <span className="hud-text text-[0.65rem]" style={{ color: deepDiveMode ? "hsl(210, 85%, 70%)" : "hsl(185, 40%, 55%)" }}>
            {deepDiveMode ? "MEKONG — EXIT DEEP-DIVE" : "MEKONG DEEP-DIVE"}
          </span>
          {deepDiveMode && <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "hsl(210, 85%, 55%)" }} />}
        </button>

        {/* Research Lab quick-access */}
        <button
          onClick={() => setCenterBottomTab("lab")}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-200"
          style={{
            background: discoveredRevolutions.length > 0 ? "hsl(140, 60%, 40%, 0.12)" : "hsl(220, 20%, 10%)",
            border: `1px solid ${discoveredRevolutions.length > 0 ? "hsl(140, 60%, 40%, 0.5)" : "hsl(185, 40%, 18%)"}`,
          }}
        >
          <Microscope size={11} style={{ color: discoveredRevolutions.length > 0 ? "hsl(140, 70%, 60%)" : "hsl(185, 40%, 50%)" }} />
          <span className="hud-text text-[0.65rem]" style={{ color: discoveredRevolutions.length > 0 ? "hsl(140, 70%, 65%)" : "hsl(185, 40%, 55%)" }}>
            {discoveredRevolutions.length > 0
              ? `RESEARCH LAB · ${discoveredRevolutions.length} DISCOVERED`
              : "RESEARCH LAB"}
          </span>
          {discoveredRevolutions.length === 0 && (() => {
            const readyNow = REVOLUTION_CATALOG.filter((r) =>
              !discoveredRevolutions.find((d) => d.id === r.id) &&
              r.unlockCriteria.every((c) => {
                if (c.type === "vital_gte" && c.vital && c.threshold !== undefined) return singularityBoostedVitals[c.vital] >= c.threshold;
                if (c.type === "investment_active" && c.investmentId) return activeInvestments.some((i) => i.definitionId === c.investmentId);
                return false;
              })
            ).length;
            return readyNow > 0 ? (
              <span className="hud-text text-[0.48rem] px-1 rounded animate-pulse"
                style={{ background: "hsl(140, 70%, 10%)", color: "hsl(140, 80%, 60%)", border: "1px solid hsl(140, 60%, 22%)" }}>
                {readyNow} READY
              </span>
            ) : null;
          })()}
        </button>

        {/* Synergy Engine quick-access */}
        <button
          onClick={() => { setCenterBottomTab("synergy"); }}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-200"
          style={{
            background: activeInvestments.length > 0 ? "hsl(270, 60%, 50%, 0.12)" : "hsl(220, 20%, 10%)",
            border: `1px solid ${activeInvestments.length > 0 ? "hsl(270, 60%, 65%, 0.45)" : "hsl(185, 40%, 18%)"}`,
          }}
        >
          <FlaskConical size={11} style={{ color: activeInvestments.length > 0 ? "hsl(270, 70%, 70%)" : "hsl(185, 40%, 50%)" }} />
          <span className="hud-text text-[0.65rem]" style={{ color: activeInvestments.length > 0 ? "hsl(270, 70%, 75%)" : "hsl(185, 40%, 55%)" }}>
            {activeInvestments.length > 0 ? `SYNERGY: ${activeInvestments.length} ACTIVE` : "SYNERGY ENGINE"}
          </span>
          {synergyState.cascadeTriggered && (
            <span className="hud-text text-[0.48rem] px-1 rounded animate-pulse"
              style={{ background: "hsl(185, 90%, 50%, 0.15)", color: "hsl(185, 90%, 60%)", border: "1px solid hsl(185, 90%, 50%, 0.4)" }}>
              CASCADE
            </span>
          )}
        </button>

        {/* What-If scenario button */}
        <button
          onClick={() => setShowScenarioBuilder(true)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-200"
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
            {scenarioCount > 0 ? `WHAT-IF: ${scenarioCount} ACTIVE` : "WHAT-IF SCENARIOS"}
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

        {/* Mobile sidebar toggle — only visible on small screens */}
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden flex items-center gap-2 px-3 py-1.5 rounded-lg ml-auto transition-all"
          style={{
            background: "hsl(185, 60%, 8%)",
            border: "1px solid hsl(185, 60%, 28%)",
          }}
        >
          <PanelRight size={11} style={{ color: "hsl(185, 90%, 60%)" }} />
          <span className="hud-text text-[0.65rem]" style={{ color: "hsl(185, 70%, 60%)" }}>ADVISORS</span>
        </button>
      </div>

      {/* Main content — global or deep-dive */}
      <AnimatePresence mode="wait">
      {deepDiveMode ? (
        <div className="flex-1 flex flex-col min-h-0" key="deepdive">
          <MekongDeepDive currentYear={currentYear} onBack={() => { setDeepDiveMode(false); setLocalFocus(false); }} />
        </div>
      ) : (
      <motion.div
        key="global"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.01 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="flex-1 grid grid-cols-1 lg:grid-cols-[280px_1fr_280px] gap-2 sm:gap-3 min-h-0"
      >

        {/* ── Left column ─────────────────────────────────────────────────── */}
        <div className="flex flex-col gap-2 sm:gap-3 lg:min-h-0 lg:overflow-y-auto" style={{ scrollbarWidth: "none" }}>
          {/* Mobile tabs */}
          <div className="lg:hidden">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="w-full bg-secondary border border-border" style={{ fontFamily: "monospace" }}>
                <TabsTrigger value="vitals"     className="flex-1 text-xs uppercase tracking-wider">Vitals</TabsTrigger>
                <TabsTrigger value="allocate"   className="flex-1 text-xs uppercase tracking-wider">Alloc</TabsTrigger>
                <TabsTrigger value="trends"     className="flex-1 text-xs uppercase tracking-wider">Trends</TabsTrigger>
                <TabsTrigger value="economics"  className="flex-1 text-xs uppercase tracking-wider">Econ</TabsTrigger>
                <TabsTrigger value="synergy"    className="flex-1 text-xs uppercase tracking-wider">Synergy</TabsTrigger>
                <TabsTrigger value="lab"        className="flex-1 text-xs uppercase tracking-wider">Lab</TabsTrigger>
                <TabsTrigger value="climate"    className="flex-1 text-xs uppercase tracking-wider">Climate</TabsTrigger>
                <TabsTrigger value="principles" className="flex-1 text-xs uppercase tracking-wider">Fuller</TabsTrigger>
              </TabsList>
              <TabsContent value="vitals" className="panel-border rounded-lg p-3 mt-2">
                <VitalSignsPanel vitals={singularityBoostedVitals} baseline={effectiveBaseline} year={currentYear} />
              </TabsContent>
              <TabsContent value="allocate" className="panel-border rounded-lg p-3 mt-2">
                <ResourceAllocator allocation={allocation} onChange={handleAllocationChange} locked={isPlaying || gameResult !== null} />
              </TabsContent>
              <TabsContent value="trends" className="panel-border rounded-lg p-3 mt-2" style={{ minHeight: 320 }}>
                {trendsSection}
              </TabsContent>
              <TabsContent value="economics" className="panel-border rounded-lg p-3 mt-2" style={{ minHeight: 320 }}>
                <EnergyEconomicsPanel energyState={energyPrices} />
              </TabsContent>
              <TabsContent value="synergy" className="panel-border rounded-lg p-3 mt-2" style={{ minHeight: 320 }}>
                <SynergyPanel
                  activeInvestments={activeInvestments}
                  currentYear={currentYear}
                  synergyState={synergyState}
                  onInvest={handleInvest}
                />
              </TabsContent>
              <TabsContent value="lab" className="panel-border rounded-lg p-3 mt-2" style={{ minHeight: 320 }}>
                <ResearchLab
                  vitals={singularityBoostedVitals}
                  activeInvestments={activeInvestments}
                  currentYear={currentYear}
                  discoveredRevolutions={discoveredRevolutions}
                  onDiscover={handleDiscover}
                />
              </TabsContent>
              <TabsContent value="climate" className="panel-border rounded-lg p-3 mt-2 space-y-4">
                <LocationSearch climate={climate} />
                <div style={{ borderTop: "1px solid hsl(185, 40%, 12%)", paddingTop: 12 }}>
                  <ClimateDataPanel climate={climate} />
                </div>
              </TabsContent>
              <TabsContent value="principles" className="panel-border rounded-lg p-3 mt-2">
                <FullerPrinciplesPanel principles={FULLER_PRINCIPLES} currentData={currentSimData} />
              </TabsContent>
            </Tabs>
          </div>

          {/* Desktop: Vital Signs */}
          <div className="hidden lg:flex panel-border rounded-lg p-3 flex-col" style={{ minHeight: 330 }}>
            <VitalSignsPanel vitals={singularityBoostedVitals} baseline={effectiveBaseline} year={currentYear} />
          </div>

          {/* Desktop: Tabbed bottom panel (Principles / Climate / Search) */}
          <div className="hidden lg:flex panel-border rounded-lg p-3 flex-col flex-1 min-h-0">
            <div className="flex gap-0.5 mb-3 shrink-0" style={{ borderBottom: "1px solid hsl(185, 40%, 12%)", paddingBottom: 8 }}>
              {[
                { id: "principles", label: "FULLER" },
                { id: "climate",    label: "CLIMATE" },
                { id: "search",     label: "LOCATION" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setLeftPanelTab(tab.id)}
                  className="hud-text text-[0.58rem] px-2.5 py-1 rounded transition-all"
                  style={{
                    background: leftPanelTab === tab.id ? "hsl(185, 90%, 50%, 0.12)" : "transparent",
                    border: leftPanelTab === tab.id ? "1px solid hsl(185, 90%, 50%, 0.35)" : "1px solid transparent",
                    color: leftPanelTab === tab.id ? "hsl(185, 90%, 65%)" : "hsl(185, 20%, 45%)",
                    letterSpacing: "0.08em",
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto min-h-0" style={{ scrollbarWidth: "none" }}>
              {leftPanelTab === "principles" && (
                <FullerPrinciplesPanel principles={FULLER_PRINCIPLES} currentData={currentSimData} />
              )}
              {leftPanelTab === "climate" && (
                <ClimateDataPanel climate={climate} />
              )}
              {leftPanelTab === "search" && (
                <div className="space-y-4">
                  <LocationSearch climate={climate} />
                  {climate.selectedLocation && (
                    <div style={{ borderTop: "1px solid hsl(185, 40%, 12%)", paddingTop: 12 }}>
                      <ClimateDataPanel climate={climate} />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Center column ────────────────────────────────────────────────── */}
        <div className="hidden lg:flex flex-col gap-2 sm:gap-3 min-h-0">
          {/* World Map */}
          <div className="panel-border rounded-lg overflow-hidden flex-[5] min-h-0" style={{ minHeight: 300 }}>
            <div className="p-2 border-b border-border flex items-center justify-between gap-2 flex-wrap">
              <span className="hud-text text-cyan text-xs">DYMAXION PROJECTION — EARTH SYSTEMS MAP</span>
              <div className="flex items-center gap-2 flex-wrap">
                {(overlay === "temperature" || overlay === "airquality") && (
                  <span
                    className="hud-text text-[0.55rem] px-1.5 py-0.5 rounded animate-pulse"
                    style={{ background: "hsl(185, 90%, 50%, 0.1)", border: "1px solid hsl(185, 90%, 50%, 0.3)", color: "hsl(185, 90%, 65%)" }}
                  >
                    LIVE NASA DATA
                  </span>
                )}
                {/* Local Focus toggle */}
                <button
                  onClick={() => setLocalFocus((f) => !f)}
                  className="hud-text text-[0.58rem] px-2 py-1 rounded flex items-center gap-1.5 transition-all duration-300"
                  style={{
                    background: localFocus ? "hsl(210, 85%, 50%, 0.18)" : "hsl(220, 20%, 10%)",
                    border: `1px solid ${localFocus ? "hsl(210, 85%, 55%, 0.55)" : "hsl(185, 40%, 18%)"}`,
                    color: localFocus ? "hsl(210, 90%, 72%)" : "hsl(185, 40%, 55%)",
                  }}
                >
                  {localFocus
                    ? <><Globe size={10} /><span>BACK TO GLOBAL</span></>
                    : <><MapPin size={10} /><span>LOCAL FOCUS — KAMPONG CHHNANG</span></>}
                  {localFocus && <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "hsl(210, 85%, 60%)" }} />}
                </button>
                <span className="hud-text text-muted-foreground text-[0.6rem]">OVERLAY: {overlay.toUpperCase()}</span>
              </div>
            </div>
            <div className="h-[calc(100%-44px)]">
              <WorldMap
                overlay={overlay}
                simulationProgress={simulationProgress}
                vitalsImprovement={overallImprovement}
                onMapClick={handleMapClick}
                regionalClimate={climate.regionalClimate}
                regionalAir={climate.regionalAir}
                ripples={activeRipples}
                localFocus={localFocus}
                onLocalFocusChange={setLocalFocus}
              />
            </div>
          </div>

          {/* Trends / Economics / Synergy — tabbed panel */}
          <div className="panel-border rounded-lg flex flex-col flex-[2] min-h-0" style={{ minHeight: 180 }}>
            {/* Tab row */}
            <div className="flex items-center gap-0.5 px-3 pt-2 pb-1 border-b border-border shrink-0">
              {([
                { id: "trends",    label: "VITAL TRENDS",      accent: "hsl(38, 95%, 55%)" },
                { id: "economics", label: "ENERGY ECONOMICS",  accent: "hsl(38, 95%, 55%)" },
                { id: "synergy",   label: "SYNERGY ENGINE",    accent: "hsl(270, 70%, 65%)" },
                { id: "lab",       label: "RESEARCH LAB",      accent: "hsl(140, 75%, 50%)" },
              ] as const).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setCenterBottomTab(tab.id)}
                  className="hud-text text-[0.6rem] px-2.5 py-1.5 rounded transition-all flex items-center gap-1.5"
                  style={{
                    background: centerBottomTab === tab.id ? `${tab.accent}1a` : "transparent",
                    border: centerBottomTab === tab.id ? `1px solid ${tab.accent}55` : "1px solid transparent",
                    color: centerBottomTab === tab.id ? tab.accent : "hsl(185, 20%, 40%)",
                    letterSpacing: "0.08em",
                  }}
                >
                  {tab.id === "economics" && energyPrices.carbonTaxEnabled && (
                    <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: "hsl(140, 80%, 50%)" }} />
                  )}
                  {tab.id === "synergy" && activeInvestments.length > 0 && (
                    <span className="inline-block w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "hsl(270, 70%, 65%)" }} />
                  )}
                  {tab.label}
                  {tab.id === "synergy" && synergyState.cascadeTriggered && (
                    <span className="hud-text text-[0.46rem] px-1 rounded" style={{ background: "hsl(185, 90%, 50%, 0.15)", color: "hsl(185, 90%, 60%)", border: "1px solid hsl(185, 90%, 50%, 0.4)" }}>
                      CASCADE
                    </span>
                  )}
                  {tab.id === "lab" && discoveredRevolutions.length > 0 && (
                    <span className="hud-text text-[0.46rem] px-1 rounded" style={{ background: "hsl(140, 70%, 10%)", color: "hsl(140, 80%, 60%)", border: "1px solid hsl(140, 60%, 22%)" }}>
                      {discoveredRevolutions.length}
                    </span>
                  )}
                </button>
              ))}
            </div>
            {/* Content */}
            <div className="flex-1 p-3 min-h-0 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
              {centerBottomTab === "trends" && trendsSection}
              {centerBottomTab === "economics" && <EnergyEconomicsPanel energyState={energyPrices} />}
              {centerBottomTab === "synergy" && (
                <SynergyPanel
                  activeInvestments={activeInvestments}
                  currentYear={currentYear}
                  synergyState={synergyState}
                  onInvest={handleInvest}
                />
              )}
              {centerBottomTab === "lab" && (
                <ResearchLab
                  vitals={singularityBoostedVitals}
                  activeInvestments={activeInvestments}
                  currentYear={currentYear}
                  discoveredRevolutions={discoveredRevolutions}
                  onDiscover={handleDiscover}
                />
              )}
            </div>
          </div>
        </div>

        {/* ── Right column — Resource Allocator ───────────────────────────── */}
        <div className="hidden lg:flex panel-border rounded-lg p-3 flex-col min-h-0 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
          <ResourceAllocator allocation={allocation} onChange={handleAllocationChange} locked={isPlaying || gameResult !== null} />
        </div>
      </motion.div>
      )}
      </AnimatePresence>

      {/* Debate Modal — intercepts DISCOVER NOW to present both voices */}
      {pendingDiscovery && (
        <DebateModal
          revolutionId={pendingDiscovery}
          onConfirm={confirmDiscovery}
          onCancel={cancelDiscovery}
        />
      )}

      </div>{/* end main content column */}

      {/* Advisor Sidebar — persistent on desktop, drawer on mobile */}
      <AdvisorSidebar
        vitals={singularityBoostedVitals}
        discoveredRevolutions={discoveredRevolutions}
        activeInvestments={activeInvestments}
        allocation={allocation}
        mobileOpen={sidebarOpen}
        onMobileClose={() => setSidebarOpen(false)}
        localFocus={localFocus}
        cohesion={politicalCohesion}
        singularityState={singularityState}
      />

      </div>{/* end dashboard row */}

      {/* Footer — below the dashboard, scroll down to reach */}
      <footer className="text-center py-16 px-4">
        <p className="hud-text text-muted-foreground text-[0.55rem]">
          WORLD GAME — INSPIRED BY R. BUCKMINSTER FULLER (1895–1983) — "MAKING THE WORLD WORK FOR 100% OF HUMANITY"
        </p>
      </footer>

      {/* Bottom buffer */}
      <div className="h-64" />

    </div>
  );
}
