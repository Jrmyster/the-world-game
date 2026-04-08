/**
 * riverTemplates.ts — Generic river system template engine.
 *
 * Defines the RiverTemplate type and built-in presets.
 * All simulation functions work on RiverStation[] so any template can produce
 * water-level readings, hydrographs, and water-body states without hardcoding.
 *
 * Custom templates are persisted to localStorage under the key
 * `worldgame_custom_river_template`.
 */

// ── Core types ──────────────────────────────────────────────────────────────────

export interface RiverStation {
  id: string;
  name: string;
  nameKh?: string;          // optional native-language name (used for Mekong / Khmer bilingual)
  lat: number;
  lon: number;
  alertLevel: number;       // metres — monitoring agency alert threshold
  dangerLevel: number;      // metres — danger / evacuation threshold
  normalLowDry: number;     // metres — typical dry-season low
  normalPeakWet: number;    // metres — typical wet-season peak
}

export interface WaterBody {
  name: string;
  centerLon: number;
  centerLat: number;
  dryAreaKm2: number;       // surface area at dry-season minimum
  floodAreaKm2: number;     // surface area at wet-season maximum
}

export interface LocalCommunity {
  name: string;
  lon: number;
  lat: number;
  literacyPct: number;
  potableWaterPct: number;
  waterborneIllnessPct: number;
  schoolAttendancePct: number;
}

export interface RiverTemplate {
  id: string;
  riverName: string;
  country: string;
  description: string;
  // Map bounding box [lon, lat]
  bbox: { lonMin: number; lonMax: number; latMin: number; latMax: number };
  // Month (1–12) when river is typically at peak; governs the seasonal curve
  wetPeakMonth: number;
  // Primary agricultural crop — shown in yield simulation panel
  primaryCrop: string;
  // Monitoring stations (2–4, ordered upstream → downstream)
  stations: RiverStation[];
  // River centreline as [lon, lat] waypoints
  riverPath: [number, number][];
  // Optional secondary watercourse (e.g. Tonle Sap River)
  tributaryPath?: [number, number][];
  // Optional lake / floodplain / reservoir
  waterBody?: WaterBody;
  // Optional simplified country / basin outline polygon [lon, lat]
  countryOutline?: [number, number][];
  // Optional community for local stats panel
  localCommunity?: LocalCommunity;
  // Long-term level decline per year due to upstream dams/abstraction (metres)
  upstreamDamDeclinePerYr?: number;
  // Custom templates can carry arbitrary notes
  notes?: string;
}

// ── Simulation utilities ────────────────────────────────────────────────────────

/**
 * Sinusoidal seasonal water-level curve.
 * Peaks at `wetPeakMonth`, troughs 6 months earlier/later.
 */
export function simulateStationLevel(
  station: RiverStation,
  monthOfYear: number,
  yearOffset: number,
  wetPeakMonth: number,
  seed = 0,
): number {
  const peakOffset = wetPeakMonth - 0.5;  // half-month shift for realism
  const phase = ((monthOfYear - peakOffset) / 12) * 2 * Math.PI;
  const sinVal = Math.sin(phase);

  const amplitude = (station.normalPeakWet - station.normalLowDry) / 2;
  const midPoint  = (station.normalPeakWet + station.normalLowDry) / 2;
  const damEffect = yearOffset * -0.09;   // modest long-term decline
  const jitter    = Math.sin(seed * 7.3 + station.lat * 3.1) * 0.25;

  return parseFloat(Math.max(0.2, midPoint + amplitude * sinVal + damEffect + jitter).toFixed(2));
}

export type RiskLevel = "optimal" | "low_risk" | "moderate" | "high" | "critical";

export interface GenericStationReading {
  station: RiverStation;
  currentLevel: number;
  trend: "rising" | "falling" | "stable";
  riskLevel: RiskLevel;
  riskLabel: string;
  riskColor: string;
  floodRiskPct: number;
  droughtRiskPct: number;
  percentOfDangerLevel: number;
}

