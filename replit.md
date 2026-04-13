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
- **Long-scroll layout** (post-overhaul): Sticky HUD header → status badges → 6-vital Power Gauges row → full-width Dymaxion map (62vh) → 2-column resource sliders → analysis tabs → Fuller/Climate panels → 3-column Advisor tri-panel (Bucky | Cohesion | Skeptic) → footer
- Interactive world map (D3.js + Natural Earth projection) with heatmap overlays: Population, Energy, Water, Food, Temperature, Air Quality
- Global Vital Signs: 6 large "Power Gauge" cards (3×2 grid) with 56px numbers, gradient progress bars, threshold markers, and baseline delta
- Resource Allocation Engine: 7 sliders in 2-column grid (Renewable Energy, Food Distribution, Water Infrastructure, Education, Healthcare, Disarmament Fund, R&D/Ephemeralization)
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
- **Design Science Revolution System** (RESEARCH LAB tab / status bar button):
  - `revolutions.ts`: `Revolution`, `UnlockCriterion`, `DiscoveredRevolution`, `checkCriterion`, `isRevolutionUnlockable`, `computeRevolutionBoosts`
  - 6-revolution Catalog (all ephemeralization — extractionDelta ≤ 0 required; any positive delta = Legacy Tech, blocked):
    1. **Reflective Cooling Paint** (Phnom Penh, Cambodia): unlock @ Energy≥35 + Education≥70 → +12 Energy, +5 Water, +4 Biodiversity, +6 Health; −15% extraction
    2. **Global Energy Grid** (Singapore): unlock @ Energy≥50 + Renewables + Open R&D active → +18 Energy, +6 Food, +5 Water; −22% waste
    3. **Bilingual Health Literacy App** (Kampong Chhnang): unlock @ Education≥75 + Health≥55 + Bilingual Literacy active → +14 Health, +10 Education, +5 Food; −18% cost
    4. **Agri-Ephemeralization** (Mekong Delta): unlock @ Food≥60 + Water≥55 + Precision Agri active → +15 Food, +8 Water, +10 Biodiversity, +4 Energy; −80% water use
    5. **Open-Source Medical Protocols** (Geneva): unlock @ Health≥60 + Education≥65 + Open R&D active → +16 Health, +8 Education, +4 Food; −10% pharma demand
    6. **Living Building Standard** (Seattle): unlock @ Energy≥55 + Water≥60 + Cool Paint discovered → +14 Energy, +10 Water, +7 Biodiversity; −60% embodied carbon
  - Unlock criteria types: `vital_gte`, `investment_active`, `year_gte`, `revolution_active` (chaining)
  - Discovery boosts overlay on top of synergy boosts in `boostedVitals`; reflected immediately in VitalSignsPanel
  - `ResearchLab.tsx`: discovery cards with criteria progress (green checkmarks), DISCOVER button glows when unlockable, efficiency ledger (cumulative extraction reduction), Fuller quote
  - **Ripple Effect**: on each discovery, `RipplePoint` ({lat, lon, color, triggeredAt}) added to `activeRipples`; WorldMap renders a 3-ring expanding SVG overlay using `projectionRef` (geoNaturalEarth1 projection) with CSS keyframe animations (`dsr-ring-1/2/3`, `dsr-dot`); ripple auto-clears after 6 seconds

- **Post-Scarcity Sandbox Mode** (new):
  - Unlocked when planetary vitals average ≥ 95% OR via secret toggle in the MENU overlay
  - Gold/violet theme swap in `ResourceAllocator`; ∞ budget display; "POST-SCARCITY ERA" shimmer banner
  - 3 Future Tech sliders: Orbital Energy Rings, Molecular Reassembly, Global Telepathic Education
  - `src/data/sandboxMode.ts`: `SandboxAllocation` type, `DEFAULT_SANDBOX_ALLOCATION`, `computeSandboxBoosts()`, `SANDBOX_THEME`, `SANDBOX_SLIDER_CONFIG`, `SANDBOX_UNLOCK_THRESHOLD = 95`
  - `finalVitals` memo in `WorldGamePage.tsx` applies sandbox boosts on top of `singularityBoostedVitals`; game-over suppressed in sandbox mode
  - Toggle persisted to localStorage (`wg_sandbox`); auto-unlock sets `sandboxAvailable` state without forcing mode on
