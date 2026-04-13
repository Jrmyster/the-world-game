/**
 * CertificateTemplate — Off-screen element captured by html2canvas for PDF export.
 * Positioned off-screen (left: -2000px) so it renders but stays invisible to the user.
 * Uses explicit hex colours (no CSS vars) for reliable html2canvas capture.
 *
 * Design: dark HUD aesthetic matching the game, landscape A4-ish proportion (920 × 560px).
 */

import { ui, vitalLabel } from "@/translations";
import type { VitalSigns } from "@/data/worldGameData";
import type { Milestone } from "@/data/milestones";

const BG      = "#040d10";
const BG2     = "#081318";
const CYAN    = "#00c8d2";
const CYAN2   = "#004850";
const AMBER   = "#ffb800";
const AMBER2  = "#7a5200";
const GOLD    = "#d4a843";
const MUTED   = "#2a5058";
const TEXT    = "#8fbfc5";
const VITAL_KEYS: (keyof VitalSigns)[] = ["energy", "food", "water", "education", "health", "biodiversity"];

function vitalColor(v: number): string {
  if (v >= 90) return "#4ade80";
  if (v >= 70) return CYAN;
  if (v >= 50) return AMBER;
  return "#f87171";
}

interface Props {
  milestone: Milestone | null;
  vitals: VitalSigns;
  currentYear: number;
  cooperatorName: string;
  lang: string;
}

