/**
 * ClimateDataPanel — Real-world climate vitals sourced from NASA POWER.
 * Shows global averages and, when a location is selected, location-specific data.
 * Styled to match the HUD mission-control aesthetic.
 */

import { Thermometer, Sun, CloudRain, Wind, Loader2, AlertTriangle, X } from "lucide-react";
import type { ClimateState } from "@/hooks/useClimateData";

const AQI_LABELS = ["", "Good", "Fair", "Moderate", "Poor", "Very Poor"];
const AQI_COLORS = ["", "hsl(140,80%,50%)", "hsl(80,80%,50%)", "hsl(38,95%,55%)", "hsl(15,90%,55%)", "hsl(0,80%,50%)"];

interface Props {
  climate: ClimateState;
}

function Metric({
  icon: Icon,
  label,
  value,
  unit,
  sub,
  color = "hsl(185, 90%, 60%)",
}: {
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
  label: string;
  value: string | number;
  unit: string;
  sub?: string;
  color?: string;
}) {
  return (
    <div
      className="rounded p-2 flex flex-col gap-0.5"
      style={{ background: "hsl(220, 20%, 9%)", border: "1px solid hsl(185, 40%, 14%)" }}
    >
      <div className="flex items-center gap-1">
        <Icon size={10} style={{ color }} />
        <span className="hud-text text-[0.58rem] text-muted-foreground">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="hud-text font-bold text-sm" style={{ color }}>
          {typeof value === "number" ? value.toFixed(1) : value}
        </span>
        <span className="hud-text text-[0.6rem] text-muted-foreground">{unit}</span>
      </div>
      {sub && <span className="hud-text text-[0.58rem]" style={{ color: "hsl(185, 30%, 45%)" }}>{sub}</span>}
    </div>
  );
}

function AQIBar({ label, value, max, unit, color }: { label: string; value: number; max: number; unit: string; color: string }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="space-y-0.5">
      <div className="flex justify-between items-center">
        <span className="hud-text text-[0.58rem] text-muted-foreground">{label}</span>
        <span className="hud-text text-[0.62rem]" style={{ color }}>{value.toFixed(1)} {unit}</span>
      </div>
      <div className="h-1 rounded-full overflow-hidden" style={{ background: "hsl(220, 20%, 14%)" }}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
    </div>
  );
}

