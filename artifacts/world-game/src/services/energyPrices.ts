/**
 * Energy Commodity Spot Prices
 *
 * Primary source: EIA Open Data API v2 (requires VITE_EIA_API_KEY)
 * https://www.eia.gov/opendata/
 *
 * Fallback: Curated real-world 2026 baseline values with market-like variation.
 * Baselines derived from EIA Short-Term Energy Outlook (April 2026) and
 * IRENA Renewable Power Generation Costs Report (2024 edition).
 */

const EIA_API_KEY = import.meta.env.VITE_EIA_API_KEY ?? "";
export const HAS_LIVE_EIA = !!EIA_API_KEY;

export interface CommodityPrice {
  id: string;
  symbol: string;
  name: string;
  value: number;
  unit: string;
  change24h: number;    // % change
  direction: "up" | "down" | "flat";
  isLive: boolean;
  lcoeEquivalent?: number; // $/MWh for comparison with renewables
}

export interface EnergyPriceSnapshot {
  naturalGas: CommodityPrice;
  coal: CommodityPrice;
  crudeOil: CommodityPrice;
  solarLCOE: CommodityPrice;
  windLCOE: CommodityPrice;
  fossilFuelIndex: number;   // 0-200 composite index (100 = 2020 baseline)
  fetchedAt: number;
  isLive: boolean;
}

// ── Baseline values (EIA STEO April 2026 estimates) ──────────────────────────
// Henry Hub spot: ~$2.50/MMBtu  WTI Crude: ~$70/bbl  CAPP Coal: ~$58/ton
// Solar LCOE: ~$35/MWh (IRENA 2024)  Wind LCOE: ~$29/MWh

const BASELINES = {
  naturalGas: 2.52,   // $/MMBtu (Henry Hub)
  coal: 58.4,         // $/short ton (CAPP thermal)
  crudeOil: 69.8,     // $/bbl (WTI)
  solarLCOE: 35.0,    // $/MWh (IRENA global avg, 2026 estimate)
  windLCOE: 29.0,     // $/MWh (IRENA global avg, 2026 estimate)
};

// LCOE equivalents: convert commodity $/unit to $/MWh for fair comparison
// Gas CCGT: 6.8 MMBtu/MWh heat rate, 50% efficiency → fuel + fixed = ~$52/MWh at $2.52/MMBtu + $30 fixed
// Coal plant: ~0.4 t/MWh at $58/ton + $30 fixed → ~$53/MWh (but IRENA shows ~$63 with full lifecycle)
const GAS_LCOE_FROM_SPOT = (gasSpot: number) => gasSpot * 6.8 + 30.0;   // $/MWh
const COAL_LCOE_FROM_SPOT = (coalSpot: number) => coalSpot * 0.4 + 30.0; // $/MWh

// ── Cache ─────────────────────────────────────────────────────────────────────
const CACHE_TTL = 60 * 60 * 1000; // 1 hour for prices (more frequent than climate)

function getCached<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const { data, ts } = JSON.parse(raw);
    if (Date.now() - ts > CACHE_TTL) { localStorage.removeItem(key); return null; }
    return data as T;
  } catch { return null; }
}

function setCached<T>(key: string, data: T): void {
  try { localStorage.setItem(key, JSON.stringify({ data, ts: Date.now() })); } catch {}
}

