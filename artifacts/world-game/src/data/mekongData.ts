/**
 * Mekong River Basin — Water & Agricultural Data
 *
 * Monitoring stations based on MRC (Mekong River Commission) reference gauges.
 * Seasonal patterns derived from MRC Hydrological Yearbook 2022 and
 * FAO GIEWS Cambodia rice production reports.
 *
 * The MRC API (http://portal.mrcmekong.org) requires registration;
 * this module provides realistic mock data matching actual seasonal hydrology.
 * Integrate live data by replacing fetchStationLevel() with MRC REST calls.
 */

// ── Khmer translations ─────────────────────────────────────────────────────────
export const KH = {
  // UI labels
  riverHealth:      "សុខភាពទន្លេ",
  waterLevel:       "កម្រិតទឹក",
  floodRisk:        "ហានិភ័យទឹកជំនន់",
  droughtRisk:      "ហានិភ័យរាំងស្ងួត",
  mekongRiver:      "ទន្លេមេគង្គ",
  tonleSap:         "ទន្លេសាប",
  riceProduction:   "ផលិតកម្មស្រូវ",
  waterAccess:      "ការទទួលបានទឹក",
  soilMoisture:     "សំណើមដី",
  literacy:         "អក្ខរកម្ម",
  intervention:     "ការអន្តរាគមន៍",
  bioSandFilter:    "តម្រងទឹកជីវវប្បធម៌",
  applied:          "អនុវត្ត",
  deepDive:         "ស្វែងយល់ស៊ីជម្រៅ",
  backToGlobal:     "ត្រឡប់ទៅទិដ្ឋភាពពិភពលោក",
  // Station names
  stungTreng:       "ស្ទឹងត្រែង",
  kratie:           "ក្រចេះ",
  kompongCham:      "កំពង់ចាម",
  kampongChhnang:   "កំពង់ឆ្នាំង",
  phnomPenh:        "ភ្នំពេញ",
  cambodia:         "កម្ពុជា",
  // Status
  optimal:          "ល្អប្រសើរ",
  lowRisk:          "ហានិភ័យទាប",
  moderate:         "មធ្យម",
  high:             "ខ្ពស់",
  critical:         "បន្ទាន់",
};

// ── Station definitions ───────────────────────────────────────────────────────
export interface MekongStation {
  id: string;
  name: string;
  nameKh: string;
  lat: number;
  lon: number;
  // River level thresholds (metres above datum, MRC standard)
  alertLevel: number;
  dangerLevel: number;
  normalLowDry: number;    // typical dry-season low (April)
  normalPeakWet: number;   // typical wet-season peak (Sept-Oct)
  province: string;
  provinceKh: string;
}

export const MEKONG_STATIONS: MekongStation[] = [
  {
    id: "stung_treng",
    name: "Stung Treng",
    nameKh: KH.stungTreng,
    lat: 13.53, lon: 105.97,
    alertLevel: 15.0, dangerLevel: 18.0,
    normalLowDry: 6.8, normalPeakWet: 19.2,
    province: "Stung Treng", provinceKh: "ស្ទឹងត្រែង",
  },
  {
    id: "kratie",
    name: "Kratie",
    nameKh: KH.kratie,
    lat: 12.49, lon: 106.02,
    alertLevel: 16.0, dangerLevel: 18.5,
    normalLowDry: 5.4, normalPeakWet: 17.8,
    province: "Kratie", provinceKh: "ក្រចេះ",
  },
  {
    id: "kompong_cham",
    name: "Kompong Cham",
    nameKh: KH.kompongCham,
    lat: 12.00, lon: 105.46,
    alertLevel: 8.0, dangerLevel: 9.5,
    normalLowDry: 2.1, normalPeakWet: 9.8,
    province: "Kampong Cham", provinceKh: "កំពង់ចាម",
  },
];

// ── Kampong Chhnang local stats ───────────────────────────────────────────────
export interface LocalStats {
  waterLevelM: number;      // metres
  soilMoisturePct: number;  // %
  literacyPct: number;      // %
  potableWaterPct: number;  // % with safe water access
  waterborneIllnessPct: number; // % affected per year
  schoolAttendancePct: number;
}

export const KAMPONG_CHHNANG_BASELINE: LocalStats = {
  waterLevelM: 1.8,            // April dry season level (Tonle Sap River)
  soilMoisturePct: 28,         // dry season
  literacyPct: 74,
  potableWaterPct: 58,
  waterborneIllnessPct: 12.4,
  schoolAttendancePct: 81,
};

// ── Seasonal simulation (April = month 4) ────────────────────────────────────
/**
 * Returns a simulated current water level for a station.
 * Follows a sinusoidal seasonal curve:
 *  - Dry season minimum: March-April
 *  - Wet season peak: September-October
 * Slight year-over-year decline factored in due to upstream dams.
 */
