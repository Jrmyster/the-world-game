/**
 * Keyless air quality + geocoding via Open-Meteo (no API key required).
 * Geocoding:   https://geocoding-api.open-meteo.com/v1/search
 * Air Quality: https://air-quality-api.open-meteo.com/v1/air-quality
 */

const GEO_BASE = "https://geocoding-api.open-meteo.com/v1";
const AQ_BASE  = "https://air-quality-api.open-meteo.com/v1";

// Always live — Open-Meteo requires no key
export const HAS_LIVE_AIR = true;

export interface AirQualityData {
  aqi: number;       // 1–5 scale (Good → Very Poor)
  aqiLabel: string;
  aqiColor: string;
  usAqi: number;     // Raw US EPA AQI 0–500 (from Open-Meteo)
  co: number;        // µg/m³ (estimated from scale)
  no2: number;
  pm25: number;
  pm10: number;
  o3: number;
  so2: number;
  lat: number;
  lon: number;
  isMock: boolean;
}

export interface GeocodedCity {
  name: string;
  country: string;
  state?: string;
  lat: number;
  lon: number;
}

const AQI_META: Record<number, { label: string; color: string }> = {
  1: { label: "Good",      color: "hsl(140, 80%, 50%)" },
  2: { label: "Fair",      color: "hsl(80, 80%, 50%)"  },
  3: { label: "Moderate",  color: "hsl(38, 95%, 55%)"  },
  4: { label: "Poor",      color: "hsl(15, 90%, 55%)"  },
  5: { label: "Very Poor", color: "hsl(0, 80%, 50%)"   },
};

// Map US EPA AQI (0–500) to 1–5 scale
function usAqiToScale(usAqi: number): number {
  if (usAqi <= 50)  return 1;
  if (usAqi <= 100) return 2;
  if (usAqi <= 150) return 3;
  if (usAqi <= 200) return 4;
  return 5;
}

// Regional mock AQI — kept for map overlay coloring (no live fetch per-region)
const REGION_MOCK_AQI: Record<string, { aqi: number; usAqi: number; co: number; no2: number; pm25: number; pm10: number; o3: number; so2: number }> = {
  na:  { aqi: 2, usAqi: 42,  co: 280,  no2: 28,  pm25: 9.5,  pm10: 20,  o3: 68,  so2: 5  },
  sa:  { aqi: 2, usAqi: 55,  co: 320,  no2: 22,  pm25: 11.2, pm10: 25,  o3: 55,  so2: 8  },
  eu:  { aqi: 2, usAqi: 48,  co: 260,  no2: 32,  pm25: 12.0, pm10: 22,  o3: 72,  so2: 6  },
  af:  { aqi: 3, usAqi: 110, co: 550,  no2: 18,  pm25: 22.4, pm10: 55,  o3: 45,  so2: 12 },
  me:  { aqi: 3, usAqi: 130, co: 480,  no2: 38,  pm25: 28.1, pm10: 80,  o3: 62,  so2: 18 },
  sa2: { aqi: 5, usAqi: 210, co: 1200, no2: 48,  pm25: 65.2, pm10: 110, o3: 52,  so2: 22 },
  ea:  { aqi: 4, usAqi: 165, co: 850,  no2: 55,  pm25: 42.8, pm10: 85,  o3: 60,  so2: 32 },
  sea: { aqi: 3, usAqi: 105, co: 620,  no2: 35,  pm25: 18.5, pm10: 45,  o3: 48,  so2: 14 },
  oc:  { aqi: 1, usAqi: 18,  co: 180,  no2: 10,  pm25: 4.2,  pm10: 10,  o3: 50,  so2: 2  },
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

export function getMockAirQuality(regionId: string, lat: number, lon: number): AirQualityData {
  const mock = REGION_MOCK_AQI[regionId] ?? REGION_MOCK_AQI.af;
  const meta = AQI_META[mock.aqi] ?? AQI_META[3];
  return { ...mock, lat, lon, isMock: true, aqiLabel: meta.label, aqiColor: meta.color };
}

export async function fetchAirQuality(lat: number, lon: number): Promise<AirQualityData> {
  const cacheKey = `om_air_${lat.toFixed(2)}_${lon.toFixed(2)}`;
  const cached = getCached<AirQualityData>(cacheKey);
  if (cached) return cached;

  try {
    const url = `${AQ_BASE}/air-quality?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}&current=us_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,ozone,sulphur_dioxide`;
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`Open-Meteo AQ ${res.status}`);
    const json = await res.json();
    const cur = json.current ?? {};
    const usAqi = cur.us_aqi ?? 50;
    const scale = usAqiToScale(usAqi);
    const meta  = AQI_META[scale];

    const result: AirQualityData = {
      aqi:      scale,
      aqiLabel: meta.label,
      aqiColor: meta.color,
      usAqi,
      co:   (cur.carbon_monoxide   ?? 0) * 1000,
      no2:   cur.nitrogen_dioxide  ?? 0,
      pm25:  cur.pm2_5             ?? 0,
      pm10:  cur.pm10              ?? 0,
      o3:    cur.ozone             ?? 0,
      so2:   cur.sulphur_dioxide   ?? 0,
      lat, lon,
      isMock: false,
    };
    setCached(cacheKey, result);
    return result;
  } catch {
    const fallback = getMockAirQuality("af", lat, lon);
    return fallback;
  }
}

export async function geocodeCity(query: string): Promise<GeocodedCity | null> {
  const cacheKey = `om_geo_${query.toLowerCase().replace(/\s+/g, "_")}`;
  const cached = getCached<GeocodedCity>(cacheKey);
  if (cached) return cached;

  try {
    const url = `${GEO_BASE}/search?name=${encodeURIComponent(query.trim())}&count=1&language=en&format=json`;
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`Open-Meteo geo ${res.status}`);
    const json = await res.json();
    if (!json.results?.length) return null;
    const r = json.results[0];
    const result: GeocodedCity = {
      name:    r.name,
      country: r.country_code ?? r.country ?? "",
      state:   r.admin1,
      lat:     r.latitude,
      lon:     r.longitude,
    };
    setCached(cacheKey, result);
    return result;
  } catch { return null; }
}
