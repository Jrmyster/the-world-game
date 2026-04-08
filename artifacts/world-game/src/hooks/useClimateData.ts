/**
 * useClimateData — master hook for live climate & air quality data
 * Combines NASA POWER (free) + OpenWeatherMap Air Pollution (optional key)
 * with 24-hour localStorage caching.
 */

import { useState, useEffect, useCallback } from "react";
import { REGIONS } from "@/data/worldGameData";
import { fetchRegionalClimate, fetchPointClimate, type RegionalClimate } from "@/services/nasaPower";
import { fetchAirQuality, geocodeCity, getMockAirQuality, HAS_LIVE_AIR, type AirQualityData, type GeocodedCity } from "@/services/openWeatherAir";

export interface LocationClimateData {
  city: GeocodedCity;
  climate: RegionalClimate | null;
  air: AirQualityData | null;
  loading: boolean;
}

export interface ClimateState {
  /** NASA POWER data per region — available after initial fetch */
  regionalClimate: Record<string, RegionalClimate>;
  /** AQI data per region (mock or live) */
  regionalAir: Record<string, AirQualityData>;
  /** Currently selected location (from search or map click) */
  selectedLocation: LocationClimateData | null;
  /** True while fetching any regional data */
  loading: boolean;
  /** Non-null if initial fetch failed entirely */
  error: string | null;
  /** Whether live AQI data is available (API key set) */
  hasLiveAir: boolean;
  /** Fetch climate + AQI data for a specific lat/lon */
  fetchLocation: (lat: number, lon: number, label?: string) => Promise<void>;
  /** Search for a city by name */
  searchCity: (query: string) => Promise<GeocodedCity | null>;
  /** Clear selected location */
  clearLocation: () => void;
  /** Global averages derived from regional data */
  globalAverages: {
    temperature: number;
    tempAnomaly: number;
    solarInsolation: number;
    precipitation: number;
  } | null;
}

// Nearest region to a lat/lon (simple Euclidean — good enough for overlay use)
function nearestRegionId(lat: number, lon: number): string {
  let best = REGIONS[0];
  let bestDist = Infinity;
  for (const r of REGIONS) {
    const d = Math.hypot(r.lat - lat, r.lon - lon);
    if (d < bestDist) { bestDist = d; best = r; }
  }
  return best.id;
}

export function useClimateData(): ClimateState {
  const [regionalClimate, setRegionalClimate] = useState<Record<string, RegionalClimate>>({});
  const [regionalAir, setRegionalAir] = useState<Record<string, AirQualityData>>({});
  const [selectedLocation, setSelectedLocation] = useState<LocationClimateData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all regions on mount
  useEffect(() => {
    let cancelled = false;

    async function loadRegions() {
      setLoading(true);
      setError(null);

      try {
        // Fetch in parallel — NASA POWER has generous rate limits
        const climateResults = await Promise.allSettled(
          REGIONS.map((r) => fetchRegionalClimate(r.id, r.lat, r.lon))
        );

        if (cancelled) return;

        const climateMap: Record<string, RegionalClimate> = {};
        const airMap: Record<string, AirQualityData> = {};

        climateResults.forEach((result, i) => {
          const region = REGIONS[i];
          if (result.status === "fulfilled") {
            climateMap[region.id] = result.value;
          }
          // Populate air quality (mock per region — live fetch only on click/search)
          airMap[region.id] = getMockAirQuality(region.id, region.lat, region.lon);
        });

        setRegionalClimate(climateMap);
        setRegionalAir(airMap);
      } catch (err) {
        if (!cancelled) setError("Unable to load climate data. Showing fallback values.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadRegions();
    return () => { cancelled = true; };
  }, []);

  // Global averages (once regional data loaded)
  const globalAverages = (() => {
    const vals = Object.values(regionalClimate);
    if (!vals.length) return null;
    const avg = (fn: (v: RegionalClimate) => number) =>
      parseFloat((vals.reduce((s, v) => s + fn(v), 0) / vals.length).toFixed(2));
    return {
      temperature: avg((v) => v.temperature),
      tempAnomaly: avg((v) => v.tempAnomaly),
      solarInsolation: avg((v) => v.solarInsolation),
      precipitation: avg((v) => v.precipitation),
    };
  })();

  // Fetch live data for a specific point (map click or search result)
  const fetchLocation = useCallback(async (lat: number, lon: number, label?: string) => {
    const tempCity: GeocodedCity = {
      name: label ?? `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? "N" : "S"} ${Math.abs(lon).toFixed(2)}°${lon >= 0 ? "E" : "W"}`,
      country: nearestRegionId(lat, lon).toUpperCase(),
      lat, lon,
    };

    setSelectedLocation({ city: tempCity, climate: null, air: null, loading: true });

    const [climate, air] = await Promise.allSettled([
      fetchPointClimate(lat, lon),
      fetchAirQuality(lat, lon),
    ]);

    setSelectedLocation({
      city: tempCity,
      climate: climate.status === "fulfilled" ? climate.value : null,
      air: air.status === "fulfilled" ? air.value : null,
      loading: false,
    });
  }, []);

  // Geocode a city name then fetch its climate data
  const searchCity = useCallback(async (query: string): Promise<GeocodedCity | null> => {
    if (!query.trim()) return null;

    const geo = await geocodeCity(query);
    if (!geo) return null;

    setSelectedLocation({ city: geo, climate: null, air: null, loading: true });

    const [climate, air] = await Promise.allSettled([
      fetchPointClimate(geo.lat, geo.lon),
      fetchAirQuality(geo.lat, geo.lon),
    ]);

    setSelectedLocation({
      city: geo,
      climate: climate.status === "fulfilled" ? climate.value : null,
      air: air.status === "fulfilled" ? air.value : null,
      loading: false,
    });

    return geo;
  }, []);

  const clearLocation = useCallback(() => setSelectedLocation(null), []);

  return {
    regionalClimate,
    regionalAir,
    selectedLocation,
    loading,
    error,
    hasLiveAir: HAS_LIVE_AIR,
    fetchLocation,
    searchCity,
    clearLocation,
    globalAverages,
  };
}