export function classifyStationRisk(station: RiverStation, level: number): Omit<GenericStationReading, "station" | "currentLevel" | "trend"> {
  const pctDanger = level / station.dangerLevel;
  const pctLow    = level / station.normalLowDry;

  let riskLevel: RiskLevel;
  let riskLabel: string;
  let riskColor: string;
  let floodRiskPct = 0;
  let droughtRiskPct = 0;

  if (pctDanger >= 1.0) {
    riskLevel = "critical"; riskLabel = "Critical Flood"; riskColor = "hsl(0, 90%, 55%)"; floodRiskPct = 100;
  } else if (pctDanger >= 0.85) {
    riskLevel = "high"; riskLabel = "High Flood Risk"; riskColor = "hsl(15, 90%, 55%)"; floodRiskPct = 70;
  } else if (pctDanger >= 0.6) {
    riskLevel = "moderate"; riskLabel = "Moderate — Monitor"; riskColor = "hsl(38, 95%, 55%)"; floodRiskPct = 25;
  } else if (pctLow >= 0.7) {
    riskLevel = "optimal"; riskLabel = "Optimal Flow"; riskColor = "hsl(140, 80%, 50%)"; droughtRiskPct = 5;
  } else if (pctLow >= 0.4) {
    riskLevel = "low_risk"; riskLabel = "Low Water — Monitor"; riskColor = "hsl(185, 90%, 55%)"; droughtRiskPct = 35;
  } else {
    riskLevel = "high"; riskLabel = "Drought Risk"; riskColor = "hsl(0, 80%, 55%)"; droughtRiskPct = 75;
  }

  return { riskLevel, riskLabel, riskColor, floodRiskPct, droughtRiskPct, percentOfDangerLevel: pctDanger * 100 };
}

export function getTemplateStationReadings(
  template: RiverTemplate,
  monthOfYear: number,
  yearOffset: number,
): GenericStationReading[] {
  return template.stations.map((station, i) => {
    const curr = simulateStationLevel(station, monthOfYear, yearOffset, template.wetPeakMonth, i * 13);
    const prev = simulateStationLevel(station, monthOfYear, yearOffset, template.wetPeakMonth, i * 13 - 0.5);
    const trend: "rising" | "falling" | "stable" =
      Math.abs(curr - prev) < 0.05 ? "stable" : curr > prev ? "rising" : "falling";
    return { station, currentLevel: curr, trend, ...classifyStationRisk(station, curr) };
  });
}

export interface WaterBodyState {
  areaKm2: number;
  depthM: number;
  floodExtentPct: number;
  fishBiomass: number;
}

export function getTemplateWaterBodyState(
  template: RiverTemplate,
  monthOfYear: number,
  yearOffset: number,
): WaterBodyState | null {
  if (!template.waterBody) return null;
  const wb = template.waterBody;
  const peakOffset = template.wetPeakMonth - 0.5;
  const phase = Math.sin(((monthOfYear - peakOffset) / 12) * 2 * Math.PI);
  const norm = Math.max(0, Math.min(1, (phase + 1) / 2));
  const damEffect = Math.max(0, (yearOffset) * (template.upstreamDamDeclinePerYr ?? 0.8));
  const floodExtentPct = Math.max(0, Math.min(100, norm * 100 - damEffect));
  const areaKm2 = wb.dryAreaKm2 + (wb.floodAreaKm2 - wb.dryAreaKm2) * (floodExtentPct / 100);
  return {
    areaKm2: Math.round(areaKm2),
    depthM: parseFloat((1.0 + 9.0 * norm).toFixed(1)),
    floodExtentPct: parseFloat(floodExtentPct.toFixed(1)),
    fishBiomass: Math.max(10, Math.round(30 + 60 * norm - damEffect * 0.4)),
  };
}

export interface HydrographPoint {
  month: string;
  [stationId: string]: number | string;
}

const MONTHS_SHORT = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export function getTemplateHydrograph(template: RiverTemplate, yearOffset: number): HydrographPoint[] {
  return MONTHS_SHORT.map((month, i) => {
    const m = i + 1;
    const pt: HydrographPoint = { month };
    template.stations.forEach((station, si) => {
      pt[station.id] = simulateStationLevel(station, m, yearOffset, template.wetPeakMonth, si * 13 + 3);
    });
    return pt;
  });
}