export default function ClimateDataPanel({ climate }: Props) {
  const { globalAverages, selectedLocation, loading, error, hasLiveAir, clearLocation } = climate;

  return (
    <div className="flex flex-col gap-2">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="hud-text text-cyan text-xs">LIVE CLIMATE DATA</h3>
          <p className="hud-text text-muted-foreground text-[0.58rem]">
            NASA POWER · 2023 ANNUAL · {hasLiveAir ? "OWM AQI LIVE" : "AQI ESTIMATED"}
          </p>
        </div>
        {!hasLiveAir && (
          <div
            className="hud-text text-[0.55rem] px-1.5 py-0.5 rounded"
            style={{
              background: "hsl(38, 95%, 50%, 0.1)",
              border: "1px solid hsl(38, 95%, 50%, 0.3)",
              color: "hsl(38, 95%, 65%)",
            }}
          >
            DEMO MODE
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <div
          className="flex items-center gap-1.5 p-2 rounded"
          style={{ background: "hsl(38, 95%, 8%)", border: "1px solid hsl(38, 95%, 25%)" }}
        >
          <AlertTriangle size={10} className="text-amber shrink-0" />
          <span className="hud-text text-amber text-[0.58rem]">{error}</span>
        </div>
      )}

      {/* Loading skeleton */}
      {loading && !globalAverages && (
        <div className="flex items-center gap-2 p-3 rounded" style={{ border: "1px solid hsl(185, 40%, 14%)" }}>
          <Loader2 size={12} className="text-cyan animate-spin" />
          <span className="hud-text text-muted-foreground text-[0.65rem]">FETCHING NASA POWER DATA...</span>
        </div>
      )}

      {/* Global averages */}
      {globalAverages && !selectedLocation && (
        <>
          <p className="hud-text text-[0.58rem] text-muted-foreground">GLOBAL AVERAGES (9 REGIONS)</p>
          <div className="grid grid-cols-2 gap-1.5">
            <Metric
              icon={Thermometer}
              label="MEAN TEMPERATURE"
              value={globalAverages.temperature}
              unit="°C"
              sub={`+${globalAverages.tempAnomaly.toFixed(2)}°C ANOMALY`}
              color={globalAverages.tempAnomaly > 1.5 ? "hsl(0, 80%, 55%)" : "hsl(38, 95%, 55%)"}
            />
            <Metric
              icon={Sun}
              label="SOLAR INSOLATION"
              value={globalAverages.solarInsolation}
              unit="kWh/m²/d"
              sub="GLOBAL ENERGY GRID POTENTIAL"
              color="hsl(38, 95%, 60%)"
            />
            <Metric
              icon={CloudRain}
              label="PRECIPITATION"
              value={globalAverages.precipitation}
              unit="mm/day"
              color="hsl(210, 90%, 65%)"
            />
            <Metric
              icon={Thermometer}
              label="TEMP ANOMALY"
              value={`+${globalAverages.tempAnomaly.toFixed(2)}`}
              unit="°C vs 1850"
              sub={globalAverages.tempAnomaly > 1.5 ? "EXCEEDS PARIS TARGET" : "WITHIN 1.5°C TARGET"}
              color={globalAverages.tempAnomaly > 1.5 ? "hsl(0, 80%, 55%)" : "hsl(140, 80%, 50%)"}
            />
          </div>
          <p className="hud-text text-muted-foreground text-[0.55rem] leading-relaxed">
            Click any point on the map or search a city for location-specific NASA POWER and air quality data.
          </p>
        </>
      )}

      {/* Selected location data */}
      {selectedLocation && (
        <div className="space-y-2">
          {/* Location header */}
          <div className="flex items-center justify-between">
            <div>
              <p className="hud-text text-cyan text-[0.75rem] font-bold">{selectedLocation.city.name}</p>
              <p className="hud-text text-muted-foreground text-[0.58rem]">
                {selectedLocation.city.country}
                {selectedLocation.city.state ? ` · ${selectedLocation.city.state}` : ""}
                {" · "}{selectedLocation.city.lat.toFixed(2)}°, {selectedLocation.city.lon.toFixed(2)}°
              </p>
            </div>
            <button
              onClick={clearLocation}
              className="p-1 rounded hover:bg-secondary transition-colors"
              style={{ color: "hsl(185, 30%, 50%)" }}
            >
              <X size={12} />
            </button>
          </div>

          {selectedLocation.loading ? (
            <div className="flex items-center gap-2 p-2">
              <Loader2 size={12} className="text-cyan animate-spin" />
              <span className="hud-text text-muted-foreground text-[0.65rem]">FETCHING CLIMATE DATA...</span>
            </div>
          ) : (
            <>
              {/* Climate metrics */}
              {selectedLocation.climate && (
                <>
                  <p className="hud-text text-[0.58rem] text-muted-foreground">NASA POWER — SURFACE CONDITIONS</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    <Metric
                      icon={Thermometer}
                      label="TEMPERATURE"
                      value={selectedLocation.climate.temperature}
                      unit="°C"
                      sub={`+${selectedLocation.climate.tempAnomaly.toFixed(2)}°C ANOMALY`}
                      color={selectedLocation.climate.tempAnomaly > 2 ? "hsl(0, 80%, 55%)" : "hsl(38, 95%, 55%)"}
                    />
                    <Metric
                      icon={Sun}
                      label="SOLAR INSOLATION"
                      value={selectedLocation.climate.solarInsolation}
                      unit="kWh/m²/d"
                      sub={selectedLocation.climate.solarInsolation > 5 ? "HIGH SOLAR POTENTIAL" : "MODERATE POTENTIAL"}
                      color="hsl(38, 95%, 60%)"
                    />
                    <Metric
                      icon={CloudRain}
                      label="PRECIPITATION"
                      value={selectedLocation.climate.precipitation}
                      unit="mm/day"
                      color="hsl(210, 90%, 65%)"
                    />
                    <div
                      className="rounded p-2"
                      style={{ background: "hsl(220, 20%, 9%)", border: "1px solid hsl(185, 40%, 14%)" }}
                    >
                      <div className="hud-text text-[0.58rem] text-muted-foreground mb-0.5">DATA SOURCE</div>
                      <div className="hud-text text-[0.6rem] text-cyan">NASA POWER</div>
                      <div className="hud-text text-[0.55rem] text-muted-foreground">{selectedLocation.climate.source === "nasa-power" ? "LIVE API" : "FALLBACK"} · {selectedLocation.climate.year}</div>
                    </div>
                  </div>
                </>
              )}

              {/* AQI */}
              {selectedLocation.air && (
                <>
                  <div className="flex items-center justify-between mt-1">
                    <p className="hud-text text-[0.58rem] text-muted-foreground">AIR QUALITY INDEX</p>
                    {selectedLocation.air.isMock && (
                      <span className="hud-text text-[0.55rem] px-1 rounded" style={{ background: "hsl(38, 95%, 8%)", color: "hsl(38, 95%, 65%)", border: "1px solid hsl(38, 95%, 25%)" }}>
                        ESTIMATED
                      </span>
                    )}
                  </div>

                  {/* AQI score */}
                  <div
                    className="flex items-center gap-3 p-2 rounded"
                    style={{
                      background: `${AQI_COLORS[selectedLocation.air.aqi].replace("hsl(", "hsla(").replace(")", ", 0.1)")}`,
                      border: `1px solid ${AQI_COLORS[selectedLocation.air.aqi].replace("hsl(", "hsla(").replace(")", ", 0.35)")}`,
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: AQI_COLORS[selectedLocation.air.aqi] }}
                    >
                      <span className="hud-text font-bold text-sm" style={{ color: "hsl(220, 20%, 6%)" }}>
                        {selectedLocation.air.aqi}
                      </span>
                    </div>
                    <div>
                      <div className="hud-text text-xs font-bold" style={{ color: AQI_COLORS[selectedLocation.air.aqi] }}>
                        {AQI_LABELS[selectedLocation.air.aqi]}
                      </div>
                      <div className="hud-text text-[0.58rem] text-muted-foreground">WHO AQI Scale 1–5</div>
                    </div>
                    <Wind size={14} style={{ color: AQI_COLORS[selectedLocation.air.aqi], marginLeft: "auto" }} />
                  </div>

                  {/* Pollutant bars */}
                  <div className="space-y-1.5">
                    <AQIBar label="PM2.5" value={selectedLocation.air.pm25} max={75}  unit="µg/m³" color={AQI_COLORS[selectedLocation.air.aqi]} />
                    <AQIBar label="PM10"  value={selectedLocation.air.pm10}  max={150} unit="µg/m³" color="hsl(38, 95%, 55%)" />
                    <AQIBar label="NO₂"   value={selectedLocation.air.no2}   max={200} unit="µg/m³" color="hsl(270, 70%, 65%)" />
                    <AQIBar label="O₃"    value={selectedLocation.air.o3}    max={180} unit="µg/m³" color="hsl(100, 70%, 55%)" />
                    <AQIBar label="CO"    value={selectedLocation.air.co / 1000} max={10} unit="mg/m³" color="hsl(185, 60%, 55%)" />
                  </div>
                </>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
