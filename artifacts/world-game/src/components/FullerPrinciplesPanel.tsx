import { Globe, Zap, Network, Compass } from "lucide-react";
import type { SimulationYear } from "@/data/worldGameData";

const ICONS = { Globe, Zap, Network, Compass };

interface FullerPrinciple {
  id: string;
  title: string;
  description: string;
  icon: string;
}

interface FullerPrinciplesPanelProps {
  principles: FullerPrinciple[];
  currentData: SimulationYear;
}

export default function FullerPrinciplesPanel({ principles, currentData }: FullerPrinciplesPanelProps) {
  const overallVitals = Object.values(currentData.vitals).reduce((s, v) => s + v, 0) / 6;
  const ephemeralScore = currentData.ephemeralScore * 100;
  const synergyScore = Math.min(100, overallVitals * 1.1);
  const spaceshipScore = Math.min(100, 100 - (currentData.co2ppm - 280) / (424 - 280) * 100 + 20);

  const scores: Record<string, number> = {
    "spaceship-earth": Math.max(0, spaceshipScore),
    "ephemeralization": ephemeralScore,
    "synergy": synergyScore,
    "design-science": (overallVitals + ephemeralScore) / 2,
  };

  return (
    <div className="flex flex-col h-full space-y-3">
      <div>
        <h2 className="hud-text text-cyan text-sm">FULLER PRINCIPLES</h2>
        <p className="hud-text text-muted-foreground text-[0.6rem]">DESIGN SCIENCE DOCTRINE</p>
      </div>

      <div className="flex-1 space-y-3">
        {principles.map((p) => {
          const IconComponent = ICONS[p.icon as keyof typeof ICONS] || Globe;
          const score = scores[p.id] || 0;
          const scoreColor = score < 40 ? "hsl(0, 80%, 55%)"
            : score < 70 ? "hsl(38, 95%, 55%)"
            : "hsl(140, 80%, 50%)";

          return (
            <div key={p.id} className="panel-border rounded p-3 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <IconComponent size={13} style={{ color: "hsl(185, 90%, 50%)" }} />
                  <span className="hud-text text-cyan text-xs">{p.title.toUpperCase()}</span>
                </div>
                <span className="hud-text font-bold text-sm" style={{ color: scoreColor }}>
                  {score.toFixed(0)}
                </span>
              </div>
              <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${score}%`,
                    background: `linear-gradient(90deg, ${scoreColor}88, ${scoreColor})`,
                    boxShadow: `0 0 6px ${scoreColor}44`,
                  }}
                />
              </div>
              <p className="hud-text text-muted-foreground text-[0.6rem] leading-relaxed">
                {p.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Synergy Notice */}
      {synergyScore > 80 && (
        <div className="panel-border-amber rounded p-2">
          <div className="hud-text text-amber text-[0.65rem]">
            SYNERGY THRESHOLD REACHED — Education improvements are cascading across health, food, and energy efficiency sectors.
          </div>
        </div>
      )}

      {ephemeralScore > 70 && (
        <div className="panel-border rounded p-2">
          <div className="hud-text text-cyan text-[0.65rem]">
            EPHEMERALIZATION ACTIVE — Technology multiplier is accelerating all resource allocation efficiency by {((ephemeralScore / 100 - 0.3) * 50).toFixed(0)}%.
          </div>
        </div>
      )}

      <div className="panel-border rounded p-2 text-center">
        <div className="hud-text text-[0.6rem] text-muted-foreground">DESIGN SCIENCE MANIFESTO</div>
        <p className="hud-text text-cyan text-[0.65rem] leading-relaxed mt-1">
          "Whether it is to be Utopia or Oblivion will be a touch-and-go relay race right up to the final moment."
        </p>
        <p className="hud-text text-muted-foreground text-[0.55rem] mt-1">— Buckminster Fuller, 1981</p>
      </div>
    </div>
  );
}
