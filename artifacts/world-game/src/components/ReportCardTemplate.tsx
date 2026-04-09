/**
 * ReportCardTemplate — off-screen div captured by html2canvas for PDF export.
 * Render with id="report-card-template" and position it off-screen.
 * All colours use explicit hex (no CSS vars) so html2canvas captures them correctly.
 */

import type { VitalSigns } from "@/data/worldGameData";
import type { DiscoveredRevolution } from "@/data/revolutions";
import { REVOLUTION_CATALOG } from "@/data/revolutions";
import { ui, vitalLabel } from "@/translations";

type Lang = "en" | "km" | "fr" | "de" | "zh" | "es";

interface Props {
  vitals: VitalSigns;
  finalYear: number;
  result: "victory" | "defeat" | null;
  discoveredRevolutions: DiscoveredRevolution[];
  commanderName: string;
  lang: Lang;
  idOverride?: string;
}

const BG      = "#060e10";
const CYAN    = "#00c8d2";
const CYAN_DIM= "#1a5a60";
const AMBER   = "#ffb800";
const MUTED   = "#334850";
const TEXT    = "#b0dde0";

const VITAL_KEYS: (keyof VitalSigns)[] = ["energy", "food", "water", "education", "health", "biodiversity"];

function VitalBar({ vitalKey, value, lang }: { vitalKey: keyof VitalSigns; value: number; lang: Lang }) {
  const color = value >= 95 ? "#4ade80" : value >= 70 ? CYAN : value >= 45 ? AMBER : "#f87171";
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, alignItems: "center" }}>
        <span style={{ fontFamily: "monospace", fontSize: 11, color: TEXT, letterSpacing: "0.08em" }}>
          {vitalLabel(vitalKey, lang).toUpperCase()}
        </span>
        <span style={{ fontFamily: "monospace", fontSize: 13, fontWeight: "bold", color }}>
          {value.toFixed(1)}%
        </span>
      </div>
      <div style={{ height: 6, background: "#0d2226", borderRadius: 3, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${value}%`, background: `linear-gradient(90deg, ${color}88, ${color})`, borderRadius: 3 }} />
      </div>
    </div>
  );
}

export default function ReportCardTemplate({ vitals, finalYear, result, discoveredRevolutions, commanderName, lang, idOverride }: Props) {
  const isVictory = result === "victory";
  const avgVitals = Math.round(Object.values(vitals).reduce((s, v) => s + v, 0) / 6);
  const today = new Date().toLocaleDateString("en-GB", { year: "numeric", month: "short", day: "numeric" });

  const topRevolutions = discoveredRevolutions
    .map((d) => REVOLUTION_CATALOG.find((r) => r.id === d.id))
    .filter(Boolean)
    .slice(0, 3);

  const headerText: Record<Lang, string> = {
    en: "SPACESHIP EARTH — DESIGN SCIENCE REPORT",
    km: "ផែនដីយានអវកាស — របាយការណ៍វិទ្យាសាស្ត្ររចនា",
    fr: "VAISSEAU TERRE — RAPPORT SCIENCE DU DESIGN",
    de: "RAUMSCHIFF ERDE — DESIGN-WISSENSCHAFTSBERICHT",
  };
  const commanderLabel: Record<Lang, string> = {
    en: "COMMANDER", km: "អ្នកបញ្ជា", fr: "COMMANDANT", de: "KOMMANDANT",
  };
  const simYearLabel: Record<Lang, string> = {
    en: "SIMULATION YEAR", km: "ឆ្នាំក្លែងបន្លំ", fr: "ANNÉE SIMULATION", de: "SIMULATIONSJAHR",
  };
  const resultLabel: Record<Lang, string> = {
    en: isVictory ? "MISSION ACCOMPLISHED" : "MISSION INCOMPLETE",
    km: isVictory ? "បេសកម្មបានបញ្ចប់" : "បេសកម្មមិនទាន់បញ្ចប់",
    fr: isVictory ? "MISSION ACCOMPLIE" : "MISSION INCOMPLÈTE",
    de: isVictory ? "MISSION ERFÜLLT" : "MISSION UNVOLLSTÄNDIG",
  };
  const vitalsLabel: Record<Lang, string> = {
    en: "PLANETARY VITAL SIGNS", km: "សញ្ញាសំខាន់ៗនៃភព", fr: "SIGNES VITAUX PLANÉTAIRES", de: "PLANETARE VITALZEICHEN",
  };
  const avgLabel: Record<Lang, string> = {
    en: "GLOBAL AVG", km: "មធ្យម", fr: "MOY. GLOBALE", de: "GESAMT Ø",
  };
  const revolutionsLabel: Record<Lang, string> = {
    en: "DESIGN SCIENCE REVOLUTIONS DEPLOYED",
    km: "បដិវត្តវិទ្យាសាស្ត្ររចនាដែលបានដំណើរការ",
    fr: "RÉVOLUTIONS SCIENTIFIQUES DÉPLOYÉES",
    de: "EINGESETZTE DESIGNWISSENSCHAFTSREVOLUTIONEN",
  };
  const noRevLabel: Record<Lang, string> = {
    en: "No revolutions deployed", km: "គ្មានបដិវត្ត", fr: "Aucune révolution déployée", de: "Keine Revolutionen eingesetzt",
  };
  const footerAttr: Record<Lang, string> = {
    en: "— R. Buckminster Fuller, Critical Path, 1981",
    km: "— រ. បាក់មិនស្ទឺ ហ្វុលល័រ, ១៩៨១",
    fr: "— R. Buckminster Fuller, Chemin Critique, 1981",
    de: "— R. Buckminster Fuller, Kritischer Pfad, 1981",
  };

  return (
    <div
      id={idOverride ?? "report-card-template"}
      style={{
        width: 800,
        background: BG,
        padding: "40px 48px",
        fontFamily: "monospace",
        color: TEXT,
        position: "fixed",
        top: 0,
        left: "-1000px",
        zIndex: -1,
      }}
    >
      {/* ── Header ── */}
      <div style={{ borderBottom: `1px solid ${CYAN_DIM}`, paddingBottom: 20, marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 9, color: MUTED, letterSpacing: "0.2em", marginBottom: 6 }}>
              BUCKMINSTER FULLER INSTITUTE · WORLD GAME ENGINE
            </div>
            <div style={{ fontSize: 18, color: CYAN, letterSpacing: "0.12em", fontWeight: "bold", lineHeight: 1.2 }}>
              {headerText[lang]}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 9, color: MUTED, letterSpacing: "0.1em" }}>DATE</div>
            <div style={{ fontSize: 11, color: TEXT, marginTop: 2 }}>{today}</div>
          </div>
        </div>
      </div>

      {/* ── Commander + Meta ── */}
      <div style={{ display: "flex", gap: 24, marginBottom: 28 }}>
        <div style={{ flex: 1, background: "#0a1a1e", border: `1px solid ${CYAN_DIM}`, borderRadius: 8, padding: "14px 18px" }}>
          <div style={{ fontSize: 8, color: MUTED, letterSpacing: "0.15em", marginBottom: 6 }}>{commanderLabel[lang]}</div>
          <div style={{ fontSize: 16, color: CYAN, letterSpacing: "0.1em", fontWeight: "bold" }}>
            {commanderName || "—"}
          </div>
        </div>
        <div style={{ width: 140, background: "#0a1a1e", border: `1px solid ${CYAN_DIM}`, borderRadius: 8, padding: "14px 18px" }}>
          <div style={{ fontSize: 8, color: MUTED, letterSpacing: "0.15em", marginBottom: 6 }}>{simYearLabel[lang]}</div>
          <div style={{ fontSize: 26, color: AMBER, fontWeight: "bold" }}>{finalYear}</div>
        </div>
        <div
          style={{
            width: 180,
            background: isVictory ? "#071a12" : "#150a0a",
            border: `1px solid ${isVictory ? "#1a6040" : "#602020"}`,
            borderRadius: 8,
            padding: "14px 18px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ fontSize: 8, color: MUTED, letterSpacing: "0.12em", marginBottom: 4 }}>RESULT</div>
            <div style={{ fontSize: 11, color: isVictory ? "#4ade80" : "#f87171", letterSpacing: "0.08em", fontWeight: "bold", lineHeight: 1.3 }}>
              {resultLabel[lang]}
            </div>
          </div>
        </div>
      </div>

      {/* ── Two-column body ── */}
      <div style={{ display: "flex", gap: 28, marginBottom: 28 }}>
        {/* Left: Vital Signs */}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 9, color: MUTED, letterSpacing: "0.18em", marginBottom: 14, display: "flex", justifyContent: "space-between" }}>
            <span>{vitalsLabel[lang]}</span>
            <span style={{ color: AMBER }}>{avgLabel[lang]}: {avgVitals}%</span>
          </div>
          {VITAL_KEYS.map((k) => (
            <VitalBar key={k} vitalKey={k} value={vitals[k]} lang={lang} />
          ))}
        </div>

        {/* Right: Revolutions */}
        <div style={{ width: 260 }}>
          <div style={{ fontSize: 9, color: MUTED, letterSpacing: "0.18em", marginBottom: 14 }}>
            {revolutionsLabel[lang]}
          </div>
          {topRevolutions.length === 0 ? (
            <div style={{ fontSize: 11, color: MUTED, fontStyle: "italic" }}>{noRevLabel[lang]}</div>
          ) : (
            topRevolutions.map((rev) => rev && (
              <div
                key={rev.id}
                style={{
                  background: "#091618",
                  border: "1px solid #1a4a50",
                  borderRadius: 6,
                  padding: "10px 12px",
                  marginBottom: 8,
                }}
              >
                <div style={{ fontSize: 11, color: CYAN, letterSpacing: "0.06em", marginBottom: 3 }}>{rev.name}</div>
                <div style={{ fontSize: 9, color: MUTED, letterSpacing: "0.04em" }}>{rev.origin}</div>
                <div style={{ fontSize: 9, color: "#1a7a28", marginTop: 4, letterSpacing: "0.04em" }}>
                  −{rev.extractionDelta}% {ui("extraction_label", lang)}
                </div>
              </div>
            ))
          )}
          {topRevolutions.length < 3 && discoveredRevolutions.length === 0 && (
            <div style={{
              background: "#091618",
              border: "1px dashed #1a3a40",
              borderRadius: 6,
              padding: "10px 12px",
              textAlign: "center",
              marginTop: 8,
            }}>
              <div style={{ fontSize: 9, color: MUTED }}>
                {ui("criteria_not_met", lang)}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Win threshold bar ── */}
      <div style={{ marginBottom: 28, background: "#0a1a1e", borderRadius: 6, padding: "12px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 9, color: MUTED, letterSpacing: "0.12em" }}>
          <span>0%</span>
          <span style={{ color: AMBER }}>▲ 95% {ui("win_marker", lang).replace("▲ 95% ", "")}</span>
          <span>100%</span>
        </div>
        <div style={{ height: 8, background: "#0d2226", borderRadius: 4, overflow: "hidden", position: "relative" }}>
          <div style={{ height: "100%", width: `${avgVitals}%`, background: `linear-gradient(90deg, ${CYAN}66, ${CYAN})`, borderRadius: 4, transition: "none" }} />
          <div style={{ position: "absolute", top: 0, left: "95%", width: 1, height: "100%", background: AMBER }} />
        </div>
      </div>

      {/* ── Footer quote ── */}
      <div style={{ borderTop: `1px solid ${CYAN_DIM}`, paddingTop: 20 }}>
        <div style={{ fontSize: 12, color: "#406870", fontStyle: "italic", lineHeight: 1.5, marginBottom: 8 }}>
          {ui("utopia_oblivion", lang)}
        </div>
        <div style={{ fontSize: 9, color: MUTED }}>{footerAttr[lang]}</div>
        <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 8, color: "#1a3a40", letterSpacing: "0.1em" }}>
            WORLD GAME ENGINE · JARED WRIGHT · PEACE CORPS CAMBODIA
          </div>
          <div style={{ fontSize: 8, color: "#1a3a40" }}>
            2026 – 2050 SIMULATION
          </div>
        </div>
      </div>
    </div>
  );
}
