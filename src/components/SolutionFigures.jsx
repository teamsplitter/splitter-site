import React from "react";

/*
  One visual language for the Solutions page: three flat figures drawn
  like a good engineering report — same palette, same stroke weights,
  same caption pattern. No photos, no screenshots, no theatrics.
*/

function Figure({ caption, label, children }) {
  return (
    <figure className="solution-figure" aria-label={label}>
      <svg viewBox="0 0 520 340" role="img">
        {children}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/* Fig. 01 — PEM cell cross-section */
export function StackFigure() {
  return (
    <Figure
      label="Diagram of a PEM electrolysis cell: water in, hydrogen and oxygen out, with sensor points marked"
      caption="Fig. 01 — A PEM cell, layer by layer: water in, hydrogen and oxygen out, every layer modeled."
    >
      {/* layers: plate | GDL | catalyst | membrane | catalyst | GDL | plate */}
      <rect className="f-navy" x="192" y="78" width="26" height="180" rx="4" />
      <rect className="f-sky-soft" x="224" y="86" width="14" height="164" rx="3" />
      <rect className="f-sky-mid" x="244" y="92" width="8" height="152" rx="2" />
      <rect className="f-sky" x="258" y="86" width="6" height="164" rx="2" />
      <rect className="f-sky-mid" x="270" y="92" width="8" height="152" rx="2" />
      <rect className="f-sky-soft" x="284" y="86" width="14" height="164" rx="3" />
      <rect className="f-navy" x="304" y="78" width="26" height="180" rx="4" />

      {/* water in */}
      <line className="flow" x1="74" y1="168" x2="178" y2="168" />
      <path className="flow-head" d="M170 161 L182 168 L170 175" />
      <text className="lbl" x="74" y="152">H₂O in</text>

      {/* gases out */}
      <line className="flow" x1="231" y1="74" x2="231" y2="40" />
      <path className="flow-head" d="M224 50 L231 38 L238 50" />
      <text className="lbl lbl-navy" x="214" y="28">2H₂</text>

      <line className="flow" x1="291" y1="74" x2="291" y2="40" />
      <path className="flow-head" d="M284 50 L291 38 L298 50" />
      <text className="lbl lbl-navy" x="280" y="28">O₂</text>

      {/* membrane callout */}
      <line className="leader" x1="261" y1="120" x2="356" y2="84" />
      <circle className="marker-ring" cx="261" cy="120" r="6" />
      <text className="lbl lbl-sky" x="362" y="88">PEM membrane</text>

      {/* sensor callout */}
      <circle className="marker-dot" cx="317" cy="186" r="3.5" />
      <circle className="marker-ring" cx="317" cy="186" r="8" />
      <line className="leader" x1="325" y1="186" x2="384" y2="186" />
      <text className="lbl" x="390" y="190">V · T · I sensed</text>

      {/* plates callout */}
      <line className="leader" x1="205" y1="262" x2="205" y2="288" />
      <text className="lbl lbl-muted" x="120" y="306">Bipolar plates</text>
    </Figure>
  );
}

/* Fig. 02 — anomaly detection time series */
export function AnomalyFigure() {
  return (
    <Figure
      label="Chart of live telemetry drifting out of its learned normal band and being flagged days before the failure threshold"
      caption="Fig. 02 — Telemetry leaves its learned band days before any failure threshold is reached."
    >
      {[70, 130, 190, 250].map((y) => (
        <line key={y} className="grid" x1="64" y1={y} x2="488" y2={y} />
      ))}
      <line className="axis" x1="64" y1="36" x2="64" y2="292" />
      <line className="axis" x1="64" y1="292" x2="488" y2="292" />

      {/* learned normal band */}
      <path
        className="f-sky-soft"
        d="M64 128 C150 120 230 136 320 128 C380 123 440 130 488 126
           L488 180 C440 184 380 177 320 182 C230 190 150 174 64 182 Z"
      />
      <text className="lbl lbl-sky" x="78" y="120">Learned normal band</text>

      {/* failure threshold */}
      <line className="dash" x1="64" y1="58" x2="488" y2="58" />
      <text className="lbl lbl-muted" x="488" y="48" textAnchor="end">
        Failure threshold
      </text>

      {/* live signal drifting out */}
      <path
        className="curve-navy"
        d="M64 158 C100 150 130 162 165 154 C200 147 230 165 265 156
           C295 149 320 160 345 152 C370 144 395 128 420 108
           C440 92 465 76 488 64"
      />

      {/* the flag */}
      <line className="dash" x1="400" y1="120" x2="400" y2="292" />
      <circle className="marker-ring" cx="400" cy="120" r="9" />
      <circle className="marker-dot" cx="400" cy="120" r="3.5" />
      <text className="lbl lbl-navy" x="296" y="98">Flagged here —</text>
      <text className="lbl lbl-muted" x="296" y="116">days of margin left</text>

      <text className="lbl lbl-muted" x="488" y="316" textAnchor="end">
        Time →
      </text>
    </Figure>
  );
}

/* Fig. 03 — operating point */
export function EfficiencyFigure() {
  return (
    <Figure
      label="Chart balancing hydrogen output against energy per kilogram to find the optimal operating window"
      caption="Fig. 03 — Balancing hydrogen output against energy draw to find the operating window."
    >
      {[70, 130, 190, 250].map((y) => (
        <line key={y} className="grid" x1="64" y1={y} x2="488" y2={y} />
      ))}
      <line className="axis" x1="64" y1="36" x2="64" y2="292" />
      <line className="axis" x1="64" y1="292" x2="488" y2="292" />

      {/* recommended operating window */}
      <rect className="f-sky-soft" x="296" y="36" width="84" height="256" />
      <text className="lbl lbl-sky" x="338" y="56" textAnchor="middle">
        Operating window
      </text>

      {/* hydrogen output: rises then plateaus */}
      <path
        className="curve-navy"
        d="M64 268 C140 240 190 150 264 116 C312 94 380 86 488 82"
      />
      <text className="lbl lbl-navy" x="84" y="236">H₂ output</text>

      {/* energy per kg: falls then climbs */}
      <path
        className="curve-sky"
        d="M64 96 C150 170 220 208 300 210 C368 211 432 184 488 140"
      />
      <text className="lbl lbl-muted" x="128" y="96">Energy per kg</text>

      {/* optimum marker */}
      <line className="dash" x1="338" y1="104" x2="338" y2="292" />
      <circle className="marker-ring" cx="338" cy="104" r="9" />
      <circle className="marker-dot" cx="338" cy="104" r="3.5" />

      <text className="lbl lbl-muted" x="488" y="316" textAnchor="end">
        Stack load →
      </text>
    </Figure>
  );
}
