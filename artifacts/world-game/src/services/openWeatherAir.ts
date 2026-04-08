/**
 * OpenWeatherMap Air Pollution API
 * https://openweathermap.org/api/air-pollution
 * Requires API key (VITE_OPENWEATHER_API_KEY).
 * Falls back to realistic regional mock data if key is absent.
 */

const OWM_BASE = "https://api.openweathermap.org/data/2.5";
const GEO_BASE = "https://api.openweathermap.org/geo/1.0";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY ?? "";
export const HAS_LIVE_AIR = !!API_KEY;

export interface AirQualityData {
  aqi: number;          // 1-5: 1=Good, 2=Fair, 3=Moderate, 4=Poor, 5=Very Poor
  aqiLabel: string;
  aqiColor: string;
  co: number;           // µg/m³
  no2: number;          // µg/m³
  pm25: number;         // µg/m³
  pm10: number;         // µg/m³
  o3: number;           // µg/m³
  so2: number;          // µg/m³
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

// Regional mock AQI baseline (2023 estimates from WHO / IQAir reports)
const REGION_MOCK_AQI: Record<string, Omit<AirQualityData, "lat" | "lon" | "aqiLabel" | "aqiColor">> = {
  na:  { aqi: 2, co: 280,  no2: 28,  pm25: 9.5,  pm10: 20,  o3: 68,  so2: 5,   isMock: true },
  sa:  { aqi: 2, co: 320,  no2: 22,  pm25: 11.2, pm10: 25,  o3: 55,  so2: 8,   isMock: true },
  eu:  { aqi: 2, co: 260,  no2: 32,  pm25: 12.0, pm10: 22,  o3: 72,  so2: 6,   isMock: true },
  af:  { aqi: 3, co: 550,  no2: 18,  pm25: 22.4, pm10: 55,  o3: 45,  so2: 12,  isMock: true },
  me:  { aqi: 3, co: 480,  no2: 38,  pm25: 28.1, pm10: 80,  o3: 62,  so2: 18,  isMock: true },
  sa2: { aqi: 5, co: 1200, no2: 48,  pm25: 65.2, pm10: 110, o3: 52,  so2: 22,  isMock: true },
  ea:  { aqi: 4, co: 850,  no2: 55,  pm25: 42.8, pm10: 85,  o3: 60,  so2: 32,  isMock: true },
  sea: { aqi: 3, co: 620,  no2: 35,  pm25: 18.5, pm10: 45,  o3: 48,  so2: 14,  isMock: true },
  oc:  { aqi: 1, co: 180,  no2: 10,  pm25: 4.2,  pm10: 10,  o3: 50,  so2: 2,   isMock: true },
};

// ── Cache ─────────────────────────────────────────────────────────────────────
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

function buildAQI(raw: {
  aqi: number; co: number; no2: number; pm25: number; pm10: number; o3: number; so2: number;
}, lat: number, lon: number, isMock: boolean): AirQualityData {
  const meta = AQI_META[raw.aqi] ?? AQI_META[3];
  return { ...raw, lat, lon, isMock, aqiLabel: meta.label, aqiColor: meta.color };
}

// ── Exports ───────────────────────────────────────────────────────────────────
export function getMockAirQuality(regionId: string, lat: number, lon: number): AirQualityData {
  const mock = REGION_MOCK_AQI[regionId] ?? REGION_MOCK_AQI.af;
  return buildAQI(mock, lat, lon, true);
}

export async function fetchAirQuality(lat: number, lon: number): Promise<AirQualityData> {
  const cacheKey = `owm_air_${lat.toFixed(2)}_${lon.toFixed(2)}`;
  const cached = getCached<AirQualityData>(cacheKey);
  if (cached) return cached;

  if (!API_KEY) {
    // Return plausible mock based on latitude (tropics = worse)
    const absLat = Math.abs(lat);
    const aqiGuess = absLat < 30 ? 3 : absLat < 50 ? 2 : 2;
    const result = buildAQI(
      { aqi: aqiGuess, co: 400, no2: 25, pm25: 15, pm10: 30, o3: 55, so2: 8 },
      lat, lon, true,
    );
    return result;
  }

  try {
    const url = `${OWM_BASE}/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`OWM ${res.status}`);

    const json = await res.json();
    const comp = json.list?.[0]?.components ?? {};
    const aqi  = json.list?.[0]?.main?.aqi ?? 3;

    const result = buildAQI(
      {
        aqi,
        co:   comp.co   ?? 400,
        no2:  comp.no2  ?? 25,
        pm25: comp.pm2_5 ?? 15,
        pm10: comp.pm10  ?? 30,
        o3:   comp.o3   ?? 55,
        so2:  comp.so2  ?? 8,
      },
      lat, lon, false,
    );
    setCached(cacheKey, result);
    return result;
  } catch {
    return buildAQI(
      { aqi: 3, co: 400, no2: 25, pm25: 15, pm10: 30, o3: 55, so2: 8 },
      lat, lon, true,
    );
  }
}

export async function geocodeCity(query: string): Promise<GeocodedCity | null> {
  const cacheKey = `owm_geo_${query.toLowerCase().replace(/\s+/g, "_")}`;
  const cached = getCached<GeocodedCity>(cacheKey);
  if (cached) return cached;

  if (!API_KEY) {
    // Offline city table for demo (expanded)
    const DEMO_CITIES: Record<string, GeocodedCity> = {
      "london":         { name: "London",          country: "GB", lat: 51.5074, lon: -0.1278 },
      "new york":       { name: "New York",         country: "US", lat: 40.7128, lon: -74.0060 },
      "tokyo":          { name: "Tokyo",             country: "JP", lat: 35.6762, lon: 139.6503 },
      "beijing":        { name: "Beijing",           country: "CN", lat: 39.9042, lon: 116.4074 },
      "delhi":          { name: "Delhi",             country: "IN", lat: 28.6139, lon: 77.2090 },
      "nairobi":        { name: "Nairobi",           country: "KE", lat: -1.2921, lon: 36.8219 },
      "sao paulo":      { name: "São Paulo",         country: "BR", lat: -23.5505, lon: -46.6333 },
      "sydney":         { name: "Sydney",            country: "AU", lat: -33.8688, lon: 151.2093 },
      "cairo":          { name: "Cairo",             country: "EG", lat: 30.0444, lon: 31.2357 },
      "lagos":          { name: "Lagos",             country: "NG", lat: 6.5244, lon: 3.3792 },
      "dubai":          { name: "Dubai",             country: "AE", lat: 25.2048, lon: 55.2708 },
      "mumbai":         { name: "Mumbai",            country: "IN", lat: 19.0760, lon: 72.8777 },
      "shanghai":       { name: "Shanghai",          country: "CN", lat: 31.2304, lon: 121.4737 },
      "moscow":         { name: "Moscow",            country: "RU", lat: 55.7558, lon: 37.6173 },
      "paris":          { name: "Paris",             country: "FR", lat: 48.8566, lon: 2.3522 },
      "berlin":         { name: "Berlin",            country: "DE", lat: 52.5200, lon: 13.4050 },
      "kampong chhnang":{ name: "Kampong Chhnang",  country: "KH", lat: 12.2503, lon: 104.6678 },
      "dhaka":          { name: "Dhaka",             country: "BD", lat: 23.8103, lon: 90.4125 },
      "karachi":        { name: "Karachi",           country: "PK", lat: 24.8607, lon: 67.0011 },
      "kinshasa":       { name: "Kinshasa",          country: "CD", lat: -4.3317, lon: 15.3141 },
      "buenos aires":   { name: "Buenos Aires",      country: "AR", lat: -34.6037, lon: -58.3816 },
      "jakarta":        { name: "Jakarta",           country: "ID", lat: -6.2088, lon: 106.8456 },
      "istanbul":       { name: "Istanbul",          country: "TR", lat: 41.0082, lon: 28.9784 },
      "los angeles":    { name: "Los Angeles",       country: "US", lat: 34.0522, lon: -118.2437 },
      "chicago":        { name: "Chicago",           country: "US", lat: 41.8781, lon: -87.6298 },
    };
    const match = DEMO_CITIES[query.toLowerCase().trim()];
    return match ?? null;
  }

  try {
    const url = `${GEO_BASE}/direct?q=${encodeURIComponent(query)}&limit=1&appid=${API_KEY}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`OWM geocode ${res.status}`);
    const json = await res.json();
    if (!json.length) return null;
    const { name, country, state, lat, lon } = json[0];
    const result: GeocodedCity = { name, country, state, lat, lon };
    setCached(cacheKey, result);
    return result;
  } catch { return null; }
}