/** Correlate water level of the lowest station with crop yield (0–100%) */
export function correlateYield(
  downstreamLevel: number,
  station: RiverStation,
  waterBodyState: WaterBodyState | null,
  bioFilterApplied: boolean,
): { primaryPct: number; secondaryPct: number; overallPct: number; riskNote: string } {
  const norm = Math.min(1, Math.max(0, (downstreamLevel - station.normalLowDry)
    / (station.normalPeakWet - station.normalLowDry)));

  const primaryPct   = Math.min(100, 50 + norm * 40 + (bioFilterApplied ? 5 : 0));
  const secondaryPct = waterBodyState
    ? Math.min(100, 30 + waterBodyState.floodExtentPct * 0.6)
    : Math.min(100, 45 + norm * 35);
  const overallPct   = (primaryPct * 0.6 + secondaryPct * 0.4);

  let riskNote: string;
  if (norm > 0.9) riskNote = "Flood damage risk to harvest";
  else if (norm < 0.2) riskNote = "Drought — insufficient irrigation water";
  else if (norm >= 0.5) riskNote = "Conditions favourable for planting";
  else riskNote = "Low water — monitor closely";

  return {
    primaryPct: parseFloat(primaryPct.toFixed(1)),
    secondaryPct: parseFloat(secondaryPct.toFixed(1)),
    overallPct: parseFloat(overallPct.toFixed(1)),
    riskNote,
  };
}

// ── Built-in presets ────────────────────────────────────────────────────────────

export const MEKONG_TEMPLATE: RiverTemplate = {
  id: "mekong",
  riverName: "Mekong River",
  country: "Cambodia",
  description: "Flows from the Tibetan Plateau through SE Asia into Vietnam. Critical for 70M people and the Tonle Sap flood pulse.",
  bbox: { lonMin: 102.0, lonMax: 108.0, latMin: 10.0, latMax: 15.2 },
  wetPeakMonth: 9,
  primaryCrop: "Rice",
  stations: [
    { id: "stung_treng",   name: "Stung Treng",  nameKh: "ស្ទឹងត្រែង", lat: 13.53, lon: 105.97, alertLevel: 15.0, dangerLevel: 18.0, normalLowDry: 6.8,  normalPeakWet: 19.2 },
    { id: "kratie",        name: "Kratie",        nameKh: "ក្រចេះ",     lat: 12.49, lon: 106.02, alertLevel: 16.0, dangerLevel: 18.5, normalLowDry: 5.4,  normalPeakWet: 17.8 },
    { id: "kompong_cham",  name: "Kompong Cham",  nameKh: "កំពង់ចាម",   lat: 12.00, lon: 105.46, alertLevel: 8.0,  dangerLevel: 9.5,  normalLowDry: 2.1,  normalPeakWet: 9.8  },
  ],
  riverPath: [
    [106.0, 14.7], [105.97, 13.53], [106.02, 12.49],
    [105.50, 12.10], [105.46, 12.00], [105.0, 11.80],
    [104.93, 11.57], [105.2, 11.0], [105.6, 10.6],
  ],
  tributaryPath: [
    [104.0, 12.5], [104.2, 12.3], [104.5, 12.1],
    [104.7, 11.9], [104.93, 11.57],
  ],
  waterBody: {
    name: "Tonle Sap Lake",
    centerLon: 104.0, centerLat: 12.5,
    dryAreaKm2: 2700, floodAreaKm2: 16000,
  },
  countryOutline: [
    [107.5, 14.7],[107.6, 13.8],[107.5, 12.8],[107.2, 12.2],
    [106.7, 11.5],[106.0, 11.0],[105.2, 10.4],[104.0, 10.4],
    [103.2, 10.6],[102.5, 11.0],[102.4, 11.8],[102.5, 12.6],
    [102.9, 13.2],[103.5, 14.0],[104.5, 14.7],[107.5, 14.7],
  ],
  localCommunity: {
    name: "Kampong Chhnang",
    lon: 104.60, lat: 12.30,
    literacyPct: 74,
    potableWaterPct: 58,
    waterborneIllnessPct: 12.4,
    schoolAttendancePct: 81,
  },
  upstreamDamDeclinePerYr: 0.8,
};

