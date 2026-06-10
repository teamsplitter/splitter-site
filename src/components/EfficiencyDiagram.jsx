import React from "react";

/*
  A calm, flat diagram: hydrogen output vs. energy draw across stack load,
  with the recommended operating window marked. Styled like a figure from
  a good engineering report — no glow, no animation theatrics.
*/
function EfficiencyDiagram() {
  return (
    <figure className="efficiency-diagram" aria-label="Diagram: finding the optimal operating point between hydrogen output and energy cost">
      <svg viewBox="0 0 520 340" role="img">
        {/* gridlines */}
        {[70, 130, 190, 250].map((y) => (
          <line key={y} x1="64" y1={y} x2="488" y2={y} className="grid" />
        ))}
        {/* axes */}
        <line x1="64" y1="36" x2="64" y2="292" className="axis" />
        <line x1="64" y1="292" x2="488" y2="292" className="axis" />

        {/* recommended operating window */}
        <rect x="296" y="36" width="84" height="256" className="window" />
        <text x="338" y="56" textAnchor="middle" className="label accent">
          Operating window
        </text>

        {/* hydrogen output: rises then plateaus */}
        <path
          className="curve primary"
          d="M64 268 C140 240 190 150 264 116 C312 94 380 86 488 82"
        />
        <text x="124" y="206" className="label navy">
          H₂ output
        </text>

        {/* energy per kg: falls then climbs */}
        <path
          className="curve secondary"
          d="M64 96 C150 170 220 208 300 210 C368 211 432 184 488 140"
        />
        <text x="128" y="100" className="label muted">
          Energy per kg
        </text>

        {/* optimum marker */}
        <line x1="338" y1="104" x2="338" y2="292" className="drop" />
        <circle cx="338" cy="104" r="9" className="marker-ring" />
        <circle cx="338" cy="104" r="3.5" className="marker" />

        {/* axis labels */}
        <text x="488" y="316" textAnchor="end" className="label muted">
          Stack load →
        </text>
      </svg>
      <figcaption>
        Fig. — balancing hydrogen output against energy draw to find the
        optimal operating point.
      </figcaption>
    </figure>
  );
}

export default EfficiencyDiagram;