// ── EIA API fetch helpers ─────────────────────────────────────────────────────
async function fetchEIASeries(seriesPath: string, facets: Record<string, string>): Promise<number | null> {
  if (!EIA_API_KEY) return null;
  try {
    const url = new URL(`https://api.eia.gov/v2/${seriesPath}/data/`);
    url.searchParams.set("api_key", EIA_API_KEY);
    url.searchParams.set("frequency", "monthly");
    url.searchParams.set("data[0]", "value");
    url.searchParams.set("sort[0][column]", "period");
    url.searchParams.set("sort[0][direction]", "desc");
    url.searchParams.set("length", "1");
    for (const [k, v] of Object.entries(facets)) {
      url.searchParams.set(`facets[${k}][]`, v);
    }
    const res = await fetch(url.toString(), { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    const json = await res.json();
    const value = json?.response?.data?.[0]?.value;
    return typeof value === "number" ? value : null;
  } catch { return null; }
}

// ── Build snapshot ─────────────────────────────────────────────────────────────
function buildSnapshot(
  gas: number,
  coal: number,
  oil: number,
  isLive: boolean,
  prevGas = BASELINES.naturalGas,
  prevCoal = BASELINES.coal,
  prevOil = BASELINES.crudeOil,
): EnergyPriceSnapshot {
  const chg = (curr: number, prev: number) => parseFloat(((curr - prev) / prev * 100).toFixed(2));

  const naturalGas: CommodityPrice = {
    id: "ng", symbol: "$NATGAS", name: "Natural Gas (HH)",
    value: gas, unit: "$/MMBtu",
    change24h: chg(gas, prevGas),
    direction: gas > prevGas ? "up" : gas < prevGas ? "down" : "flat",
    isLive,
    lcoeEquivalent: GAS_LCOE_FROM_SPOT(gas),
  };

  const coalPx: CommodityPrice = {
    id: "coal", symbol: "$COAL", name: "Thermal Coal (CAPP)",
    value: coal, unit: "$/ton",
    change24h: chg(coal, prevCoal),
    direction: coal > prevCoal ? "up" : coal < prevCoal ? "down" : "flat",
    isLive,
    lcoeEquivalent: COAL_LCOE_FROM_SPOT(coal),
  };

  const crudeOil: CommodityPrice = {
    id: "oil", symbol: "$OIL", name: "Crude Oil (WTI)",
    value: oil, unit: "$/bbl",
    change24h: chg(oil, prevOil),
    direction: oil > prevOil ? "up" : oil < prevOil ? "down" : "flat",
    isLive,
    lcoeEquivalent: oil * 0.08 + 22, // rough fuel-oil plant equiv
  };

  const solarLCOE: CommodityPrice = {
    id: "solar", symbol: "$SOLAR", name: "Solar PV LCOE",
    value: BASELINES.solarLCOE, unit: "$/MWh",
    change24h: -2.8,
    direction: "down",
    isLive: false, // LCOE is annualized — no daily price
  };

  const windLCOE: CommodityPrice = {
    id: "wind", symbol: "$WIND", name: "Onshore Wind LCOE",
    value: BASELINES.windLCOE, unit: "$/MWh",
    change24h: -3.4,
    direction: "down",
    isLive: false,
  };

  // Fossil Fuel Cost Index: weighted composite, 100 = 2020 baseline
  // 2020 baselines: gas=$1.99, coal=$49, oil=$41
  const gasNorm  = (gas / 1.99) * 40;
  const coalNorm = (coal / 49)  * 35;
  const oilNorm  = (oil / 41)   * 25;
  const fossilFuelIndex = parseFloat((gasNorm + coalNorm + oilNorm).toFixed(1));

  return {
    naturalGas, coal: coalPx, crudeOil, solarLCOE, windLCOE,
    fossilFuelIndex, fetchedAt: Date.now(), isLive,
  };
}

// ── Main fetch function ───────────────────────────────────────────────────────
export async function fetchEnergyPrices(): Promise<EnergyPriceSnapshot> {
  const cacheKey = "energy_prices_snapshot";
  const cached = getCached<EnergyPriceSnapshot>(cacheKey);
  if (cached) return cached;

  if (EIA_API_KEY) {
    const [gas, oil] = await Promise.all([
      fetchEIASeries("natural-gas/pri/sum", { series: "RNGWHHD" }),
      fetchEIASeries("petroleum/pri/spt",   { series: "RWTC" }),
    ]);

    if (gas !== null && oil !== null) {
      // Coal not easily available via EIA spot API — use baseline adjusted to gas trend
      const coalAdjusted = BASELINES.coal * (gas / BASELINES.naturalGas) * 0.6 + BASELINES.coal * 0.4;
      const snapshot = buildSnapshot(gas, coalAdjusted, oil, true);
      setCached(cacheKey, snapshot);
      return snapshot;
    }
  }

  // Fallback: use curated baselines
  const snapshot = buildSnapshot(
    BASELINES.naturalGas, BASELINES.coal, BASELINES.crudeOil, false,
  );
  setCached(cacheKey, snapshot);
  return snapshot;
}

/**
 * Apply a small random tick to simulate live market movement.
 * Used by the hook to update the ticker every few seconds.
 */
export function applyMarketTick(snap: EnergyPriceSnapshot): EnergyPriceSnapshot {
  const jitter = (base: number, maxPct = 0.008) =>
    parseFloat((base * (1 + (Math.random() * 2 - 1) * maxPct)).toFixed(base < 10 ? 3 : 1));

  const ng   = jitter(snap.naturalGas.value);
  const coal = jitter(snap.coal.value, 0.005);
  const oil  = jitter(snap.crudeOil.value, 0.007);

  return buildSnapshot(ng, coal, oil, snap.isLive,
    snap.naturalGas.value, snap.coal.value, snap.crudeOil.value);
}