export const NILE_TEMPLATE: RiverTemplate = {
  id: "nile",
  riverName: "Nile River",
  country: "Egypt / Sudan",
  description: "World's longest river. The Aswan High Dam controls seasonal floods; 95% of Egyptians depend on Nile water.",
  bbox: { lonMin: 29.5, lonMax: 35.5, latMin: 21.5, latMax: 31.5 },
  wetPeakMonth: 9,
  primaryCrop: "Wheat / Sugarcane",
  stations: [
    { id: "aswan",  name: "Aswan",  lat: 24.09, lon: 32.90, alertLevel: 3.8, dangerLevel: 5.0, normalLowDry: 1.5, normalPeakWet: 4.5 },
    { id: "luxor",  name: "Luxor",  lat: 25.69, lon: 32.63, alertLevel: 3.2, dangerLevel: 4.2, normalLowDry: 1.2, normalPeakWet: 3.8 },
    { id: "cairo",  name: "Cairo",  lat: 30.06, lon: 31.22, alertLevel: 2.2, dangerLevel: 3.0, normalLowDry: 0.8, normalPeakWet: 2.8 },
  ],
  riverPath: [
    [32.90, 22.0], [32.90, 24.09], [32.63, 25.69],
    [31.80, 27.5], [31.22, 30.06], [31.1, 30.5], [31.0, 31.2],
  ],
  waterBody: {
    name: "Lake Nasser",
    centerLon: 32.5, centerLat: 23.0,
    dryAreaKm2: 5250, floodAreaKm2: 5500,  // reservoir — relatively stable
  },
  localCommunity: {
    name: "Luxor",
    lon: 32.63, lat: 25.69,
    literacyPct: 71,
    potableWaterPct: 94,
    waterborneIllnessPct: 4.1,
    schoolAttendancePct: 88,
  },
  upstreamDamDeclinePerYr: 0.1,  // Aswan dam stabilises levels
};

export const GANGES_TEMPLATE: RiverTemplate = {
  id: "ganges",
  riverName: "Ganges River",
  country: "India / Bangladesh",
  description: "Sacred river of India, fed by Himalayan snowmelt and monsoon. Basin supports 500M people and irrigates the Indo-Gangetic Plain.",
  bbox: { lonMin: 76.5, lonMax: 89.5, latMin: 23.5, latMax: 31.0 },
  wetPeakMonth: 9,
  primaryCrop: "Rice / Wheat",
  stations: [
    { id: "haridwar", name: "Haridwar",  lat: 29.94, lon: 78.16, alertLevel: 4.5, dangerLevel: 6.5, normalLowDry: 1.0, normalPeakWet: 5.8 },
    { id: "varanasi", name: "Varanasi",  lat: 25.32, lon: 83.01, alertLevel: 6.5, dangerLevel: 8.2, normalLowDry: 2.0, normalPeakWet: 7.5 },
    { id: "farakka",  name: "Farakka",   lat: 24.82, lon: 87.91, alertLevel: 8.0, dangerLevel: 10.5, normalLowDry: 3.5, normalPeakWet: 9.8 },
  ],
  riverPath: [
    [78.16, 30.5], [78.16, 29.94], [79.5, 28.5],
    [81.0, 27.2], [83.01, 25.32], [85.5, 25.0],
    [87.91, 24.82], [88.5, 24.0],
  ],
  waterBody: {
    name: "Ganga-Brahmaputra Delta",
    centerLon: 89.5, centerLat: 23.5,
    dryAreaKm2: 8000, floodAreaKm2: 30000,
  },
  localCommunity: {
    name: "Varanasi",
    lon: 83.01, lat: 25.32,
    literacyPct: 77,
    potableWaterPct: 82,
    waterborneIllnessPct: 7.2,
    schoolAttendancePct: 85,
  },
  upstreamDamDeclinePerYr: 0.15,
};

export const AMAZON_TEMPLATE: RiverTemplate = {
  id: "amazon",
  riverName: "Amazon River",
  country: "Brazil",
  description: "World's largest river by discharge. Flood pulse drives the most biodiverse ecosystem on Earth. Seasonal amplitude exceeds 10 metres at Manaus.",
  bbox: { lonMin: -66.0, lonMax: -49.5, latMin: -6.5, latMax: 2.5 },
  wetPeakMonth: 5,   // Southern Hemisphere / Amazon: peak May-June
  primaryCrop: "Brazil Nut / Açaí / Cacao",
  stations: [
    { id: "manaus",    name: "Manaus",    lat: -3.10, lon: -60.02, alertLevel: 28.0, dangerLevel: 30.0, normalLowDry: 18.5, normalPeakWet: 29.5 },
    { id: "santarem",  name: "Santarém",  lat: -2.44, lon: -54.71, alertLevel: 7.0,  dangerLevel: 9.0,  normalLowDry: 2.5,  normalPeakWet: 8.5 },
    { id: "obidos",    name: "Óbidos",    lat: -1.90, lon: -55.51, alertLevel: 10.0, dangerLevel: 12.5, normalLowDry: 5.0,  normalPeakWet: 11.5 },
  ],
  riverPath: [
    [-65.0,  -4.0], [-60.02, -3.10], [-57.5, -2.5],
    [-55.51, -1.90], [-54.71, -2.44], [-52.0, -1.5],
    [-50.5,  0.0],
  ],
  waterBody: {
    name: "Amazon Floodplain (Várzea)",
    centerLon: -57.5, centerLat: -3.5,
    dryAreaKm2: 80000, floodAreaKm2: 350000,
  },
  localCommunity: {
    name: "Santarém",
    lon: -54.71, lat: -2.44,
    literacyPct: 83,
    potableWaterPct: 70,
    waterborneIllnessPct: 9.8,
    schoolAttendancePct: 78,
  },
  upstreamDamDeclinePerYr: 0.3,
};

