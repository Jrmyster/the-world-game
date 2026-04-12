/**
 * useGeoScan.ts
 * Custom hook that requests browser geolocation permission and finds the
 * nearest scenario anchor within radius.
 *
 * Privacy guarantee: coordinates are stored only in component memory and
 * are never sent to any server or persisted to localStorage/sessionStorage.
 */

import { useState, useCallback } from "react";
import { findNearestAnchor, type GeoMatch } from "@/data/scenarioAnchors";

export type GeoStatus =
  | "idle"       // not yet requested
  | "scanning"   // waiting for browser permission + coords
  | "found"      // matched a regional anchor
  | "no_match"   // got coords but nothing within radius
  | "denied"     // user rejected permission
  | "error";     // other geolocation error

export interface GeoScanState {
  status: GeoStatus;
  match: GeoMatch | null;
  scan: () => void;
  reset: () => void;
}

export function useGeoScan(): GeoScanState {
  const [status, setStatus] = useState<GeoStatus>("idle");
  const [match, setMatch] = useState<GeoMatch | null>(null);

  const scan = useCallback(() => {
    if (!navigator.geolocation) {
      setStatus("error");
      return;
    }

    setStatus("scanning");
    setMatch(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        // ── All processing happens locally in this callback ──────────────────
        // The lat/lon values are used only to call findNearestAnchor() and
        // are never stored outside this scope or transmitted anywhere.
        const { latitude, longitude } = pos.coords;
        const nearest = findNearestAnchor(latitude, longitude);

        if (nearest) {
          setMatch(nearest);
          setStatus("found");
        } else {
          setStatus("no_match");
        }
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setStatus("denied");
        } else {
          setStatus("error");
        }
      },
      {
        enableHighAccuracy: false, // city-level precision is enough
        timeout: 8000,
        maximumAge: 5 * 60 * 1000, // reuse a cached position up to 5 min old
      },
    );
  }, []);

  const reset = useCallback(() => {
    setStatus("idle");
    setMatch(null);
  }, []);

  return { status, match, scan, reset };
}
