/**
 * useEnergyPrices — live energy commodity price hook
 * Combines EIA API spot prices (optional key) with IRENA/Ember LCOE data.
 * Provides market-like ticker simulation when live data isn't available.
 */

import { useState, useEffect, useCallback } from "react";
import { fetchEnergyPrices, applyMarketTick, HAS_LIVE_EIA, type EnergyPriceSnapshot } from "@/services/energyPrices";
import { calculateTippingPoint } from "@/data/energyLCOE";

export interface EnergyPriceState {
  snapshot: EnergyPriceSnapshot | null;
  loading: boolean;
  carbonTaxEnabled: boolean;
  toggleCarbonTax: () => void;
  tippingPoint: ReturnType<typeof calculateTippingPoint> | null;
  hasLiveEIA: boolean;
}

// Tick interval — 3.5s feels like a real ticker without being distracting
const TICK_MS = 3500;

export function useEnergyPrices(): EnergyPriceState {
  const [snapshot, setSnapshot] = useState<EnergyPriceSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [carbonTaxEnabled, setCarbonTaxEnabled] = useState(false);

  // Initial fetch
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchEnergyPrices().then((snap) => {
      if (!cancelled) { setSnapshot(snap); setLoading(false); }
    }).catch(() => {
      if (!cancelled) setLoading(false);
    });
    return () => { cancelled = true; };
  }, []);

  // Ticker — apply small random jitter every TICK_MS to simulate market movement
  useEffect(() => {
    if (!snapshot) return;
    const id = window.setInterval(() => {
      setSnapshot((prev) => prev ? applyMarketTick(prev) : prev);
    }, TICK_MS);
    return () => clearInterval(id);
  }, [snapshot !== null]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleCarbonTax = useCallback(() => setCarbonTaxEnabled((p) => !p), []);

  const tippingPoint = snapshot ? calculateTippingPoint(carbonTaxEnabled) : null;

  return { snapshot, loading, carbonTaxEnabled, toggleCarbonTax, tippingPoint, hasLiveEIA: HAS_LIVE_EIA };
}