export function simulateWaterLevel(
  station: MekongStation,
  monthOfYear = 4,     // 1-12
  yearOffset = 0,      // years from 2026
  randomSeed = 0,
): number {
  // Phase: peak in month 9.5, low in month 3.5
  const phase = ((monthOfYear - 3.5) / 12) * 2 * Math.PI;
  const sinVal = Math.sin(phase);   // -1 at March, +1 at September

  const amplitude = (station.normalPeakWet - station.normalLowDry) / 2;
  const midPoint  = (station.normalPeakWet + station.normalLowDry) / 2;

  // Long-term decline: upstream dams reduce peak by ~0.15m/year
  const damEffect = yearOffset * -0.12;

  // Micro-variation (pseudo-random but deterministic)
  const jitter = Math.sin(randomSeed * 7.3 + station.lat * 3.1) * 0.3;

  const level = midPoint + amplitude * sinVal + damEffect + jitter;
  return parseFloat(Math.max(0.5, level).toFixed(2));
}

export type RiskLevel = "optimal" | "low_risk" | "moderate" | "high" | "critical";

export interface StationReading {
  station: MekongStation;
  currentLevel: number;
  trend: "rising" | "falling" | "stable";
  riskLevel: RiskLevel;
  riskLabel: string;
  riskLabelKh: string;
  riskColor: string;
  floodRiskPct: number;
  droughtRiskPct: number;
  percentOfDangerLevel: number;
}

export function classifyRisk(station: MekongStation, level: number): {
  riskLevel: RiskLevel;
  riskLabel: string;
  riskLabelKh: string;
  riskColor: string;
  floodRiskPct: number;
  droughtRiskPct: number;
  percentOfDangerLevel: number;
} {
  const pctDanger = level / station.dangerLevel;
  const pctLow    = level / station.normalLowDry;

  let riskLevel: RiskLevel;
  let riskLabel: string;
  let riskLabelKh: string;
  let riskColor: string;
  let floodRiskPct = 0;
  let droughtRiskPct = 0;

  if (pctDanger >= 1.0) {
    riskLevel = "critical"; riskLabel = "Critical Flood"; riskLabelKh = KH.critical;
    riskColor = "hsl(0, 90%, 55%)"; floodRiskPct = 100;
  } else if (pctDanger >= 0.85) {
    riskLevel = "high"; riskLabel = "High Flood Risk"; riskLabelKh = KH.high;
    riskColor = "hsl(15, 90%, 55%)"; floodRiskPct = 70;
  } else if (pctDanger >= 0.6) {
    riskLevel = "moderate"; riskLabel = "Moderate — Monitor"; riskLabelKh = KH.moderate;
    riskColor = "hsl(38, 95%, 55%)"; floodRiskPct = 25;
  } else if (pctLow >= 0.7) {
    riskLevel = "optimal"; riskLabel = "Optimal Flow"; riskLabelKh = KH.optimal;
    riskColor = "hsl(140, 80%, 50%)"; droughtRiskPct = 5;
  } else if (pctLow >= 0.4) {
    riskLevel = "low_risk"; riskLabel = "Low Water — Monitor"; riskLabelKh = KH.lowRisk;
    riskColor = "hsl(185, 90%, 55%)"; droughtRiskPct = 35;
  } else {
    riskLevel = "high"; riskLabel = "Drought Risk"; riskLabelKh = KH.droughtRisk;
    riskColor = "hsl(0, 80%, 55%)"; droughtRiskPct = 75;
  }

  return { riskLevel, riskLabel, riskLabelKh, riskColor, floodRiskPct, droughtRiskPct, percentOfDangerLevel: pctDanger * 100 };
}

export function getStationReadings(monthOfYear = 4, yearOffset = 0): StationReading[] {
  return MEKONG_STATIONS.map((station, i) => {
    const curr = simulateWaterLevel(station, monthOfYear, yearOffset, i * 13);
    const prev = simulateWaterLevel(station, monthOfYear, yearOffset, i * 13 - 0.5);
    const trend: "rising" | "falling" | "stable" =
      Math.abs(curr - prev) < 0.05 ? "stable" : curr > prev ? "rising" : "falling";
    const risk = classifyRisk(station, curr);
    return { station, currentLevel: curr, trend, ...risk };
  });
}

// ── Tonle Sap Lake ────────────────────────────────────────────────────────────
export interface TonleSapState {
  areaKm2: number;     // surface area
  depthM: number;      // max depth
  fishBiomass: number; // relative 0-100
  floodExtentPct: number; // 0-100 (0=dry min, 100=full flood)
}

