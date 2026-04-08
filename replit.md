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
- Interactive world map (D3.js + Natural Earth projection) with heatmap overlays: Population, Energy, Water, Food
- Global Vital Signs dashboard: Clean Energy, Food Security, Clean Water, Education, Health, Biodiversity
- Resource Allocation Engine: 7 sliders (Renewable Energy, Food Distribution, Water Infrastructure, Education, Healthcare, Disarmament Fund, R&D/Ephemeralization)
- Trends Engine: Recharts line charts showing 2026–2050 simulation projections
- Fuller Principles panel: Spaceship Earth, Ephemeralization, Synergy, Design Science — each with a live score
- Simulation: Play/Pause/Reset with configurable speed (0.5×–4×)
- Synergy mechanics: improving education boosts health & food; energy improvements boost water; disarmament boosts biodiversity
- Fuller's "Ephemeralization" R&D multiplier amplifies all other investments

**Tech stack:**
- React + Vite + TypeScript
- Tailwind CSS v4
- D3.js + topojson-client for world map
- Recharts for timeline charts
- Lucide React for icons
- Dark mission control aesthetic: neon cyan (#00C8D2) + amber (#FFB800) on near-black background

**Aesthetic:** "Scientific Humanism" — 1960s/70s futuristic mission control center with scan-line overlay, HUD typography (monospace + uppercase), and glowing neon data overlays.