- **Geolocation Scenario Suggestion** (new):
  - `src/data/scenarioAnchors.ts`: 8 regional geo-anchors with Haversine distance matching
  - `src/hooks/useGeoScan.ts`: privacy-first hook (coords never transmitted); 5 status states
  - `ScenarioBuilder.tsx`: animated geo scan banner; YOUR REGION badge with amber glow on matched scenario cards

**Achievement Milestone System (new):**
- `src/data/milestones.ts`: 7 `Milestone` objects (`id`, `hue`, `titleKey`, `descKey`, `condition(vitals, avg)`), ordered easy→hard: `earth_observer` (avg≥50%), `design_scientist` (3+ vitals≥70%), `systems_thinker` (avg≥70%), `planetary_guardian` (all vitals≥60%), `breakthrough_architect` (any vital≥90%), `world_game_operative` (avg≥85%), `master_of_cooperation` (all vitals≥80%)
- `src/utils/generateCertificatePDF.ts`: variant of `generatePDF` — scale 3×, `backgroundColor: null` (respects element's own CSS background)
- `src/components/CertificateTemplate.tsx`: off-screen (fixed left -2200px) 920px dark HUD-style certificate captured by html2canvas; double gold border, amber title heading, player name in large cyan, achievement title/desc, 6 vitals mini bars, Fuller quote, hexagonal seal, signature block; id=`"certificate-of-cooperation"`
- `src/components/AchievementModal.tsx`: triggers on milestone, pauses simulation, hue-based color theming, particle canvas animation, player name input, "Download Certificate" (→ `generateCertificatePDF`) + "Continue Mission" buttons; renders off-screen `<CertificateTemplate>` while open
- `WorldGamePage.tsx`: `achievedMilestones` (Set<string>) + `activeMilestone` state; `useEffect` over `[finalVitals, currentYear, gameResult]` — skips year 2026, skips if game over, iterates MILESTONES and triggers first unmet; pauses simulation when triggered; `<AchievementModal>` rendered alongside `<GameOverModal>`
- All 7 milestone titles + descriptions + 11 certificate/modal keys added to `uiStrings` in `translations.js` in all 7 languages

**Multilingual i18n System (EN/KM/FR/DE/ZH/ES/HI):**
- `src/translations.js`: Single source of truth — 260+ key dictionary (`uiStrings`); `ui(key, lang)` helper with EN fallback; `vitalLabel(vital, lang)` shortcut for the 6 vital-sign labels; 7 full language translations
- `src/context/LanguageContext.tsx`: React Context (`LanguageContext`) provides `Lang` ('en'|'km'|'fr'|'de'|'zh'|'es'|'hi'); `useLanguage()` returns current lang; `useTrans()` returns `t(key)` helper bound to lang
- `WorldGamePage.tsx`: holds `isKhmer` state (type `Lang`, default 'en'); wraps its JSX return with `<LanguageContext.Provider value={isKhmer}>`; uses `ui(key, isKhmer)` for inline status-bar badges
- **Fully localised components**: HUDHeader, GameOverModal, SynergyPanel, ResearchLab, ScenarioBuilder (VITAL_LABELS → `vitalLabel(key, lang)`), WorldGamePage status bar, MenuOverlay sandbox toggle
- **Advisor components** (AdvisorSidebar, BuckyAgent, SkepticAgent): maintain their own internal language toggle (intentional — users can independently set advisor language)

**Tech stack:**
- React + Vite + TypeScript
- Tailwind CSS v4
- D3.js + topojson-client for world map
- Recharts for timeline charts
- Lucide React for icons
- Dark mission control aesthetic: neon cyan (#00C8D2) + amber (#FFB800) on near-black background

**Aesthetic:** "Scientific Humanism" — 1960s/70s futuristic mission control center with scan-line overlay, HUD typography (monospace + uppercase), and glowing neon data overlays.
