/**
 * TickerBar — bottom-fixed live data + localized quote feed.
 * Scrolls at a deliberately slow pace so English-language learners can read.
 * Pauses on hover. Seamless loop via double-content trick.
 */

import { useMemo, useState } from "react";
import { ui } from "@/translations";
import type { RegionalClimate } from "@/services/nasaPower";
import type { VitalSigns } from "@/data/worldGameData";

interface Props {
  lang: string;
  globalAverages: {
    temperature: number;
    tempAnomaly: number;
    solarInsolation: number;
    precipitation: number;
  } | null;
  regionalClimate: Record<string, RegionalClimate>;
  vitals: VitalSigns;
  currentYear: number;
}

type Category = "NASA" | "BUCKY" | "FACT" | "MEKONG" | "GAME";

interface Item {
  category: Category;
  text: string;
}

const PILL: Record<Category, { color: string; bg: string }> = {
  NASA:   { color: "hsl(38,85%,58%)",  bg: "hsl(38,85%,58%,0.12)"  },
  BUCKY:  { color: "hsl(185,90%,62%)", bg: "hsl(185,90%,62%,0.10)" },
  FACT:   { color: "hsl(140,70%,52%)", bg: "hsl(140,70%,52%,0.10)" },
  MEKONG: { color: "hsl(260,70%,68%)", bg: "hsl(260,70%,68%,0.10)" },
  GAME:   { color: "hsl(200,80%,60%)", bg: "hsl(200,80%,60%,0.10)" },
};

const CJK_FONT = "'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif";
const DEVA_FONT = "'Noto Sans Devanagari', 'Inter', sans-serif";

function fontFor(lang: string): string | undefined {
  if (lang === "zh") return CJK_FONT;
  if (lang === "hi") return DEVA_FONT;
  return undefined;
}

export function TickerBar({ lang, globalAverages, regionalClimate, vitals, currentYear }: Props) {
  const [paused, setPaused] = useState(false);

  const items = useMemo<Item[]>(() => {
    const list: Item[] = [];

    list.push({ category: "BUCKY",  text: ui("fuller_quote",   lang) });
    list.push({ category: "FACT",   text: ui("ticker_solar",   lang) });
    list.push({ category: "BUCKY",  text: ui("fuller_quote_2", lang) });
    list.push({ category: "FACT",   text: ui("ticker_water",   lang) });
    list.push({ category: "MEKONG", text: ui("ticker_mekong",  lang) });
    list.push({ category: "FACT",   text: ui("ticker_food",    lang) });
    list.push({ category: "BUCKY",  text: ui("fuller_quote_3", lang) });
    list.push({ category: "FACT",   text: ui("ticker_co2",     lang) });

    if (globalAverages) {
      const sign = globalAverages.tempAnomaly >= 0 ? "+" : "";
      const prefix = ui("ticker_nasa_temp", lang);
      list.push({
        category: "NASA",
        text: `${prefix}: ${sign}${globalAverages.tempAnomaly.toFixed(2)}°C · ${globalAverages.solarInsolation.toFixed(1)} kWh/m²/day solar`,
      });
    }

    const sea = regionalClimate["sea"];
    if (sea) {
      const prefix = ui("ticker_nasa_sea", lang);
      list.push({
        category: "NASA",
        text: `${prefix}: ${sea.temperature.toFixed(1)}°C · ${sea.solarInsolation.toFixed(1)} kWh/m²/day · ${sea.precipitation.toFixed(1)} mm/day precip [${sea.source}]`,
      });
    }

    const avg = parseFloat(
      (Object.values(vitals).reduce((s, v) => s + v, 0) / Object.values(vitals).length).toFixed(1)
    );
    list.push({
      category: "GAME",
      text: `SIM ${currentYear} — Planetary Vitals Avg: ${avg}%  ·  ${avg >= 70 ? "On track" : "Intervention needed"}`,
    });

    return list;
  }, [lang, globalAverages, regionalClimate, vitals, currentYear]);

  const textFont = fontFor(lang);

  const duration = Math.max(items.length * 9, 72);

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        height: 38,
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: "hsl(220,28%,4%)",
        borderTop: "1px solid hsl(185,90%,50%,0.18)",
        boxShadow: "0 -6px 28px hsl(185 90% 50% / 0.07)",
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <style>{`
        @keyframes ticker-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>

      {/* Static left label */}
      <div
        style={{
          flexShrink: 0,
          padding: "0 12px 0 14px",
          borderRight: "1px solid hsl(185,90%,50%,0.14)",
          color: "hsl(185,90%,60%)",
          fontFamily: "monospace",
          fontSize: "0.5rem",
          letterSpacing: "0.22em",
          fontWeight: 700,
          whiteSpace: "nowrap",
          userSelect: "none",
        }}
      >
        ◉ LIVE
      </div>

      {/* Scrolling track */}
      <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            whiteSpace: "nowrap",
            willChange: "transform",
            animation: `ticker-scroll ${duration}s linear infinite`,
            animationPlayState: paused ? "paused" : "running",
          }}
        >
          {[0, 1].map((pass) => (
            <span key={pass} aria-hidden={pass === 1 ? true : undefined}>
              {items.map((item, i) => {
                const pill = PILL[item.category];
                return (
                  <span
                    key={`${pass}-${i}`}
                    style={{ display: "inline-flex", alignItems: "center", marginRight: 52 }}
                  >
                    <span
                      style={{
                        fontSize: "0.44rem",
                        letterSpacing: "0.18em",
                        fontFamily: "monospace",
                        fontWeight: 700,
                        color: pill.color,
                        background: pill.bg,
                        border: `1px solid ${pill.color}50`,
                        borderRadius: 3,
                        padding: "1px 6px",
                        marginRight: 10,
                        flexShrink: 0,
                      }}
                    >
                      {item.category}
                    </span>
                    <span
                      style={{
                        fontSize: lang === "km" ? "0.62rem" : "0.66rem",
                        fontFamily: textFont ?? "monospace",
                        letterSpacing: lang === "zh" ? "0.04em" : "0.05em",
                        color: "hsl(185,18%,58%)",
                        lineHeight: 1,
                      }}
                    >
                      {item.text}
                    </span>
                    <span
                      style={{
                        color: "hsl(185,40%,22%)",
                        marginLeft: 52,
                        fontSize: "0.55rem",
                        fontFamily: "monospace",
                        userSelect: "none",
                      }}
                    >
                      ◆
                    </span>
                  </span>
                );
              })}
            </span>
          ))}
        </div>
      </div>

      {/* Pause indicator */}
      {paused && (
        <div
          style={{
            position: "absolute",
            right: 12,
            color: "hsl(185,60%,48%)",
            fontFamily: "monospace",
            fontSize: "0.48rem",
            letterSpacing: "0.14em",
            pointerEvents: "none",
            background: "hsl(220,28%,4%)",
            paddingLeft: 8,
          }}
        >
          ⏸ PAUSED
        </div>
      )}
    </div>
  );
}