export const RHINE_TEMPLATE: RiverTemplate = {
  id: "rhine",
  riverName: "Rhine River",
  country: "Germany / Netherlands",
  description: "Central European river with spring snowmelt peak. Rotterdam port handles ~500MT cargo/year. Climate change causing more extreme high/low events.",
  bbox: { lonMin: 5.5, lonMax: 10.5, latMin: 46.5, latMax: 53.5 },
  wetPeakMonth: 3,   // spring snowmelt from Alps
  primaryCrop: "Wheat / Barley",
  stations: [
    { id: "basel",     name: "Basel",     lat: 47.56, lon: 7.59, alertLevel: 4.8, dangerLevel: 6.5, normalLowDry: 1.5, normalPeakWet: 5.2 },
    { id: "cologne",   name: "Cologne",   lat: 50.94, lon: 6.96, alertLevel: 5.5, dangerLevel: 7.5, normalLowDry: 1.0, normalPeakWet: 6.0 },
    { id: "rotterdam", name: "Rotterdam", lat: 51.89, lon: 4.48, alertLevel: 3.0, dangerLevel: 4.5, normalLowDry: 0.5, normalPeakWet: 3.8 },
  ],
  riverPath: [
    [7.59, 47.0], [7.59, 47.56], [7.3, 48.5],
    [7.0, 49.5], [6.96, 50.94], [6.2, 51.5],
    [4.9, 51.9], [4.48, 51.89],
  ],
  waterBody: {
    name: "Rhine–Meuse Delta",
    centerLon: 4.6, centerLat: 51.8,
    dryAreaKm2: 2500, floodAreaKm2: 5500,
  },
  localCommunity: {
    name: "Cologne",
    lon: 6.96, lat: 50.94,
    literacyPct: 99,
    potableWaterPct: 100,
    waterborneIllnessPct: 0.2,
    schoolAttendancePct: 97,
  },
  upstreamDamDeclinePerYr: 0.05,
};

export const BUILT_IN_TEMPLATES: RiverTemplate[] = [
  MEKONG_TEMPLATE,
  NILE_TEMPLATE,
  GANGES_TEMPLATE,
  AMAZON_TEMPLATE,
  RHINE_TEMPLATE,
];

// ── Custom template persistence ─────────────────────────────────────────────────

const STORAGE_KEY = "worldgame_custom_river_template";

export function loadCustomTemplate(): RiverTemplate | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as RiverTemplate;
    if (!parsed.id || !parsed.riverName || !parsed.stations?.length) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveCustomTemplate(template: RiverTemplate): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(template));
}

export function deleteCustomTemplate(): void {
  localStorage.removeItem(STORAGE_KEY);
}

/** Auto-compute a bbox from station coordinates with padding */
export function bboxFromStations(stations: RiverStation[], padDeg = 2.0): RiverTemplate["bbox"] {
  const lons = stations.map((s) => s.lon);
  const lats = stations.map((s) => s.lat);
  return {
    lonMin: Math.min(...lons) - padDeg,
    lonMax: Math.max(...lons) + padDeg,
    latMin: Math.min(...lats) - padDeg * 0.8,
    latMax: Math.max(...lats) + padDeg * 0.8,
  };
}

/** Build a simple river path through stations ordered by lat (north→south for NH rivers) */
export function riverPathFromStations(stations: RiverStation[]): [number, number][] {
  const sorted = [...stations].sort((a, b) => b.lat - a.lat);  // north to south
  return sorted.map((s): [number, number] => [s.lon, s.lat]);
}