export default function CertificateTemplate({ milestone, vitals, currentYear, cooperatorName, lang }: Props) {
  if (!milestone) return null;

  const today = new Date().toLocaleDateString("en-GB", {
    year: "numeric", month: "long", day: "numeric",
  });
  const avgVitals = parseFloat(
    (Object.values(vitals).reduce((s, v) => s + v, 0) / VITAL_KEYS.length).toFixed(1)
  );

  const titleText  = ui(milestone.titleKey, lang);
  const descText   = ui(milestone.descKey,  lang);
  const accentHex  = `hsl(${milestone.hue}, 85%, 60%)`;
  const accentDim  = `hsl(${milestone.hue}, 40%, 20%)`;

  return (
    <div
      id="certificate-of-cooperation"
      style={{
        position: "fixed",
        top: 0,
        left: "-2200px",
        zIndex: -10,
        width: 920,
        background: BG,
        fontFamily: "monospace",
        color: TEXT,
        overflow: "hidden",
      }}
    >
      {/* ── Outer double border ─────────────────────────────────────────── */}
      <div style={{
        margin: 20,
        border: `2px solid ${GOLD}`,
        boxShadow: `inset 0 0 0 4px ${BG}, inset 0 0 0 6px ${AMBER2}`,
        padding: "0 0 28px 0",
      }}>

        {/* ── Top gold header bar ────────────────────────────────────────── */}
        <div style={{
          background: `linear-gradient(90deg, ${AMBER2}, #a07830, ${AMBER2})`,
          borderBottom: `1px solid ${GOLD}`,
          padding: "10px 32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <div style={{ fontSize: 8, color: "#e8c870", letterSpacing: "0.28em", fontWeight: "bold" }}>
            ◈ WORLD GAME INSTITUTE
          </div>
          <div style={{ fontSize: 8, color: "#e8c870", letterSpacing: "0.28em", fontWeight: "bold" }}>
            BUCKMINSTER FULLER — EST. 1961
          </div>
          <div style={{ fontSize: 8, color: "#e8c870", letterSpacing: "0.28em", fontWeight: "bold" }}>
            {ui("cert_subheading", lang)} ◈
          </div>
        </div>

        {/* ── Certificate heading ─────────────────────────────────────────── */}
        <div style={{ textAlign: "center", padding: "28px 32px 18px" }}>
          <div style={{ fontSize: 9, color: MUTED, letterSpacing: "0.30em", marginBottom: 10 }}>
            ◆ ◆ ◆
          </div>
          <div style={{
            fontSize: 26,
            color: AMBER,
            letterSpacing: "0.22em",
            fontWeight: "bold",
            textTransform: "uppercase",
            marginBottom: 6,
          }}>
            {ui("cert_heading", lang)}
          </div>
          <div style={{ fontSize: 9, color: MUTED, letterSpacing: "0.22em", marginBottom: 18 }}>
            ◆ ◆ ◆
          </div>
          <div style={{ fontSize: 8, color: MUTED, letterSpacing: "0.22em", marginBottom: 10 }}>
            {ui("cert_certifies", lang)}
          </div>
          <div style={{
            fontSize: 28,
            color: CYAN,
            letterSpacing: "0.12em",
            fontWeight: "bold",
            marginBottom: 10,
            textShadow: `0 0 32px ${CYAN}60`,
            minHeight: 38,
          }}>
            {cooperatorName || "—"}
          </div>
          <div style={{ fontSize: 8, color: MUTED, letterSpacing: "0.22em", marginBottom: 8 }}>
            {ui("cert_has_achieved", lang)}
          </div>
          <div style={{
            fontSize: 20,
            color: accentHex,
            letterSpacing: "0.14em",
            fontWeight: "bold",
            textShadow: `0 0 20px ${accentHex}50`,
          }}>
            {titleText.toUpperCase()}
          </div>
        </div>

        {/* ── Description ─────────────────────────────────────────────────── */}
        <div style={{
          margin: "0 36px 20px",
          padding: "12px 20px",
          background: BG2,
          border: `1px solid ${accentDim}`,
          borderLeft: `3px solid ${accentHex}`,
          borderRadius: 4,
        }}>
          <div style={{ fontSize: 10, color: TEXT, lineHeight: 1.6, letterSpacing: "0.05em" }}>
            {descText}
          </div>
        </div>

        {/* ── Vital signs at time of achievement ─────────────────────────── */}
        <div style={{ padding: "0 36px 20px" }}>
          <div style={{ fontSize: 7, color: MUTED, letterSpacing: "0.22em", marginBottom: 10 }}>
            {ui("cert_vitals_label", lang)}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {VITAL_KEYS.map((key) => {
              const val = Math.round(vitals[key]);
              const c = vitalColor(val);
              return (
                <div key={key} style={{ flex: 1 }}>
                  <div style={{ fontSize: 7, color: MUTED, letterSpacing: "0.1em", marginBottom: 4, textAlign: "center" }}>
                    {vitalLabel(key, lang).slice(0, 6).toUpperCase()}
                  </div>
                  <div style={{ height: 4, background: "#0d2226", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${val}%`, background: c, borderRadius: 2 }} />
                  </div>
                  <div style={{ fontSize: 9, color: c, textAlign: "center", marginTop: 4, fontWeight: "bold" }}>
                    {val}%
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ textAlign: "right", fontSize: 8, color: MUTED, marginTop: 6, letterSpacing: "0.12em" }}>
            AVG: {avgVitals}%
          </div>
        </div>

        {/* ── Fuller quote ─────────────────────────────────────────────────── */}
        <div style={{ margin: "0 36px 22px", padding: "10px 16px", borderTop: `1px solid ${CYAN2}` }}>
          <div style={{ fontSize: 9, color: "#406870", fontStyle: "italic", lineHeight: 1.6, marginBottom: 4 }}>
            "We are called to be architects of the future, not its victims."
          </div>
          <div style={{ fontSize: 7, color: MUTED, letterSpacing: "0.12em" }}>
            — R. Buckminster Fuller (1895–1983)
          </div>
        </div>

        {/* ── Footer: seal + signature ─────────────────────────────────────── */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 20, padding: "0 36px" }}>
          {/* Hexagonal-ish seal */}
          <div style={{
            width: 90,
            height: 90,
            border: `2px solid ${GOLD}`,
            borderRadius: "50%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            background: BG2,
          }}>
            <div style={{ fontSize: 6, color: GOLD, letterSpacing: "0.1em", textAlign: "center", lineHeight: 1.4 }}>
              WORLD GAME{"\n"}INSTITUTE
            </div>
            <div style={{ fontSize: 14, color: AMBER, margin: "4px 0" }}>⬡</div>
            <div style={{ fontSize: 5, color: MUTED, letterSpacing: "0.12em" }}>EST. 1961</div>
          </div>

          {/* Signature block */}
          <div style={{ flex: 1, borderLeft: `1px solid ${CYAN2}`, paddingLeft: 20 }}>
            <div style={{ fontSize: 7, color: MUTED, letterSpacing: "0.18em", marginBottom: 8 }}>
              {ui("cert_authorized", lang)}
            </div>
            <div style={{ fontSize: 11, color: AMBER, letterSpacing: "0.1em", fontWeight: "bold", marginBottom: 4 }}>
              R. Buckminster Fuller
            </div>
            <div style={{ fontSize: 8, color: MUTED, letterSpacing: "0.08em", marginBottom: 6 }}>
              World Game Institute · Design Science Revolution
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div>
                <div style={{ fontSize: 6, color: MUTED, letterSpacing: "0.12em" }}>SIMULATION YEAR</div>
                <div style={{ fontSize: 13, color: CYAN, fontWeight: "bold" }}>{currentYear}</div>
              </div>
              <div>
                <div style={{ fontSize: 6, color: MUTED, letterSpacing: "0.12em" }}>DATE ISSUED</div>
                <div style={{ fontSize: 8, color: TEXT, marginTop: 2 }}>{today}</div>
              </div>
            </div>
          </div>

          {/* Attribution */}
          <div style={{ textAlign: "right", fontSize: 6, color: "#132028", letterSpacing: "0.08em", lineHeight: 1.6 }}>
            DESIGNED BY JARED WRIGHT{"\n"}
            PEACE CORPS — CAMBODIA{"\n"}
            WORLD GAME ENGINE 2026–2050
          </div>
        </div>

      </div>
    </div>
  );
}
