import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { ui } from "@/translations";
import { LanguageContext } from "@/context/LanguageContext";
import buckyPortrait from "@/assets/buckminster-fuller.webp";
import MenuOverlay from "@/components/MenuOverlay";
import { AnimatePresence, motion } from "framer-motion";
import { GitBranch, Waves, FlaskConical, Microscope, MapPin, Globe, Users } from "lucide-react";
import HUDHeader from "@/components/HUDHeader";
import MekongDeepDive from "@/components/MekongDeepDive";
import WorldMap, { type OverlayType, type RipplePoint } from "@/components/WorldMap";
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
import VitalGaugesRow from "@/components/VitalGaugesRow";
import { TickerBar } from "@/components/TickerBar";
import DebateModal from "@/components/DebateModal";
import GameOverModal, { type GameResult, WIN_THRESHOLD } from "@/components/GameOverModal";
import AchievementModal from "@/components/AchievementModal";
import { MILESTONES, type Milestone } from "@/data/milestones";
import SingularityModal from "@/components/SingularityModal";
import ClassroomHostPanel from "@/components/ClassroomHostPanel";
import ClassroomStudentView from "@/components/ClassroomStudentView";
import ClassroomJoinModal from "@/components/ClassroomJoinModal";
import { createSession } from "@/services/classroomApi";
import type { ClassroomAllocation } from "@/services/classroomApi";
import {
  computePoliticalCohesion,
  checkSingularityTrigger,
  computeSingularityBoosts,
  SINGULARITY_YEAR,
  type SingularityState,
} from "@/data/singularity";
import { useClimateData } from "@/hooks/useClimateData";
import { useEnergyPrices } from "@/hooks/useEnergyPrices";
import DymaxionTransition from "@/components/DymaxionTransition";
import { useSolarPhase, type ThemeMode } from "@/hooks/useSolarPhase";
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
import { DONATION_CONFIG } from "@/data/donationConfig";
import {
  computeSynergyState,
  type ActiveInvestment,
} from "@/data/synergyEngine";
import {
  computeRevolutionBoosts,
  REVOLUTION_CATALOG,
  type DiscoveredRevolution,
} from "@/data/revolutions";
import {
  computeSandboxBoosts,
  DEFAULT_SANDBOX_ALLOCATION,
  SANDBOX_UNLOCK_THRESHOLD,
  type SandboxAllocation,
} from "@/data/sandboxMode";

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
  const [isKhmer, setIsKhmer] = useState<'en'|'km'|'fr'|'de'|'zh'|'es'|'hi'>(() => {
    try {
      const saved = localStorage.getItem('wg_lang') as 'en'|'km'|'fr'|'de'|'zh'|'es'|'hi';
      return (['en','km','fr','de','zh','es','hi'] as const).includes(saved) ? saved : 'en';
    } catch { return 'en'; }
  });
  const [workshopMode, setWorkshopMode] = useState(() => {
    try { return localStorage.getItem('wg_workshop') === 'true'; } catch { return false; }
  });
  const [isSandboxMode, setIsSandboxMode] = useState(() => {
    try { return localStorage.getItem('wg_sandbox') === 'true'; } catch { return false; }
  });
  const [sandboxAvailable, setSandboxAvailable] = useState(false);
  const [sandboxAllocation, setSandboxAllocation] = useState<SandboxAllocation>({ ...DEFAULT_SANDBOX_ALLOCATION });
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('wg_theme') as ThemeMode;
      return (['dark', 'light', 'auto'] as const).includes(saved) ? saved : 'dark';
    } catch { return 'dark'; }
  });
  const [transitionActive, setTransitionActive] = useState(false);
  const prevSandboxRef = useRef(false);
  const [localFocus, setLocalFocus] = useState(false);
  const [usaFocus, setUsaFocus] = useState(false);
  const [gameResult, setGameResult] = useState<GameResult>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [singularityState, setSingularityState] = useState<SingularityState>("none");
  const [showSingularityModal, setShowSingularityModal] = useState(false);
  const [activeInvestments, setActiveInvestments] = useState<ActiveInvestment[]>([]);
  const [stateInvestments, setStateInvestments] = useState<{ vital: string; amount: number }[]>([]);
  const [donationHovered, setDonationHovered] = useState(false);
  const [discoveredRevolutions, setDiscoveredRevolutions] = useState<DiscoveredRevolution[]>([]);
  const [activeRipples, setActiveRipples] = useState<RipplePoint[]>([]);
  const [pendingDiscovery, setPendingDiscovery] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const intervalRef = useRef<number | undefined>(undefined);

  // Classroom Mode state
  const [classroomMode, setClassroomMode] = useState<'none' | 'host' | 'student'>('none');
  const [classroomSessionId, setClassroomSessionId] = useState<string>('');
  const [classroomHostToken, setClassroomHostToken] = useState<string>('');
  const [classroomStudentId] = useState<string>(() => {
    if (typeof window === 'undefined') return crypto.randomUUID();
    const stored = sessionStorage.getItem('wg_student_id');
    if (stored) return stored;
    const id = crypto.randomUUID();
    sessionStorage.setItem('wg_student_id', id);
    return id;
  });
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [joinModalInitialCode, setJoinModalInitialCode] = useState('');

  // Achievement milestone state
  const [achievedMilestones, setAchievedMilestones] = useState<Set<string>>(new Set());
  const [activeMilestone, setActiveMilestone] = useState<Milestone | null>(null);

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

  // Apply synergy boosts + revolution boosts + US state DSR boosts on top of base simulation vitals
  const boostedVitals = useMemo((): VitalSigns => {
    const b = synergyState.vitalBoosts;
    const r = revolutionBoosts;
    // Aggregate US state investment boosts
    const s = { energy: 0, food: 0, water: 0, education: 0, health: 0, biodiversity: 0 };
    stateInvestments.forEach((inv) => {
      if (inv.vital in s) (s as Record<string, number>)[inv.vital] += inv.amount;
    });
    return {
      energy:       Math.min(100, currentVitals.energy       + (b.energy       ?? 0) + (r.energy       ?? 0) + s.energy),
      food:         Math.min(100, currentVitals.food         + (b.food         ?? 0) + (r.food         ?? 0) + s.food),
      water:        Math.min(100, currentVitals.water        + (b.water        ?? 0) + (r.water        ?? 0) + s.water),
      education:    Math.min(100, currentVitals.education    + (b.education    ?? 0) + (r.education    ?? 0) + s.education),
      health:       Math.min(100, currentVitals.health       + (b.health       ?? 0) + (r.health       ?? 0) + s.health),
      biodiversity: Math.min(100, currentVitals.biodiversity + (b.biodiversity ?? 0) + (r.biodiversity ?? 0) + s.biodiversity),
    };
  }, [currentVitals, synergyState.vitalBoosts, revolutionBoosts, stateInvestments]);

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

  // ── Sandbox boosts on top of everything ────────────────────────────────────
  const finalVitals = useMemo((): VitalSigns => {
    if (!isSandboxMode) return singularityBoostedVitals;
    const sb = computeSandboxBoosts(sandboxAllocation);
    return {
      energy:       Math.min(100, singularityBoostedVitals.energy       + (sb.energy       ?? 0)),
      food:         Math.min(100, singularityBoostedVitals.food         + (sb.food         ?? 0)),
      water:        Math.min(100, singularityBoostedVitals.water        + (sb.water        ?? 0)),
      education:    Math.min(100, singularityBoostedVitals.education    + (sb.education    ?? 0)),
      health:       Math.min(100, singularityBoostedVitals.health       + (sb.health       ?? 0)),
      biodiversity: Math.min(100, singularityBoostedVitals.biodiversity + (sb.biodiversity ?? 0)),
    };
  }, [isSandboxMode, singularityBoostedVitals, sandboxAllocation]);

  // ── Sandbox auto-unlock when vitals avg ≥ 95% ──────────────────────────────
  useEffect(() => {
    const avg = Object.values(singularityBoostedVitals).reduce((s, v) => s + v, 0) / 6;
    if (avg >= SANDBOX_UNLOCK_THRESHOLD) {
      setSandboxAvailable(true);
    }
  }, [singularityBoostedVitals]);

  // ── Persist sandbox mode toggle ─────────────────────────────────────────────
  useEffect(() => {
    try { localStorage.setItem('wg_sandbox', String(isSandboxMode)); } catch {}
  }, [isSandboxMode]);

  // ── Dymaxion transition trigger (fires only on false → true edge) ───────────
  useEffect(() => {
    if (isSandboxMode && !prevSandboxRef.current) {
      setTransitionActive(true);
    }
    prevSandboxRef.current = isSandboxMode;
  }, [isSandboxMode]);

  // ── Circadian theme engine ──────────────────────────────────────────────────
  const solarState = useSolarPhase(themeMode);

  // Persist theme mode selection
  useEffect(() => {
    try { localStorage.setItem('wg_theme', themeMode); } catch {}
  }, [themeMode]);

  const overallImprovement =
    Object.values(finalVitals).reduce((s, v) => s + v, 0) / 6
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
    setStateInvestments([]);
    setDiscoveredRevolutions([]);
    setActiveRipples([]);
    setGameResult(null);
    setSingularityState("none");
    setShowSingularityModal(false);
    try { localStorage.removeItem('wg_save'); } catch {}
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

  // Classroom: check URL ?session= param on mount → auto-open join modal
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const sessionCode = params.get('session');
      if (sessionCode) {
        setJoinModalInitialCode(sessionCode.toUpperCase());
        setShowJoinModal(true);
      }
    } catch {}
  }, []);

  // Classroom: host creates session
  const handleHostClassroom = useCallback(async () => {
    try {
      const result = await createSession();
      setClassroomSessionId(result.sessionId);
      setClassroomHostToken(result.hostToken);
      setClassroomMode('host');
    } catch (err) {
      console.error('Failed to create classroom session', err);
    }
  }, []);

  // Classroom: student joins a session
  const handleJoinClassroom = useCallback((sessionId: string) => {
    setClassroomSessionId(sessionId);
    setClassroomMode('student');
    setShowJoinModal(false);
  }, []);

  // Classroom: result applied (allocation from collective vote)
  const handleClassroomResult = useCallback((result: ClassroomAllocation) => {
    setAllocation({
      renewableEnergy: Math.round(result.renewableEnergy),
      foodDistribution: Math.round(result.foodDistribution),
      waterInfrastructure: Math.round(result.waterInfrastructure),
      education: Math.round(result.education),
      healthcare: Math.round(result.healthcare),
      militaryDisarmament: Math.round(result.militaryDisarmament),
      researchAndDev: Math.round(result.researchAndDev),
    });
    setClassroomMode('none');
    setClassroomSessionId('');
    setClassroomHostToken('');
  }, []);

  const handleInvest = useCallback((definitionId: string) => {
    setActiveInvestments((prev) => {
      if (prev.find((i) => i.definitionId === definitionId)) return prev;
      return [...prev, { definitionId, investedYear: currentYear }];
    });
  }, [currentYear]);

  const scrollToSection = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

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
    if (workshopMode) return; // Workshop mode — no game-over, teachers can demo freely
    if (isSandboxMode) return; // Sandbox mode — infinite canvas, no game-over
    // All 6 vitals must reach WIN_THRESHOLD to declare victory
    const allPassed = Object.values(vitals).every((v) => v >= WIN_THRESHOLD);
    setIsPlaying(false);
    setGameResult(allPassed ? "victory" : "defeat");
  }, [workshopMode]);

  // ── Milestone detection ────────────────────────────────────────────────────
  useEffect(() => {
    if (currentYear <= 2026) return;
    if (gameResult !== null) return;
    const avg = Object.values(finalVitals).reduce((s, v) => s + v, 0) / Object.keys(finalVitals).length;
    for (const milestone of MILESTONES) {
      if (!achievedMilestones.has(milestone.id) && milestone.condition(finalVitals, avg)) {
        setAchievedMilestones((prev) => new Set([...prev, milestone.id]));
        setActiveMilestone(milestone);
        setIsPlaying(false);
        break;
      }
    }
  }, [finalVitals, currentYear, gameResult]);

  // Sync language to <html data-lang="…"> so CSS legibility rules fire
  useEffect(() => {
    document.documentElement.setAttribute("data-lang", isKhmer);
    return () => document.documentElement.removeAttribute("data-lang");
  }, [isKhmer]);

  // ── Persistence ───────────────────────────────────────────────────────────
  // Persist language choice
  useEffect(() => {
    try { localStorage.setItem('wg_lang', isKhmer); } catch {}
  }, [isKhmer]);

  // Persist workshop mode
  useEffect(() => {
    try { localStorage.setItem('wg_workshop', String(workshopMode)); } catch {}
  }, [workshopMode]);

  // Load saved game state once on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem('wg_save');
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data.allocation) setAllocation(data.allocation);
      if (data.discoveredRevolutions?.length) setDiscoveredRevolutions(data.discoveredRevolutions);
      if (data.activeInvestments?.length) setActiveInvestments(data.activeInvestments);
      if (data.currentYear && data.currentYear > START_YEAR && data.currentYear < END_YEAR) {
        setCurrentYear(data.currentYear);
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-save game state on every meaningful change
  useEffect(() => {
    try {
      localStorage.setItem('wg_save', JSON.stringify({
        allocation,
        discoveredRevolutions,
        activeInvestments,
        currentYear,
      }));
    } catch {}
  }, [allocation, discoveredRevolutions, activeInvestments, currentYear]);

  useEffect(() => {
    if (isPlaying && gameResult === null) {
      intervalRef.current = window.setInterval(() => {
        setCurrentYear((prev) => {
          const next = prev >= END_YEAR ? prev : prev + 1;
          // Defer checks so vitals memos have updated
          window.setTimeout(() => {
            setCurrentYear((latest) => {
              if (latest >= SINGULARITY_YEAR) checkSingularity(latest, politicalCohesion);
              if (latest >= END_YEAR) checkWinCondition(latest, finalVitals);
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
      const timer = window.setTimeout(() => checkWinCondition(currentYear, finalVitals), 200);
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
      language={isKhmer}
    />
  );

  // NASA data badge indicator
  const nasaDataLoaded = Object.keys(climate.regionalClimate).length > 0;

  const isSolarpunk = singularityState === "great_transition";

  // ── Mission-Control Section Header ────────────────────────────────────────
  function SectionHeader({ num, code, en, km, fr: frText, de: deText, zh: zhText, es: esText, hi: hiText, subtitle }: { num: string; code: string; en: string; km: string; fr?: string; de?: string; zh?: string; es?: string; hi?: string; subtitle?: string }) {
    const isNonLatin = isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi';
    const primary   = isKhmer === 'km' ? km
                    : isKhmer === 'fr' ? (frText ?? en)
                    : isKhmer === 'de' ? (deText ?? en)
                    : isKhmer === 'zh' ? (zhText ?? en)
                    : isKhmer === 'es' ? (esText ?? en)
                    : isKhmer === 'hi' ? (hiText ?? en)
                    : en;
    const secondary = subtitle ?? en;
    return (
      <div className="mb-10">
        {/* Top rule — full-bleed (ignores parent px-8 padding) */}
        <div
          className="w-full h-px mb-6"
          style={{ background: "linear-gradient(to right, hsl(185,90%,50%,0.35) 0%, hsl(185,90%,50%,0.08) 60%, transparent 100%)" }}
        />
        {/* Content — padded */}
        <div className="px-4 sm:px-8">
          {/* Section code badge */}
          <div className="flex items-center gap-3 mb-2">
            <span
              className="font-mono text-[0.55rem] tracking-[0.22em] px-2 py-0.5 rounded"
              style={{ color: "hsl(185,50%,38%)", background: "hsl(185,90%,50%,0.06)", border: "1px solid hsl(185,90%,50%,0.15)" }}
            >
              SECTION {num}
            </span>
            <span
              className="font-mono text-[0.62rem] tracking-[0.18em] font-bold"
              style={{ color: "hsl(185,70%,45%)" }}
            >
              [{code}]
            </span>
          </div>
          {/* Primary title */}
          <div
            className="font-mono font-black leading-none"
            style={{
              fontSize: isNonLatin
                ? "clamp(1rem, 4.5vw, 1.4rem)"
                : isKhmer === 'de'
                ? "clamp(0.85rem, 3.5vw, 1.1rem)"
                : "clamp(1rem, 4vw, 1.75rem)",
              color: isNonLatin ? "hsl(185,40%,42%)" : "hsl(185,90%,60%)",
              letterSpacing: isNonLatin ? "0.05em" : isKhmer === 'de' ? "0.06em" : "0.12em",
              textShadow: isNonLatin ? "none" : "0 0 40px hsl(185,90%,50%,0.25)",
              wordBreak: "break-word",
            }}
          >
            {primary}
          </div>
          {/* Secondary title — always English, hidden only in EN mode */}
          {isKhmer !== 'en' && (
            <div
              className="font-mono tracking-wide mt-1"
              style={{
                fontSize: "clamp(0.7rem, 2.5vw, 0.9rem)",
                color: "hsl(38,85%,55%)",
                letterSpacing: "0.1em",
              }}
            >
              {secondary}
            </div>
          )}
        </div>
        {/* Bottom rule */}
        <div
          className="w-full h-px mt-6"
          style={{ background: "linear-gradient(to right, hsl(185,90%,50%,0.12) 0%, transparent 80%)" }}
        />
      </div>
    );
  }

  return (
    <LanguageContext.Provider value={isKhmer}>
    <div className={`bg-background text-foreground overflow-x-hidden${isSolarpunk ? " solarpunk-mode" : ""}${isKhmer === 'hi' ? " lang-hi" : ""}`}>
      {/* ── Ko-fi Announcement Bar ── */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 55,
          background: "linear-gradient(90deg, hsl(38,85%,48%) 0%, hsl(43,90%,55%) 50%, hsl(38,85%,48%) 100%)",
          borderBottom: "1px solid hsl(38,70%,38%)",
          boxShadow: "0 2px 12px hsl(38,85%,45%,0.35)",
          padding: "7px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          flexWrap: "wrap",
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: "monospace",
            fontWeight: 700,
            fontSize: "clamp(0.65rem, 2.4vw, 0.8rem)",
            color: "hsl(220,30%,10%)",
            letterSpacing: "0.04em",
            lineHeight: 1.4,
          }}
        >
          {isKhmer === 'km'
            ? "គាំទ្រគម្រោងហ្គេមពិភពលោកតាមរយៈ Ko-fi!"
            : "Support the World Game project on Ko-fi!"}
          {isKhmer === 'km' && (
            <span style={{ marginLeft: 6, color: "hsl(220,25%,20%)", fontWeight: 400, fontSize: "0.65rem" }}>
              (Support the World Game on Ko-fi!)
            </span>
          )}
        </span>
        <a
          href="https://ko-fi.com/jrmyster"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "5px",
            background: "hsl(220,30%,8%)",
            color: "hsl(38,90%,65%)",
            border: "1.5px solid hsl(38,70%,38%)",
            borderRadius: "5px",
            padding: "3px 11px",
            fontFamily: "monospace",
            fontWeight: 800,
            fontSize: "clamp(0.62rem, 2.2vw, 0.75rem)",
            letterSpacing: "0.06em",
            textDecoration: "none",
            whiteSpace: "nowrap",
            boxShadow: "0 1px 6px hsl(38,85%,40%,0.3)",
            transition: "background 0.18s, color 0.18s",
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLAnchorElement).style.background = "hsl(220,30%,15%)";
            (e.currentTarget as HTMLAnchorElement).style.color = "hsl(38,100%,72%)";
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLAnchorElement).style.background = "hsl(220,30%,8%)";
            (e.currentTarget as HTMLAnchorElement).style.color = "hsl(38,90%,65%)";
          }}
        >
          <span style={{ fontSize: "1em" }}>☕</span>
          SUPPORT
        </a>
      </div>

      {/* ── Donation Milestone Bar ── */}
      {(() => {
        const pct = Math.min(100, Math.round((DONATION_CONFIG.current / DONATION_CONFIG.goal) * 100));
        const label = isKhmer === 'km' ? DONATION_CONFIG.goalLabel.km : DONATION_CONFIG.goalLabel.en;
        const nextGoalPrefix = isKhmer === 'km' ? "គោលដៅបន្ទាប់៖" : "Next Goal:";
        return (
          <div
            style={{
              position: "sticky",
              top: 36,
              zIndex: 54,
              background: "hsl(220, 22%, 7%)",
              borderBottom: "1px solid hsl(145, 50%, 20%)",
              padding: "5px 16px 7px",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            {/* Label row */}
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", gap: "4px 10px" }}>
              <span style={{ fontFamily: "monospace", fontSize: "clamp(0.58rem, 1.9vw, 0.7rem)", color: "hsl(145, 60%, 45%)", letterSpacing: "0.07em", fontWeight: 700 }}>
                {nextGoalPrefix}{" "}
                <span style={{ color: "hsl(145, 70%, 60%)" }}>{label}</span>
              </span>
              <span style={{ fontFamily: "monospace", fontSize: "clamp(0.58rem, 1.9vw, 0.7rem)", color: "hsl(145, 40%, 55%)", letterSpacing: "0.05em" }}>
                ${DONATION_CONFIG.current.toLocaleString()} / ${DONATION_CONFIG.goal.toLocaleString()}
                <span style={{ marginLeft: 6, color: "hsl(145, 60%, 40%)" }}>({pct}%)</span>
              </span>
            </div>

            {/* Progress track */}
            <div
              role="progressbar"
              aria-valuenow={DONATION_CONFIG.current}
              aria-valuemin={0}
              aria-valuemax={DONATION_CONFIG.goal}
              onMouseEnter={() => setDonationHovered(true)}
              onMouseLeave={() => setDonationHovered(false)}
              style={{
                position: "relative",
                height: 8,
                borderRadius: 99,
                background: "hsl(220, 20%, 14%)",
                border: "1px solid hsl(145, 40%, 18%)",
                cursor: "default",
                overflow: "visible",
              }}
            >
              {/* Fill */}
              <div
                style={{
                  height: "100%",
                  width: `${pct}%`,
                  borderRadius: 99,
                  background: "linear-gradient(90deg, hsl(145,65%,32%) 0%, hsl(145,75%,45%) 100%)",
                  boxShadow: "0 0 10px hsl(145,70%,38%,0.55)",
                  transition: "width 0.6s cubic-bezier(0.4,0,0.2,1)",
                  position: "relative",
                }}
              >
                {/* Shimmer pulse */}
                <div
                  style={{
                    position: "absolute", inset: 0, borderRadius: 99,
                    background: "linear-gradient(90deg, transparent 0%, hsl(145,80%,65%,0.25) 50%, transparent 100%)",
                    animation: "shimmer 2.2s ease-in-out infinite",
                  }}
                />
              </div>

              {/* Hover tooltip */}
              {donationHovered && (
                <div
                  style={{
                    position: "absolute",
                    bottom: "calc(100% + 8px)",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "hsl(220, 25%, 10%)",
                    border: "1px solid hsl(145, 50%, 25%)",
                    borderRadius: 6,
                    padding: "8px 12px",
                    fontFamily: "monospace",
                    fontSize: "0.68rem",
                    color: "hsl(145, 55%, 65%)",
                    lineHeight: 1.55,
                    maxWidth: 310,
                    width: "max-content",
                    zIndex: 60,
                    boxShadow: "0 4px 20px hsl(0,0%,0%,0.6)",
                    pointerEvents: "none",
                    textAlign: "center",
                  }}
                >
                  <div style={{ color: "hsl(38,85%,55%)", fontWeight: 800, marginBottom: 4, letterSpacing: "0.06em", fontSize: "0.65rem" }}>
                    HOW FUNDS ARE USED
                  </div>
                  {DONATION_CONFIG.tooltipText}
                  {/* Arrow */}
                  <div style={{
                    position: "absolute", bottom: -6, left: "50%", transform: "translateX(-50%)",
                    width: 10, height: 6,
                    background: "hsl(220, 25%, 10%)",
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    borderLeft: "1px solid hsl(145, 50%, 25%)",
                    borderRight: "1px solid hsl(145, 50%, 25%)",
                  }} />
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {/* Scan line overlay */}
      <div className="scan-line fixed inset-0 pointer-events-none z-40" />

      {/* ── Dymaxion Grid Transition Animation ── */}
      <DymaxionTransition
        active={transitionActive}
        onComplete={() => setTransitionActive(false)}
      />

      {/* ── Post-Scarcity subtle triangular background texture ── */}
      {isSandboxMode && !transitionActive && (
        <div
          aria-hidden
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
            opacity: 0.032,
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='92'%3E%3Cpolygon points='40,4 76,62 4,62' fill='none' stroke='%23FFB800' stroke-width='1'/%3E%3Cpolygon points='40,88 4,30 76,30' fill='none' stroke='%23A855F7' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "80px 92px",
          }}
        />
      )}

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
        vitals={finalVitals}
        discoveredRevolutions={discoveredRevolutions}
        finalYear={currentYear}
        onReset={handleReset}
      />

      {/* Achievement / Certificate Modal */}
      <AchievementModal
        milestone={activeMilestone}
        vitals={finalVitals}
        currentYear={currentYear}
        lang={isKhmer}
        onClose={() => setActiveMilestone(null)}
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

      {/* ── Sticky HUD Header ── */}
      <div className="sticky top-0 z-30" style={{ backdropFilter: "blur(12px)", background: "hsl(220,22%,5%,0.96)", borderBottom: "1px solid hsl(220,15%,11%)" }}>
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
        vitals={finalVitals}
        gameOver={gameResult !== null}
        onMenuOpen={() => setMenuOpen(true)}
      />
      </div>{/* end sticky header */}

      {/* ── Status badges & mode buttons ── */}
      <div className="px-4 sm:px-8 py-3 flex flex-wrap items-center gap-2" style={{ borderBottom: "1px solid hsl(220,20%,9%)" }}>
        {/* NASA POWER live data badge */}
        {nasaDataLoaded && (
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
            style={{ background: "hsl(185, 90%, 50%, 0.06)", border: "1px solid hsl(185, 90%, 50%, 0.25)" }}
          >
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "hsl(185, 90%, 50%)" }} />
            <span className="hud-text text-[0.6rem]" style={{ color: "hsl(185, 70%, 60%)" }}>
              {ui("nasa_live_badge", isKhmer)} · {Object.keys(climate.regionalClimate).length}/9 {ui("regions_of", isKhmer)}
              {climate.regionalClimate[Object.keys(climate.regionalClimate)[0]]?.source === "nasa-power" ? ` ${ui("api_suffix", isKhmer)}` : ` ${ui("fallback_suffix", isKhmer)}`}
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
              {ui("data_loaded_badge", isKhmer)}: {importedLabel}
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
            {deepDiveMode ? ui("mekong_exit", isKhmer) : ui("mekong_deepdive", isKhmer)}
          </span>
          {deepDiveMode && <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "hsl(210, 85%, 55%)" }} />}
        </button>

        {/* Research Lab quick-access */}
        <button
          onClick={() => { setCenterBottomTab("lab"); scrollToSection("section-research-lab"); }}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-200"
          style={{
            background: discoveredRevolutions.length > 0 ? "hsl(140, 60%, 40%, 0.12)" : "hsl(220, 20%, 10%)",
            border: `1px solid ${discoveredRevolutions.length > 0 ? "hsl(140, 60%, 40%, 0.5)" : "hsl(185, 40%, 18%)"}`,
          }}
        >
          <Microscope size={11} style={{ color: discoveredRevolutions.length > 0 ? "hsl(140, 70%, 60%)" : "hsl(185, 40%, 50%)" }} />
          <span className="hud-text text-[0.65rem]" style={{ color: discoveredRevolutions.length > 0 ? "hsl(140, 70%, 65%)" : "hsl(185, 40%, 55%)" }}>
            {discoveredRevolutions.length > 0
              ? `${ui("research_lab_badge", isKhmer)} · ${discoveredRevolutions.length} ${ui("discovered_count", isKhmer)}`
              : ui("research_lab_badge", isKhmer)}
          </span>
          {discoveredRevolutions.length === 0 && (() => {
            const readyNow = REVOLUTION_CATALOG.filter((r) =>
              !discoveredRevolutions.find((d) => d.id === r.id) &&
              r.unlockCriteria.every((c) => {
                if (c.type === "vital_gte" && c.vital && c.threshold !== undefined) return finalVitals[c.vital] >= c.threshold;
                if (c.type === "investment_active" && c.investmentId) return activeInvestments.some((i) => i.definitionId === c.investmentId);
                return false;
              })
            ).length;
            return readyNow > 0 ? (
              <span className="hud-text text-[0.48rem] px-1 rounded animate-pulse"
                style={{ background: "hsl(140, 70%, 10%)", color: "hsl(140, 80%, 60%)", border: "1px solid hsl(140, 60%, 22%)" }}>
                {readyNow} {ui("ready_badge", isKhmer)}
              </span>
            ) : null;
          })()}
        </button>

        {/* Synergy Engine quick-access */}
        <button
          onClick={() => { setCenterBottomTab("synergy"); scrollToSection("section-synergy-engine"); }}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-200"
          style={{
            background: activeInvestments.length > 0 ? "hsl(270, 60%, 50%, 0.12)" : "hsl(220, 20%, 10%)",
            border: `1px solid ${activeInvestments.length > 0 ? "hsl(270, 60%, 65%, 0.45)" : "hsl(185, 40%, 18%)"}`,
          }}
        >
          <FlaskConical size={11} style={{ color: activeInvestments.length > 0 ? "hsl(270, 70%, 70%)" : "hsl(185, 40%, 50%)" }} />
          <span className="hud-text text-[0.65rem]" style={{ color: activeInvestments.length > 0 ? "hsl(270, 70%, 75%)" : "hsl(185, 40%, 55%)" }}>
            {activeInvestments.length > 0 ? `${ui("synergy_active", isKhmer)}: ${activeInvestments.length} ${ui("active_suffix", isKhmer)}` : ui("synergy_badge", isKhmer)}
          </span>
          {synergyState.cascadeTriggered && (
            <span className="hud-text text-[0.48rem] px-1 rounded animate-pulse"
              style={{ background: "hsl(185, 90%, 50%, 0.15)", color: "hsl(185, 90%, 60%)", border: "1px solid hsl(185, 90%, 50%, 0.4)" }}>
              {ui("cascade_badge", isKhmer)}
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
            {scenarioCount > 0 ? `${ui("what_if_active", isKhmer)}: ${scenarioCount} ${ui("active_suffix", isKhmer)}` : ui("what_if_badge", isKhmer)}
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

        {/* Join Classroom Session button */}
        <button
          onClick={() => { setJoinModalInitialCode(''); setShowJoinModal(true); }}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-200"
          style={{
            background: classroomMode === 'student' ? "hsl(38, 70%, 50%, 0.14)" : "hsl(220, 20%, 10%)",
            border: `1px solid ${classroomMode === 'student' ? "hsl(38, 70%, 45%, 0.55)" : "hsl(185, 40%, 18%)"}`,
          }}
        >
          <Users size={11} style={{ color: classroomMode === 'student' ? "hsl(38, 90%, 65%)" : "hsl(185, 40%, 50%)" }} />
          <span className="hud-text text-[0.65rem]" style={{ color: classroomMode === 'student' ? "hsl(38, 90%, 70%)" : "hsl(185, 40%, 55%)" }}>
            {classroomMode === 'student' ? ui("session_code", isKhmer) : (ui("join_session", isKhmer) || "JOIN SESSION")}
          </span>
        </button>

        {/* Language globe dropdown */}
        <div className="ml-auto relative pl-3" style={{ borderLeft: "1px solid hsl(220,15%,14%)" }}>
          {/* Globe trigger button */}
          <button
            onClick={() => setLangMenuOpen(v => !v)}
            title="Change language"
            className="flex items-center gap-1.5 px-2 py-1 rounded transition-all"
            style={{
              background: langMenuOpen ? "hsl(185,60%,10%)" : "transparent",
              border: `1px solid ${langMenuOpen ? "hsl(185,60%,28%)" : "hsl(220,15%,16%)"}`,
              color: langMenuOpen ? "hsl(185,90%,65%)" : "hsl(220,10%,40%)",
            }}
          >
            <Globe size={11} strokeWidth={1.5} />
            <span className="font-mono text-[0.52rem] tracking-widest">
              {isKhmer.toUpperCase()}
            </span>
          </button>

          {/* Transparent backdrop to close on outside-click */}
          {langMenuOpen && (
            <div
              className="fixed inset-0 z-40"
              onClick={() => setLangMenuOpen(false)}
            />
          )}

          {/* Dropdown panel */}
          {langMenuOpen && (
            <div
              className="absolute right-0 z-50 mt-1 py-1 rounded"
              style={{
                background: "hsl(220,18%,8%)",
                border: "1px solid hsl(185,60%,18%)",
                boxShadow: "0 8px 32px hsl(185,60%,4%,0.8)",
                minWidth: "5.5rem",
              }}
            >
              {([
                { value: 'en' as const, label: "EN", full: "English" },
                { value: 'km' as const, label: "ខ្មែរ", full: "ភាសាខ្មែរ" },
                { value: 'fr' as const, label: "FR", full: "Français" },
                { value: 'de' as const, label: "DE", full: "Deutsch" },
                { value: 'zh' as const, label: "中文", full: "简体中文" },
                { value: 'es' as const, label: "ES", full: "Español" },
                { value: 'hi' as const, label: "HI", full: "हिन्दी" },
              ]).map(({ value, label, full }) => (
                <button
                  key={value}
                  onClick={() => { setIsKhmer(value); setLangMenuOpen(false); }}
                  className="w-full flex items-center gap-2 px-3 py-1.5 transition-colors text-left"
                  style={{
                    background: isKhmer === value ? "hsl(185,60%,10%)" : "transparent",
                    color: isKhmer === value ? "hsl(185,90%,65%)" : "hsl(220,10%,52%)",
                  }}
                >
                  <span className="font-mono text-[0.5rem] tracking-widest w-6 shrink-0"
                    style={{ color: isKhmer === value ? "hsl(185,90%,55%)" : "hsl(185,30%,35%)" }}
                  >{label}</span>
                  <span className="font-mono text-[0.46rem] truncate">{full}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* SECTION 1 — Spaceship Earth Vital Signs                         */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      <section className="pt-20 pb-4">
        <SectionHeader
          num="01"
          code="METRIC-V"
          en="PLANETARY VITAL SIGNS"
          km="សញ្ញាសំខាន់ៗរបស់ភព"
          fr="SIGNES VITAUX PLANÉTAIRES"
          de="PLANETARE VITALZEICHEN"
          zh="行星生命体征"
          es="SIGNOS VITALES PLANETARIOS"
          hi="ग्रहीय महत्वपूर्ण संकेत"
        />
        <div className="px-4 sm:px-8">
          <VitalGaugesRow vitals={finalVitals} baseline={effectiveBaseline} year={currentYear} language={isKhmer} />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* SECTION 2 — Dymaxion World Map Centerpiece                      */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      <section id="section-map" className="pb-16 pt-20">
        <SectionHeader
          num="02"
          code="MAP-D"
          en="DYMAXION PROJECTION"
          km="ការព្យាករណ៍ផែនទី"
          fr="PROJECTION DYMAXION"
          de="DYMAXION-PROJEKTION"
          zh="戴马克松投影"
          es="PROYECCIÓN DYMAXION"
          hi="डायमेक्सियन प्रक्षेपण"
          subtitle="DYMAXION PROJECTION — EARTH SYSTEMS MAP"
        />
        <div className="px-4 sm:px-8">
        <AnimatePresence mode="wait">
          {deepDiveMode ? (
            <motion.div
              key="deepdive"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl overflow-hidden"
              style={{ border: "1px solid hsl(185,40%,16%)", boxShadow: "0 8px 48px hsl(185 90% 45% / 0.08)" }}
            >
              <MekongDeepDive currentYear={currentYear} onBack={() => { setDeepDiveMode(false); setLocalFocus(false); }} />
            </motion.div>
          ) : (
            <motion.div
              key="worldmap"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl overflow-hidden"
              style={{ border: "1px solid hsl(185,40%,16%)", boxShadow: "0 8px 48px hsl(185 90% 45% / 0.08)" }}
            >
              {/* Map header */}
              <div
                className="px-5 py-3 flex items-center justify-between flex-wrap gap-3"
                style={{ background: "hsl(220,22%,7%)", borderBottom: "1px solid hsl(185,40%,12%)" }}
              >
                <span className="font-mono text-xs tracking-wider" style={{ color: "hsl(185,70%,55%)" }}>
                  DYMAXION PROJECTION — EARTH SYSTEMS MAP
                </span>
                <div className="flex items-center gap-3 flex-wrap">
                  {(overlay === "temperature" || overlay === "airquality") && (
                    <span
                      className="font-mono text-[0.55rem] px-2 py-0.5 rounded animate-pulse"
                      style={{ background: "hsl(185,90%,50%,0.1)", border: "1px solid hsl(185,90%,50%,0.3)", color: "hsl(185,90%,65%)" }}
                    >
                      LIVE NASA DATA
                    </span>
                  )}
                  {/* USA Focus button */}
                  <button
                    onClick={() => {
                      if (usaFocus) { setUsaFocus(false); } 
                      else { setUsaFocus(true); setLocalFocus(false); }
                    }}
                    className="font-mono text-xs px-3 py-1.5 rounded-lg flex items-center gap-2 transition-all duration-300"
                    style={{
                      background: usaFocus ? "hsl(38,85%,45%,0.18)" : "hsl(220,20%,10%)",
                      border: `1px solid ${usaFocus ? "hsl(38,85%,55%,0.55)" : "hsl(185,40%,18%)"}`,
                      color: usaFocus ? "hsl(38,95%,72%)" : "hsl(185,40%,55%)",
                    }}
                  >
                    <span style={{ fontSize: "0.75rem" }}>🇺🇸</span>
                    <span>{usaFocus ? "BACK TO GLOBAL" : "FOCUS: USA"}</span>
                    {usaFocus && <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "hsl(38,90%,60%)" }} />}
                  </button>
                  {/* Cambodia Focus button */}
                  <button
                    onClick={() => {
                      if (localFocus) { setLocalFocus(false); }
                      else { setLocalFocus(true); setUsaFocus(false); }
                    }}
                    className="font-mono text-xs px-3 py-1.5 rounded-lg flex items-center gap-2 transition-all duration-300"
                    style={{
                      background: localFocus ? "hsl(210,85%,50%,0.18)" : "hsl(220,20%,10%)",
                      border: `1px solid ${localFocus ? "hsl(210,85%,55%,0.55)" : "hsl(185,40%,18%)"}`,
                      color: localFocus ? "hsl(210,90%,72%)" : "hsl(185,40%,55%)",
                    }}
                  >
                    {localFocus
                      ? <><Globe size={12} /><span>BACK TO GLOBAL</span></>
                      : <><MapPin size={12} /><span>LOCAL: KAMPONG CHHNANG</span></>}
                    {localFocus && <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "hsl(210,85%,60%)" }} />}
                  </button>
                  <span className="font-mono text-xs" style={{ color: "hsl(185,20%,38%)" }}>
                    OVERLAY: {overlay.toUpperCase()}
                  </span>
                </div>
              </div>
              {/* Map body — tall centrepiece */}
              <div style={{ height: "clamp(280px, 55vw, 62vh)", minHeight: 260 }}>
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
                  usaFocus={usaFocus}
                  onUsaFocusChange={setUsaFocus}
                  onStateInvest={(_stateName, _revolution, impact) => {
                    setStateInvestments((prev) => [...prev, impact]);
                  }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>{/* end px-8 wrapper */}
      </section>

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* SECTION 3 — Resource Allocation                                  */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      <section className="pb-16 pt-20">
        <SectionHeader
          num="03"
          code="RES-A"
          en="RESOURCE ALLOCATION ENGINE"
          km="ម៉ាស៊ីនបែងចែកធនធាន"
          fr="MOTEUR D'ALLOCATION DES RESSOURCES"
          de="RESSOURCENZUWEISUNGS-ENGINE"
          zh="资源分配引擎"
          es="MOTOR DE ASIGNACIÓN DE RECURSOS"
          hi="संसाधन आवंटन इंजन"
        />
        <div className="px-4 sm:px-8">
          <div
            className="rounded-2xl p-6 sm:p-8"
            style={{ background: "hsl(220,22%,7%)", border: "1px solid hsl(185,40%,14%)", boxShadow: "0 4px 32px hsl(185 90% 45% / 0.04)" }}
          >
            <ResourceAllocator
              allocation={allocation}
              onChange={handleAllocationChange}
              locked={isPlaying || gameResult !== null}
              wide
              language={isKhmer}
              workshopMode={workshopMode}
              sandboxMode={isSandboxMode}
              sandboxAllocation={sandboxAllocation}
              onSandboxChange={setSandboxAllocation}
            />

            {/* Classroom Host Panel — shown when teacher is hosting a session */}
            {classroomMode === 'host' && classroomSessionId && classroomHostToken && (
              <div className="mt-6 pt-6" style={{ borderTop: "1px solid hsl(220,20%,12%)" }}>
                <ClassroomHostPanel
                  sessionId={classroomSessionId}
                  hostToken={classroomHostToken}
                  lang={isKhmer}
                  onExecute={handleClassroomResult}
                  onEnd={() => { setClassroomMode('none'); setClassroomSessionId(''); setClassroomHostToken(''); }}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Scroll anchors — always in DOM so scrollToSection always resolves */}
      <div id="section-research-lab" aria-hidden="true" />
      <div id="section-synergy-engine" aria-hidden="true" />

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* SECTION 4 — Analysis: Trends / Economics / Synergy / Research    */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      <section id="section-analysis" className="px-4 sm:px-8 pb-16">
        <div
          className="rounded-2xl overflow-hidden"
          style={{ border: "1px solid hsl(185,40%,14%)" }}
        >
          {/* Tab bar */}
          <div
            className="flex items-center gap-1 px-4 pt-3 flex-wrap"
            style={{ background: "hsl(220,22%,7%)", borderBottom: "1px solid hsl(220,20%,11%)" }}
          >
            {([
              { id: "trends",    labelKey: "vital_trends",    accent: "hsl(38,95%,55%)"  },
              { id: "economics", labelKey: "energy_economics",accent: "hsl(38,95%,55%)"  },
              { id: "synergy",   labelKey: "synergy_engine",  accent: "hsl(270,70%,65%)" },
              { id: "lab",       labelKey: "research_lab",    accent: "hsl(140,75%,50%)" },
            ] as const).map((tab) => {
              const tabLabel = ui(tab.labelKey, isKhmer);
              const isKmLang = isKhmer === 'km';
              return (
              <button
                key={tab.id}
                onClick={() => setCenterBottomTab(tab.id)}
                className={`px-3 py-2 rounded-t flex items-center gap-2 transition-all ${isKmLang ? "text-xs tracking-wide leading-relaxed" : "font-mono text-[0.65rem] tracking-widest"}`}
                style={{
                  background: centerBottomTab === tab.id ? `${tab.accent}18` : "transparent",
                  borderBottom: centerBottomTab === tab.id ? `2px solid ${tab.accent}` : "2px solid transparent",
                  color: centerBottomTab === tab.id ? tab.accent : "hsl(185,20%,38%)",
                }}
              >
                {tab.id === "synergy" && activeInvestments.length > 0 && (
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse inline-block" style={{ background: "hsl(270,70%,65%)" }} />
                )}
                {tabLabel}
                {tab.id === "lab" && discoveredRevolutions.length > 0 && (
                  <span className="font-mono text-[0.48rem] px-1.5 rounded-full" style={{ background: "hsl(140,70%,10%)", color: "hsl(140,80%,60%)", border: "1px solid hsl(140,60%,22%)" }}>
                    {discoveredRevolutions.length}
                  </span>
                )}
                {tab.id === "synergy" && synergyState.cascadeTriggered && (
                  <span className="font-mono text-[0.48rem] px-1 rounded" style={{ background: "hsl(185,90%,50%,0.15)", color: "hsl(185,90%,60%)", border: "1px solid hsl(185,90%,50%,0.4)" }}>
                    CASCADE
                  </span>
                )}
              </button>
              );
            })}
          </div>
          {/* Tab content */}
          <div className="p-6 sm:p-8" style={{ background: "hsl(220,20%,6%)", minHeight: 280 }}>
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
                vitals={finalVitals}
                activeInvestments={activeInvestments}
                currentYear={currentYear}
                discoveredRevolutions={discoveredRevolutions}
                onDiscover={handleDiscover}
              />
            )}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* SECTION 5 — Fuller Principles & Climate Data                     */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      <section className="px-4 sm:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div
            className="rounded-2xl p-6"
            style={{ background: "hsl(220,22%,7%)", border: "1px solid hsl(185,40%,14%)" }}
          >
            <FullerPrinciplesPanel principles={FULLER_PRINCIPLES} currentData={currentSimData} />
          </div>
          <div
            className="rounded-2xl p-6 space-y-4"
            style={{ background: "hsl(220,22%,7%)", border: "1px solid hsl(185,40%,14%)" }}
          >
            <LocationSearch climate={climate} />
            {climate.selectedLocation && (
              <div style={{ borderTop: "1px solid hsl(185,40%,12%)", paddingTop: 16 }}>
                <ClimateDataPanel climate={climate} />
              </div>
            )}
            {!climate.selectedLocation && <ClimateDataPanel climate={climate} />}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* SECTION 4 (ADV-C) — Advisory Council Tri-Panel                   */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      <section className="pb-20 pt-20">
        <SectionHeader
          num="04"
          code="ADV-C"
          en="ADVISORY COUNCIL DEBATE"
          km="ក្រុមប្រឹក្សាផ្តល់យោបល់"
          fr="DÉBAT DU CONSEIL CONSULTATIF"
          de="BERATENDER AUSSCHUSS"
          zh="顾问委员会辩论"
          es="DEBATE DEL CONSEJO ASESOR"
          hi="सलाहकार परिषद बहस"
          subtitle="DESIGN SCIENCE ADVISOR"
        />
        <div className="px-4 sm:px-8">
        <AdvisorSidebar
          vitals={finalVitals}
          discoveredRevolutions={discoveredRevolutions}
          activeInvestments={activeInvestments}
          allocation={allocation}
          isKhmer={isKhmer}
          onKhmerChange={setIsKhmer}
          mobileOpen={sidebarOpen}
          onMobileClose={() => setSidebarOpen(false)}
          localFocus={localFocus}
          cohesion={politicalCohesion}
          singularityState={singularityState}
          themeMode={themeMode}
          solarPhase={solarState.phase}
          horizontal
        />
        </div>{/* end px-8 wrapper */}
      </section>

      {/* Classroom Student View — fixed overlay when student is in session */}
      {classroomMode === 'student' && classroomSessionId && (
        <ClassroomStudentView
          sessionId={classroomSessionId}
          studentId={classroomStudentId}
          lang={isKhmer}
          onResult={handleClassroomResult}
          onLeave={() => { setClassroomMode('none'); setClassroomSessionId(''); }}
        />
      )}

      {/* Classroom Join Modal */}
      <ClassroomJoinModal
        open={showJoinModal}
        lang={isKhmer}
        initialCode={joinModalInitialCode}
        onJoin={handleJoinClassroom}
        onClose={() => setShowJoinModal(false)}
      />

      {/* Debate Modal — intercepts DISCOVER NOW */}
      {pendingDiscovery && (
        <DebateModal
          revolutionId={pendingDiscovery}
          onConfirm={confirmDiscovery}
          onCancel={cancelDiscovery}
          language={isKhmer}
        />
      )}

      {/* ── Menu Overlay ── */}
      <MenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        language={isKhmer}
        onLanguageChange={setIsKhmer}
        themeMode={themeMode}
        onThemeModeChange={setThemeMode}
        solarPhase={solarState.phase}
        workshopMode={workshopMode}
        onWorkshopModeChange={setWorkshopMode}
        sandboxMode={isSandboxMode}
        onSandboxModeChange={setIsSandboxMode}
        sandboxAvailable={sandboxAvailable}
        onGoMap={() => {
          document.getElementById("section-map")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
        onGoResearchLab={() => {
          setCenterBottomTab("lab");
          setTimeout(() => {
            document.getElementById("section-analysis")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 80);
        }}
        onHostClassroom={handleHostClassroom}
        vitals={finalVitals}
        finalYear={currentYear}
        discoveredRevolutions={discoveredRevolutions}
        gameResult={gameResult}
      />

      {/* Credits Footer */}
      <footer className="text-center py-20 px-4" style={{ borderTop: "1px solid hsl(220,20%,12%)", background: "hsl(220,25%,4%)" }}>
        {/* Portrait */}
        <div className="flex flex-col items-center gap-4 mb-10">
          <img
            src={buckyPortrait}
            alt="R. Buckminster Fuller"
            style={{
              width: 320,
              aspectRatio: "1 / 1",
              objectFit: "cover",
              objectPosition: "center top",
              borderRadius: "50%",
              filter: "grayscale(100%) contrast(1.1)",
              boxShadow: "0 0 0 2px hsl(185,80%,40%), 0 0 24px 6px hsl(185,90%,30%), 0 0 60px 10px hsl(185,70%,15%)",
              display: "block",
            }}
          />
          {/* Author caption */}
          <div className="font-mono tracking-wider" style={{ color: "hsl(185,70%,55%)" }}>
            <span style={{ fontSize: "0.75rem" }}>{ui("author_name", isKhmer)}</span>
            <span style={{ display: "block", fontSize: "0.6rem", color: "hsl(185,25%,38%)", marginTop: 4 }}>(1895–1983)</span>
          </div>
        </div>

        {/* Game title */}
        <p className="font-mono tracking-[0.25em] mb-3" style={{ fontSize: "0.8rem", color: "hsl(185,60%,50%)" }}>
          SPACESHIP EARTH: THE WORLD GAME
        </p>

        <p className="font-mono text-[0.55rem] tracking-widest mb-3" style={{ color: "hsl(185,20%,28%)" }}>
          INSPIRED BY R. BUCKMINSTER FULLER — DESIGN SCIENCE REVOLUTION
        </p>
        <p className="font-mono text-[0.5rem] tracking-widest max-w-xl mx-auto leading-relaxed" style={{ color: "hsl(185,15%,22%)" }}>
          "MAKING THE WORLD WORK FOR 100% OF HUMANITY,<br />
          WITHOUT ECOLOGICAL OFFENSE OR THE DISADVANTAGE OF ANYONE"
        </p>

        {/* Source Code link */}
        <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
          <a
            href="https://github.com/jaredwright/spaceship-earth-world-game"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono inline-flex items-center gap-2 transition-all"
            style={{
              fontSize: "0.52rem",
              color: "hsl(185,45%,38%)",
              textDecoration: "none",
              border: "1px solid hsl(185,30%,16%)",
              borderRadius: 5,
              padding: "5px 12px",
              letterSpacing: "0.1em",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLAnchorElement).style.color = "hsl(185,80%,60%)";
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "hsl(185,55%,28%)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLAnchorElement).style.color = "hsl(185,45%,38%)";
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "hsl(185,30%,16%)";
            }}
          >
            {"</>"}&#8202; SOURCE CODE
          </a>
          <span className="font-mono" style={{ fontSize: "0.45rem", color: "hsl(185,15%,20%)", letterSpacing: "0.12em" }}>
            DESIGNED BY JARED WRIGHT · PEACE CORPS CAMBODIA
          </span>
        </div>
      </footer>
      {/* Spacer keeps footer content above the fixed ticker */}
      <div className="h-10" />

      <TickerBar
        lang={isKhmer}
        globalAverages={climate.globalAverages}
        regionalClimate={climate.regionalClimate}
        vitals={finalVitals}
        currentYear={currentYear}
      />
    </div>
    </LanguageContext.Provider>
  );
}
