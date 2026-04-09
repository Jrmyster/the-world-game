/**
 * LocationSearch — city lookup powered by Open-Meteo geocoding (keyless).
 */

import { useState, useRef, useCallback } from "react";
import { Search, Loader2, MapPin, X } from "lucide-react";
import type { ClimateState } from "@/hooks/useClimateData";
import { useTrans } from "@/context/LanguageContext";

interface Props {
  climate: ClimateState;
}

export default function LocationSearch({ climate }: Props) {
  const t = useTrans();
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearch = useCallback(async (q: string = query) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setSearching(true);
    setNotFound(false);
    const result = await climate.searchCity(trimmed);
    setSearching(false);
    if (!result) setNotFound(true);
  }, [query, climate]);

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
    if (e.key === "Escape") {
      setQuery("");
      climate.clearLocation();
      inputRef.current?.blur();
    }
  };

  const handleClear = () => {
    setQuery("");
    setNotFound(false);
    climate.clearLocation();
    inputRef.current?.focus();
  };

  return (
    <div className="space-y-2">
      {/* Header */}
      <div>
        <h3 className="hud-text text-cyan text-xs">{t("location_search")}</h3>
        <p className="hud-text text-muted-foreground text-[0.58rem]">
          {t("look_up_city")}
        </p>
      </div>

      {/* Search input */}
      <div className="relative flex items-center gap-1.5">
        <div className="relative flex-1">
          <Search
            size={12}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: "hsl(185, 40%, 45%)" }}
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setNotFound(false); }}
            onKeyDown={handleKey}
            placeholder={t("search_placeholder_live")}
            className="w-full hud-text text-[0.65rem] rounded pl-7 pr-7 py-2"
            style={{
              background: "hsl(220, 20%, 10%)",
              border: `1px solid ${notFound ? "hsl(0, 80%, 40%)" : "hsl(185, 40%, 20%)"}`,
              color: "hsl(185, 80%, 88%)",
              minHeight: 40,
              outline: "none",
            }}
          />
          {query && (
            <button
              onClick={handleClear}
              className="absolute right-2 top-1/2 -translate-y-1/2"
              style={{ color: "hsl(185, 30%, 40%)" }}
            >
              <X size={11} />
            </button>
          )}
        </div>

        <button
          onClick={() => handleSearch()}
          disabled={searching || !query.trim()}
          className="flex items-center gap-1 px-3 rounded transition-all shrink-0"
          style={{
            background: "hsl(185, 90%, 50%, 0.15)",
            border: "1px solid hsl(185, 90%, 50%, 0.4)",
            color: "hsl(185, 90%, 60%)",
            minHeight: 40,
            opacity: searching || !query.trim() ? 0.5 : 1,
          }}
        >
          {searching ? (
            <><Loader2 size={12} className="animate-spin" /><span className="hud-text text-[0.6rem] hidden sm:inline ml-1">{t("searching_btn")}</span></>
          ) : (
            <><Search size={12} /><span className="hud-text text-[0.6rem] hidden sm:inline ml-1">{t("go_btn")}</span></>
          )}
        </button>
      </div>

      {/* Not found */}
      {notFound && (
        <div
          className="hud-text text-[0.62rem] px-2 py-1 rounded"
          style={{ background: "hsl(0, 80%, 8%)", border: "1px solid hsl(0, 80%, 25%)", color: "hsl(0, 80%, 65%)" }}
        >
          {t("city_not_found")} {t("city_not_found_live")}
        </div>
      )}

      {/* Active location badge */}
      {climate.selectedLocation && !climate.selectedLocation.loading && (
        <div
          className="flex items-center gap-2 px-2 py-1 rounded"
          style={{ background: "hsl(185, 90%, 50%, 0.06)", border: "1px solid hsl(185, 90%, 50%, 0.2)" }}
        >
          <MapPin size={10} className="text-cyan shrink-0" />
          <span className="hud-text text-[0.62rem] text-cyan flex-1 truncate">
            {climate.selectedLocation.city.name}, {climate.selectedLocation.city.country}
          </span>
          <button
            onClick={handleClear}
            className="hover:text-foreground transition-colors"
            style={{ color: "hsl(185, 30%, 45%)" }}
          >
            <X size={10} />
          </button>
        </div>
      )}
    </div>
  );
}
