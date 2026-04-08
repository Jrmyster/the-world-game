import Papa from "papaparse";
import type { VitalSigns } from "./worldGameData";

export interface ParsedRow {
  [key: string]: string | number;
}

export interface ParsedCSV {
  headers: string[];
  rows: ParsedRow[];
  rowCount: number;
}

export interface ColumnMapping {
  energy: string | null;
  food: string | null;
  water: string | null;
  education: string | null;
  health: string | null;
  biodiversity: string | null;
  yearColumn: string | null;
  countryColumn: string | null;
}

export interface ImportedVitals {
  vitals: Partial<VitalSigns>;
  source: string;
  year: number | null;
  rowsUsed: number;
}

// Heuristic keyword matching for auto-detecting column purposes
const KEYWORD_MAP: Record<keyof ColumnMapping, string[]> = {
  energy: [
    "energy", "electricity", "renewable", "solar", "wind", "power",
    "access to electricity", "clean fuel", "fossil", "co2", "carbon",
    "electric power"
  ],
  food: [
    "food", "caloric", "nutrition", "hunger", "undernourish", "fao",
    "cereal", "prevalence of undernourishment", "food security"
  ],
  water: [
    "water", "sanitation", "drinking", "wash", "h2o", "clean water",
    "improved water", "basic water"
  ],
  education: [
    "education", "literacy", "school", "enrollment", "learning",
    "primary", "secondary", "tertiary", "pisa", "reading", "literate"
  ],
  health: [
    "health", "life expectancy", "mortality", "infant", "physician",
    "hospital", "hdi", "disease", "vaccination", "immunization"
  ],
  biodiversity: [
    "biodiversity", "forest", "species", "ecosystem", "habitat",
    "deforestation", "protected area", "land", "co2 emission"
  ],
  yearColumn: ["year", "yr", "date", "period", "time"],
  countryColumn: [
    "country", "nation", "region", "area", "economy",
    "country name", "entity"
  ],
};

function scoreHeader(header: string, keywords: string[]): number {
  const h = header.toLowerCase().replace(/[_\-\.]/g, " ");
  return keywords.reduce((score, kw) => {
    if (h.includes(kw.toLowerCase())) return score + (kw.length > 5 ? 3 : 1);
    return score;
  }, 0);
}

export function autoDetectColumns(headers: string[]): ColumnMapping {
  const mapping: ColumnMapping = {
    energy: null,
    food: null,
    water: null,
    education: null,
    health: null,
    biodiversity: null,
    yearColumn: null,
    countryColumn: null,
  };

  const used = new Set<string>();

  for (const [key, keywords] of Object.entries(KEYWORD_MAP) as [keyof ColumnMapping, string[]][]) {
    let bestHeader: string | null = null;
    let bestScore = 0;

    for (const h of headers) {
      if (used.has(h)) continue;
      const score = scoreHeader(h, keywords);
      if (score > bestScore) {
        bestScore = score;
        bestHeader = h;
      }
    }

    if (bestHeader && bestScore > 0) {
      mapping[key] = bestHeader;
      if (key !== "yearColumn" && key !== "countryColumn") {
        used.add(bestHeader);
      }
    }
  }

  return mapping;
}

export function parseCSV(file: File): Promise<ParsedCSV> {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
      complete: (results) => {
        if (results.errors.length > 0 && results.data.length === 0) {
          reject(new Error(results.errors[0]?.message || "Parse error"));
          return;
        }
        const rows = results.data as ParsedRow[];
        const headers = results.meta.fields || [];
        resolve({ headers, rows, rowCount: rows.length });
      },
      error: (err) => reject(new Error(err.message)),
    });
  });
}

function toNumber(val: unknown): number | null {
  if (val === null || val === undefined || val === "") return null;
  const n = Number(val);
  return isNaN(n) ? null : n;
}

function normalizeToPercent(values: number[], header: string): number[] {
  const h = header.toLowerCase();

  // Already clearly a percentage if max <= 100 and min >= 0
  const max = Math.max(...values);
  const min = Math.min(...values);

  if (max <= 100 && min >= 0) return values;

  // Could be a count or index — normalize 0–100
  if (max > 100) {
    return values.map((v) => Math.min(100, (v / max) * 100));
  }

  return values;
}

