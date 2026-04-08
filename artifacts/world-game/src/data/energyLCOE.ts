/**
 * LCOE (Levelized Cost of Energy) historical and projected data.
 * Sources:
 *   - IRENA Renewable Power Generation Costs Report (2023 edition)
 *   - Ember Global Electricity Review 2024
 *   - IEA World Energy Outlook 2023 (projections)
 * All values in $/MWh (global weighted average).
 */

export interface LCOEDataPoint {
  year: number;
  solarPV: number;      // $/MWh global weighted average
  onshoreWind: number;  // $/MWh global weighted average
  fossilBlend: number;  // $/MWh weighted avg (coal 50% + CCGT 50%)
  coal: number;         // $/MWh coal LCOE
  gas: number;          // $/MWh CCGT LCOE
  isProjection?: boolean;
}

/** Historical LCOE — IRENA 2023 report + Ember 2024 */
export const HISTORICAL_LCOE: LCOEDataPoint[] = [
  { year: 2010, solarPV: 378, onshoreWind: 135, fossilBlend: 85, coal: 83, gas: 87 },
  { year: 2011, solarPV: 337, onshoreWind: 120, fossilBlend: 86, coal: 85, gas: 87 },
  { year: 2012, solarPV: 231, onshoreWind:  99, fossilBlend: 86, coal: 86, gas: 86 },
  { year: 2013, solarPV: 179, onshoreWind:  85, fossilBlend: 87, coal: 88, gas: 86 },
  { year: 2014, solarPV: 143, onshoreWind:  78, fossilBlend: 86, coal: 87, gas: 85 },
  { year: 2015, solarPV: 109, onshoreWind:  74, fossilBlend: 82, coal: 82, gas: 82 },
  { year: 2016, solarPV:  88, onshoreWind:  66, fossilBlend: 79, coal: 79, gas: 79 },
  { year: 2017, solarPV:  68, onshoreWind:  60, fossilBlend: 76, coal: 76, gas: 76 },
  { year: 2018, solarPV:  53, onshoreWind:  54, fossilBlend: 75, coal: 75, gas: 75 },
  { year: 2019, solarPV:  48, onshoreWind:  45, fossilBlend: 73, coal: 72, gas: 74 },
  { year: 2020, solarPV:  37, onshoreWind:  41, fossilBlend: 68, coal: 65, gas: 71 },
  { year: 2021, solarPV:  48, onshoreWind:  44, fossilBlend: 72, coal: 67, gas: 77 }, // supply-chain spike
  { year: 2022, solarPV:  58, onshoreWind:  48, fossilBlend: 102, coal: 90, gas: 114 }, // EU energy crisis
  { year: 2023, solarPV:  44, onshoreWind:  36, fossilBlend: 78, coal: 70, gas: 86 },
  { year: 2024, solarPV:  40, onshoreWind:  33, fossilBlend: 75, coal: 68, gas: 82 },
];

/** Projections — IEA WEO 2023 Stated Policies + IRENA 1.5°C Scenario blended */
export const PROJECTED_LCOE: LCOEDataPoint[] = [
  { year: 2025, solarPV: 37, onshoreWind: 31, fossilBlend: 72, coal: 65, gas: 79, isProjection: true },
  { year: 2026, solarPV: 35, onshoreWind: 29, fossilBlend: 70, coal: 63, gas: 77, isProjection: true },
  { year: 2027, solarPV: 33, onshoreWind: 28, fossilBlend: 68, coal: 62, gas: 74, isProjection: true },
  { year: 2028, solarPV: 31, onshoreWind: 27, fossilBlend: 66, coal: 60, gas: 72, isProjection: true },
  { year: 2029, solarPV: 29, onshoreWind: 26, fossilBlend: 64, coal: 58, gas: 70, isProjection: true },
  { year: 2030, solarPV: 27, onshoreWind: 25, fossilBlend: 62, coal: 56, gas: 68, isProjection: true },
];

/** Combined dataset for the convergence chart */
export const ALL_LCOE: LCOEDataPoint[] = [...HISTORICAL_LCOE, ...PROJECTED_LCOE];

/** Year when Solar PV LCOE first dropped below fossil blend (globally) */
export const SOLAR_TIPPING_YEAR = 2020;

/** Year when Onshore Wind LCOE first dropped below fossil blend (globally) */
export const WIND_TIPPING_YEAR = 2019;

/**
 * Returns the projected year when fossil LCOE (with optional carbon tax)
 * will reach a given multiple below renewables.
 */
export function calculateTippingPoint(carbonTax: boolean): {
  renewableAvgLCOE: number;
  fossilLCOE: number;
  delta: number;
  status: "RENEWABLE_CHEAPER" | "FOSSIL_CHEAPER" | "PARITY";
  taxImpact: number;
} {
  const latest = PROJECTED_LCOE.find((d) => d.year === 2026) ?? HISTORICAL_LCOE[HISTORICAL_LCOE.length - 1];
  const renewableAvgLCOE = (latest.solarPV + latest.onshoreWind) / 2;
  const taxMultiplier = carbonTax ? 1.30 : 1.00;
  const fossilLCOE = latest.fossilBlend * taxMultiplier;
  const delta = fossilLCOE - renewableAvgLCOE;
  const taxImpact = latest.fossilBlend * 0.30;

  return {
    renewableAvgLCOE,
    fossilLCOE,
    delta,
    taxImpact,
    status: delta > 2 ? "RENEWABLE_CHEAPER" : delta < -2 ? "FOSSIL_CHEAPER" : "PARITY",
  };
}