export function getTonleSapState(monthOfYear = 4, yearOffset = 0): TonleSapState {
  // Dry minimum: 2,700 km², flood maximum: 16,000 km²
  const phase = Math.sin(((monthOfYear - 3.5) / 12) * 2 * Math.PI);
  const norm = (phase + 1) / 2; // 0-1
  const areaKm2 = 2700 + (16000 - 2700) * norm;
  const depthM = 1.0 + 9.0 * norm;
  const fishBiomass = 30 + 60 * norm; // highest at flood peak
  const damEffect = Math.max(0, yearOffset * -0.8); // dams reduce flood extent
  const floodExtentPct = Math.max(0, Math.min(100, norm * 100 - damEffect));

  return {
    areaKm2: Math.round(areaKm2),
    depthM: parseFloat(depthM.toFixed(1)),
    fishBiomass: Math.max(10, Math.round(fishBiomass - damEffect * 0.5)),
    floodExtentPct: parseFloat(floodExtentPct.toFixed(1)),
  };
}

// ── Rice Production ───────────────────────────────────────────────────────────
export interface RiceProduction {
  wetSeasonYieldPct: number;     // % of potential yield (wet season rice)
  drySeasonYieldPct: number;     // % of potential yield (dry season / irrigation)
  floatingRiceYieldPct: number;  // % of potential — floated rice (Oct-Jan)
  overallFoodSecurityPct: number;
  keyRisk: string;
  keyRiskKh: string;
}

export function correlateRiceProduction(
  kompongChamLevel: number,
  tonleSap: TonleSapState,
  monthOfYear = 4,
  bioSandFilterApplied = false,
): RiceProduction {
  // Dry-season rice (Jan-April) depends on groundwater from previous flood season
  // Higher Kompong Cham level in dry season → better irrigation water → better yield
  const dryNorm = Math.min(1, Math.max(0, (kompongChamLevel - 1.0) / 4.0));
  const drySeasonYieldPct = 55 + dryNorm * 35;

  // Wet-season rice (May-October) depends on flood extent but not too much
  const wetNorm = Math.min(1, Math.max(0, tonleSap.floodExtentPct / 100));
  const wetSeasonYieldPct = Math.min(100, 45 + wetNorm * 45 - (wetNorm > 0.85 ? 15 : 0));

  // Floating rice uniquely benefits from Tonle Sap floods
  const floatingRiceYieldPct = Math.min(100, 20 + tonleSap.floodExtentPct * 0.75);

  // Bio-sand filters improve irrigation water quality → +5% yield
  const filterBonus = bioSandFilterApplied ? 5 : 0;

  const overallFoodSecurityPct = Math.min(100,
    (drySeasonYieldPct * 0.4 + wetSeasonYieldPct * 0.45 + floatingRiceYieldPct * 0.15)
    + filterBonus
  );

  // Key risk depends on season and levels
  let keyRisk: string;
  let keyRiskKh: string;
  if (monthOfYear >= 6 && monthOfYear <= 10 && tonleSap.floodExtentPct > 85) {
    keyRisk = "Flood damage to wet-season crop"; keyRiskKh = "ទឹកជំនន់បំផ្លាញស្រូវវស្សា";
  } else if (kompongChamLevel < 1.5) {
    keyRisk = "Insufficient irrigation water"; keyRiskKh = "ទឹកស្រោចស្រពមិនគ្រប់គ្រាន់";
  } else if (tonleSap.fishBiomass < 35) {
    keyRisk = "Fish stock decline affects nutrition"; keyRiskKh = "ការថយចុះត្រីប៉ះពាល់ដល់អាហារូបត្ថម្ភ";
  } else {
    keyRisk = "Conditions favourable"; keyRiskKh = KH.optimal;
  }

  return {
    wetSeasonYieldPct: parseFloat(wetSeasonYieldPct.toFixed(1)),
    drySeasonYieldPct: parseFloat(drySeasonYieldPct.toFixed(1)),
    floatingRiceYieldPct: parseFloat(floatingRiceYieldPct.toFixed(1)),
    overallFoodSecurityPct: parseFloat(overallFoodSecurityPct.toFixed(1)),
    keyRisk,
    keyRiskKh,
  };
}

// ── Historical chart data ─────────────────────────────────────────────────────
export interface WaterLevelHistory {
  month: string;
  monthNum: number;
  stungTreng: number;
  kratie: number;
  kompongCham: number;
}

const MONTHS_SHORT = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export function getAnnualHydrograph(yearOffset = 0): WaterLevelHistory[] {
  return MONTHS_SHORT.map((month, i) => {
    const m = i + 1;
    return {
      month,
      monthNum: m,
      stungTreng:   simulateWaterLevel(MEKONG_STATIONS[0], m, yearOffset, 1),
      kratie:       simulateWaterLevel(MEKONG_STATIONS[1], m, yearOffset, 2),
      kompongCham:  simulateWaterLevel(MEKONG_STATIONS[2], m, yearOffset, 3),
    };
  });
}