export function extractVitals(
  parsed: ParsedCSV,
  mapping: ColumnMapping,
  selectedYear: number | null
): ImportedVitals {
  let rows = parsed.rows;

  // Filter by year if yearColumn is set and selectedYear is provided
  if (mapping.yearColumn && selectedYear !== null) {
    rows = rows.filter((r) => {
      const y = toNumber(r[mapping.yearColumn!]);
      return y === selectedYear;
    });
  }

  if (rows.length === 0) rows = parsed.rows; // fallback: use all rows

  const vitals: Partial<VitalSigns> = {};

  const vitalKeys: (keyof VitalSigns)[] = [
    "energy", "food", "water", "education", "health", "biodiversity"
  ];

  for (const key of vitalKeys) {
    const col = mapping[key as keyof ColumnMapping] as string | null;
    if (!col) continue;

    const nums = rows
      .map((r) => toNumber(r[col]))
      .filter((n): n is number => n !== null);

    if (nums.length === 0) continue;

    const normalized = normalizeToPercent(nums, col);
    const avg = normalized.reduce((s, v) => s + v, 0) / normalized.length;
    vitals[key] = Math.min(100, Math.max(0, avg));
  }

  // Detect year from data
  let detectedYear: number | null = selectedYear;
  if (!detectedYear && mapping.yearColumn) {
    const years = parsed.rows
      .map((r) => toNumber(r[mapping.yearColumn!]))
      .filter((n): n is number => n !== null && n > 1900 && n < 2100);
    if (years.length > 0) {
      detectedYear = Math.max(...years);
    }
  }

  return {
    vitals,
    source: "CSV Import",
    year: detectedYear,
    rowsUsed: rows.length,
  };
}

export function getAvailableYears(parsed: ParsedCSV, yearColumn: string): number[] {
  const yearSet = new Set<number>();
  for (const row of parsed.rows) {
    const y = toNumber(row[yearColumn]);
    if (y && y > 1900 && y < 2100) yearSet.add(y);
  }
  return Array.from(yearSet).sort((a, b) => b - a);
}

// Example templates to help users format their CSV
export const CSV_TEMPLATES = [
  {
    name: "World Bank — Access to Electricity",
    description: "World Development Indicators format",
    url: "https://data.worldbank.org/indicator/EG.ELC.ACCS.ZS",
    expectedColumns: ["Country Name", "2022", "2021", "2020"],
    mappingHint: "Use the year column as the energy value",
  },
  {
    name: "UN HDR — Human Development Index",
    description: "UNDP Human Development Report data",
    url: "https://hdr.undp.org/data-center/documentation-and-downloads",
    expectedColumns: ["Country", "HDI Rank", "Human Development Index", "Life expectancy", "Expected years of schooling"],
    mappingHint: "Maps to Health, Education, and overall HDI",
  },
  {
    name: "WHO — Water and Sanitation",
    description: "WHO/UNICEF Joint Monitoring Programme",
    url: "https://washdata.org/data",
    expectedColumns: ["Country", "Year", "Safely managed water (%)"],
    mappingHint: "Maps to Clean Water vital sign",
  },
  {
    name: "FAO — Prevalence of Undernourishment",
    description: "FAO Food Security Indicators",
    url: "https://www.fao.org/faostat/en/#data/FS",
    expectedColumns: ["Area", "Year", "Value"],
    mappingHint: "Maps to Food Security vital sign",
  },
  {
    name: "Simple Custom Format",
    description: "Your own CSV with any column names",
    url: null,
    expectedColumns: ["year", "energy", "food", "water", "education", "health", "biodiversity"],
    mappingHint: "Name columns to match vital sign categories for auto-detection",
  },
];

export const SAMPLE_CSV = `year,country,energy_access_pct,food_security_pct,clean_water_pct,literacy_rate,health_index,biodiversity_index
2023,World,91,74,74,87,69,52
2022,World,90,73,73,86,68,53
2021,World,89,72,72,86,67,54
2020,World,88,70,71,85,66,55
`;
