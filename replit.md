# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### World Game (`artifacts/world-game`)

A modern replica of Buckminster Fuller's "World Game" — a mission-control-style web application for managing global resources to meet the needs of 100% of humanity.

**Features:**
- Interactive world map (D3.js + Natural Earth projection) with heatmap overlays: Population, Energy, Water, Food, Temperature, Air Quality
- Global Vital Signs dashboard: Clean Energy, Food Security, Clean Water, Education, Health, Biodiversity
- Resource Allocation Engine: 7 sliders (Renewable Energy, Food Distribution, Water Infrastructure, Education, Healthcare, Disarmament Fund, R&D/Ephemeralization)
- Trends Engine: Recharts line charts showing 2026–2050 simulation projections
- Fuller Principles panel: Spaceship Earth, Ephemeralization, Synergy, Design Science — each with a live score
- Simulation: Play/Pause/Reset with configurable speed (0.5×–4×)
- Synergy mechanics: improving education boosts health & food; energy improvements boost water; disarmament boosts biodiversity
- Fuller's "Ephemeralization" R&D multiplier amplifies all other investments
- Climate Data Integration: NASA POWER (free, no key) + OpenWeatherMap AQI; 24hr localStorage cache
- Energy Economics Panel: IRENA/Ember LCOE convergence chart, EIA spot prices (3.5s ticker), carbon tax toggle (+30%)
- **Mekong Deep-Dive Mode** (Framer Motion transition from global view):
  - MRC-style river gauge stations: Stung Treng, Kratie, Kompong Cham
  - River Health gauge (animated bars, flood/drought risk %, seasonal trend)
  - Tonle Sap Lake state (flood extent, fish biomass, area)
  - Annual hydrograph chart (Recharts AreaChart)
  - Rice production correlation (wet/dry/floating rice yield vs. water level)
  - Kampong Chhnang local stats: water level, soil moisture, literacy, potable water, illness rate
  - Bilingual EN/ខ្មែរ (Khmer) toggle for all labels and tooltips
  - "Bio-Sand Water Filter" intervention button: +8% potable water, -12% illness
  - SVG map of Cambodia with Mekong River, Tonle Sap, station markers, Phnom Penh
- **River System Template Mode** (accessible via TEMPLATE button inside deep-dive):
  - `riverTemplates.ts` defines `RiverTemplate` type and 5 built-in presets: Mekong (Cambodia), Nile (Egypt/Sudan), Ganges (India), Amazon (Brazil), Rhine (Germany)
  - Generic simulation engine: `getTemplateStationReadings`, `getTemplateWaterBodyState`, `getTemplateHydrograph`, `correlateYield` — all parameterised on `RiverTemplate`
  - `TemplateSelector.tsx`: modal with color-coded preset cards + expandable custom editor form (2–4 stations with lat/lon/thresholds, optional water body, optional local community stats); saves to localStorage
  - `MekongMap.tsx` fully genericized: dynamic `toSVG` projection from `template.bbox`, renders any `riverPath`, optional `countryOutline`, optional water body ellipse, optional tributary, graticule lines — works for any river worldwide
  - Switching templates resets the filter intervention and Khmer bilingual mode (only active for Mekong)
- **Synergetic Multiplier Effect Engine** (SYNERGY ENGINE tab / status bar button):
  - `synergyEngine.ts`: `InvestmentDefinition`, `ActiveInvestment`, `CrossSectorCombo`, `SynergyState`
  - 6-program Investment Catalog (200-pt innovation budget): Bilingual Literacy, Renewable Energy, Universal Healthcare, Precision Agriculture, Water Networks, Open-Source R&D
  - **Delay Queue**: each investment grants immediate boosts; delayed bundles fire automatically at `investedYear + delayYears` as simulation advances
  - **Bilingual Literacy Program** (School Connect Cambodia): +5 Education immediate; delayed 5y: +10 Health (Medical Literacy), +10 Education (Workforce Participation), +8 Energy (−15% Tech Adoption Barrier)
  - **4 Cross-Sector Combos** unlock when specific investment pairs/triples coexist: Tech Leapfrog (Literacy+Renewables), Healthy Learning (Literacy+Healthcare), Water-Energy Nexus (Renewables+Water), Ephemeralization Cascade (Literacy+Renewables+R&D)
  - **Tipping Point meter** (0–100): each investment +12 pts; each active combo adds its `tippingBonus`; reaching 100 triggers global Ephemeralization Cascade (+8 across all 6 vital signs)
  - All boosts overlay on top of the base simulation vitals in `boostedVitals` (displayed in VitalSignsPanel); base TrendsEngine timeline unchanged
  - `SynergyPanel.tsx`: 3-column HUD (Catalog | Effects Timeline | Cross-Sector Combos + Tipping Meter) with Framer Motion animated investment cards, pending countdown rows, combo badges

**Tech stack:**
- React + Vite + TypeScript
- Tailwind CSS v4
- D3.js + topojson-client for world map
- Recharts for timeline charts
- Lucide React for icons
- Dark mission control aesthetic: neon cyan (#00C8D2) + amber (#FFB800) on near-black background

**Aesthetic:** "Scientific Humanism" — 1960s/70s futuristic mission control center with scan-line overlay, HUD typography (monospace + uppercase), and glowing neon data overlays.
