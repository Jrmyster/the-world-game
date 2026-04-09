/**
 * NASA POWER API — Surface meteorology & solar energy
 * https://power.larc.nasa.gov/
 * No API key required.
 *
 * Uses the /climatology endpoint which returns long-term annual averages
 * and has broader CORS support than the point-in-time endpoints.
 */

const POWER_BASE = "https://power.larc.nasa.gov/api/temporal/climatology/point";

export interface RegionalClimate {
  regionId: string;
  lat: number;
  lon: number;
  temperature: number;      // Annual mean T2M °C
  tempAnomaly: number;      // Deviation from pre-industrial baseline
  solarInsolation: number;  // ALLSKY_SFC_SW_DWN kWh/m²/day
  precipitation: number;    // PRECTOTCORR mm/day
  year: number;
  source: "nasa-power" | "fallback";
}

// Pre-industrial temperature baselines per region (°C, ~1850-1900 mean)
const REGION_BASELINES: Record<string, number> = {
  na: 7.8, sa: 20.5, eu: 8.5, af: 22.8, me: 21.5,
  sa2: 23.5, ea: 11.8, sea: 26.0, oc: 17.5,
};

// ERA5-derived fallbacks
const REGION_FALLBACKS: Record<string, Omit<RegionalClimate, "regionId" | "lat" | "lon" | "tempAnomaly" | "source">> = {
  na:  { temperature: 9.6,  solarInsolation: 4.3, precipitation: 2.1, year: 2023 },
  sa:  { temperature: 22.1, solarInsolation: 5.1, precipitation: 4.8, year: 2023 },
  eu:  { temperature: 10.4, solarInsolation: 3.2, precipitation: 1.9, year: 2023 },
  af:  { temperature: 25.2, solarInsolation: 6.1, precipitation: 2.4, year: 2023 },
  me:  { temperature: 24.1, solarInsolation: 6.5, precipitation: 0.5, year: 2023 },
  sa2: { temperature: 25.8, solarInsolation: 5.4, precipitation: 3.2, year: 2023 },
  ea:  { temperature: 13.5, solarInsolation: 4.1, precipitation: 1.8, year: 2023 },
  sea: { temperature: 27.8, solarInsolation: 5.6, precipitation: 6.2, year: 2023 },
  oc:  { temperature: 20.1, solarInsolation: 5.8, precipitation: 1.3, year: 2023 },
};

// Cache helpers (24-hour TTL)
const CACHE_TTL = 24 * 60 * 60 * 1000;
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

// Shared fetch using the climatology endpoint (returns ANN = annual average)
async function fetchClimatology(lat: number, lon: number): Promise<{
  temperature: number; precipitation: number; solarInsolation: number;
} | null> {
  const url = new URL(POWER_BASE);
  url.searchParams.set("parameters", "T2M,PRECTOTCORR,ALLSKY_SFC_SW_DWN");
  url.searchParams.set("community", "RE");
  url.searchParams.set("longitude", String(parseFloat(lon.toFixed(3))));
  url.searchParams.set("latitude",  String(parseFloat(lat.toFixed(3))));
  url.searchParams.set("format", "JSON");

  const res = await fetch(url.toString(), { signal: AbortSignal.timeout(12000) });
  if (!res.ok) throw new Error(`NASA POWER ${res.status}`);

  const json = await res.json();
  const params = json?.properties?.parameter;
  if (!params) throw new Error("Unexpected NASA POWER shape");

  return {
    temperature:     params.T2M?.ANN               ?? params.T2M?.["2023"]               ?? null,
    precipitation:   params.PRECTOTCORR?.ANN        ?? params.PRECTOTCORR?.["2023"]        ?? null,
    solarInsolation: params.ALLSKY_SFC_SW_DWN?.ANN  ?? params.ALLSKY_SFC_SW_DWN?.["2023"] ?? null,
  };
}

export async function fetchRegionalClimate(
  regionId: string,
  lat: number,
  lon: number,
): Promise<RegionalClimate> {
  const cacheKey = `nasa_clim_${regionId}`;
  const cached = getCached<RegionalClimate>(cacheKey);
  if (cached) return cached;

  const baseline = REGION_BASELINES[regionId] ?? 14.0;

  try {
    const data = await fetchClimatology(lat, lon);
    if (!data || data.temperature == null) throw new Error("Missing data");

    const result: RegionalClimate = {
      regionId, lat, lon,
      year: 2023,
      source: "nasa-power",
      temperature:     parseFloat(data.temperature.toFixed(1)),
      precipitation:   parseFloat(data.precipitation.toFixed(2)),
      solarInsolation: parseFloat(data.solarInsolation.toFixed(2)),
      tempAnomaly:     parseFloat((data.temperature - baseline).toFixed(2)),
    };
    setCached(cacheKey, result);
    return result;
  } catch {
    const fb = REGION_FALLBACKS[regionId];
    const result: RegionalClimate = {
      regionId, lat, lon,
      year: fb?.year ?? 2023,
      source: "fallback",
      temperature:     fb?.temperature     ?? baseline + 1.4,
      solarInsolation: fb?.solarInsolation ?? 4.5,
      precipitation:   fb?.precipitation   ?? 2.5,
      tempAnomaly:     parseFloat(((fb?.temperature ?? baseline + 1.4) - baseline).toFixed(2)),
    };
    setCached(cacheKey, result);
    return result;
  }
}

export async function fetchPointClimate(lat: number, lon: number): Promise<RegionalClimate | null> {
  const cacheKey = `nasa_pt_${lat.toFixed(2)}_${lon.toFixed(2)}`;
  const cached = getCached<RegionalClimate>(cacheKey);
  if (cached) return cached;

  try {
    const data = await fetchClimatology(lat, lon);
    if (!data || data.temperature == null) throw new Error("Missing data");

    const baseline = 14.0;
    const result: RegionalClimate = {
      regionId: "point", lat, lon,
      year: 2023,
      source: "nasa-power",
      temperature:     parseFloat(data.temperature.toFixed(1)),
      precipitation:   parseFloat(data.precipitation.toFixed(2)),
      solarInsolation: parseFloat(data.solarInsolation.toFixed(2)),
      tempAnomaly:     parseFloat((data.temperature - baseline).toFixed(2)),
    };
    setCached(cacheKey, result);
    return result;
  } catch {
    return null;
  }
}
