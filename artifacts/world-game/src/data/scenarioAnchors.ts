/**
 * scenarioAnchors.ts
 * Maps each preset scenario to one or more geographic "anchor" points.
 * The geolocation hook uses Haversine distance to find the nearest anchor
 * within 500 km and suggests that scenario to the user.
 *
 * Coordinates are only ever used locally in the browser — they are never
 * stored or sent to any server.
 */

export interface ScenarioAnchor {
  scenarioId: string;
  /** Short region name used in the UI suggestion tag */
  regionName: string;
  regionNameKm: string;
  regionNameFr: string;
  regionNameDe: string;
  regionNameZh: string;
  regionNameEs: string;
  regionNameHi: string;
  /** Anchor latitude (decimal degrees) */
  lat: number;
  /** Anchor longitude (decimal degrees) */
  lon: number;
  /** Search radius in km — anything closer than this triggers the suggestion */
  radiusKm: number;
}

export const SCENARIO_ANCHORS: ScenarioAnchor[] = [
  // ── Southeast Asia / Mekong Delta ──────────────────────────────────────────
  // Vertical Farming directly addresses the food-water nexus of the Mekong basin
  {
    scenarioId: "vertical-farming",
    regionName: "Mekong Delta, SE Asia",
    regionNameKm: "ដីសណ្ដទន្លេមេគង្គ",
    regionNameFr: "Delta du Mékong",
    regionNameDe: "Mekong-Delta",
    regionNameZh: "湄公河三角洲",
    regionNameEs: "Delta del Mekong",
    regionNameHi: "मेकांग डेल्टा",
    lat: 10.7,
    lon: 105.1,
    radiusKm: 1200, // covers Vietnam, Cambodia, Thailand, Laos
  },

  // ── Middle East & North Africa ─────────────────────────────────────────────
  // Ocean Desalination is the defining challenge for MENA water scarcity
  {
    scenarioId: "ocean-desalination",
    regionName: "Middle East & North Africa",
    regionNameKm: "មជ្ឈិមបូព៌ា និងអាហ្វ្រិកខាងជើង",
    regionNameFr: "Moyen-Orient & Afrique du Nord",
    regionNameDe: "Naher Osten & Nordafrika",
    regionNameZh: "中东与北非",
    regionNameEs: "Oriente Medio y Norte de África",
    regionNameHi: "मध्य पूर्व और उत्तरी अफ्रीका",
    lat: 24.0,
    lon: 45.0,
    radiusKm: 3000,
  },

  // ── Sub-Saharan Africa ────────────────────────────────────────────────────
  // Wireless Energy tackles the continent's energy-access deficit at its root
  {
    scenarioId: "wireless-energy",
    regionName: "Sub-Saharan Africa",
    regionNameKm: "អាហ្វ្រិកខាងក្រោមសាហារ៉ា",
    regionNameFr: "Afrique subsaharienne",
    regionNameDe: "Subsaharisches Afrika",
    regionNameZh: "撒哈拉以南非洲",
    regionNameEs: "África Subsahariana",
    regionNameHi: "उप-सहारा अफ्रीका",
    lat: 1.0,
    lon: 20.0,
    radiusKm: 4000,
  },

  // ── South Asia ────────────────────────────────────────────────────────────
  // Universal Connectivity addresses the digital divide across the subcontinent
  {
    scenarioId: "universal-connectivity",
    regionName: "South Asia",
    regionNameKm: "អាស៊ីខាងត្បូង",
    regionNameFr: "Asie du Sud",
    regionNameDe: "Südasien",
    regionNameZh: "南亚",
    regionNameEs: "Asia del Sur",
    regionNameHi: "दक्षिण एशिया",
    lat: 20.0,
    lon: 77.0,
    radiusKm: 2500,
  },

  // ── Central & Western Europe ──────────────────────────────────────────────
  // Global Disarmament reflects Europe's position as a NATO/arms-treaty hub
  {
    scenarioId: "global-disarmament",
    regionName: "Central Europe",
    regionNameKm: "អឺរ៉ុបកណ្ដាល",
    regionNameFr: "Europe Centrale",
    regionNameDe: "Mitteleuropa",
    regionNameZh: "中欧",
    regionNameEs: "Europa Central",
    regionNameHi: "मध्य यूरोप",
    lat: 50.0,
    lon: 10.0,
    radiusKm: 2000,
  },

  // ── North America ─────────────────────────────────────────────────────────
  // Fusion Breakthrough — North America leads in fusion research (ITER, NIF)
  {
    scenarioId: "fusion-breakthrough",
    regionName: "North America",
    regionNameKm: "អាមេរិកខាងជើង",
    regionNameFr: "Amérique du Nord",
    regionNameDe: "Nordamerika",
    regionNameZh: "北美洲",
    regionNameEs: "América del Norte",
    regionNameHi: "उत्तरी अमेरिका",
    lat: 42.0,
    lon: -95.0,
    radiusKm: 3500,
  },

  // ── Latin America ─────────────────────────────────────────────────────────
  // Pandemic Prevention — Brazil/Colombia serve as biodiversity-rich hotspots
  {
    scenarioId: "pandemic-prevention",
    regionName: "Latin America",
    regionNameKm: "អាមេរិកឡាទីន",
    regionNameFr: "Amérique Latine",
    regionNameDe: "Lateinamerika",
    regionNameZh: "拉丁美洲",
    regionNameEs: "América Latina",
    regionNameHi: "लैटिन अमेरिका",
    lat: -10.0,
    lon: -55.0,
    radiusKm: 5000,
  },

  // ── East Asia ────────────────────────────────────────────────────────────
  // Vertical farming innovation is driven by Japan, South Korea, China
  {
    scenarioId: "vertical-farming",
    regionName: "East Asia",
    regionNameKm: "អាស៊ីបូព៌ា",
    regionNameFr: "Asie de l'Est",
    regionNameDe: "Ostasien",
    regionNameZh: "东亚",
    regionNameEs: "Asia Oriental",
    regionNameHi: "पूर्वी एशिया",
    lat: 35.0,
    lon: 117.0,
    radiusKm: 2000,
  },
];

// ── Haversine distance ────────────────────────────────────────────────────────

const R_KM = 6371; // Earth radius in km

export function haversineKm(
  lat1: number, lon1: number,
  lat2: number, lon2: number,
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R_KM * 2 * Math.asin(Math.sqrt(a));
}

// ── Nearest anchor finder ────────────────────────────────────────────────────

export interface GeoMatch {
  anchor: ScenarioAnchor;
  distanceKm: number;
}

/**
 * Returns the nearest anchor within its own radiusKm, or null if no anchor
 * is close enough.  Multiple anchors for the same scenarioId are resolved to
 * the closest one.
 *
 * Coordinates stay local — this function is pure and calls no network APIs.
 */
export function findNearestAnchor(
  lat: number,
  lon: number,
): GeoMatch | null {
  let best: GeoMatch | null = null;

  for (const anchor of SCENARIO_ANCHORS) {
    const d = haversineKm(lat, lon, anchor.lat, anchor.lon);
    if (d <= anchor.radiusKm) {
      if (!best || d < best.distanceKm) {
        best = { anchor, distanceKm: d };
      }
    }
  }

  return best;
}
