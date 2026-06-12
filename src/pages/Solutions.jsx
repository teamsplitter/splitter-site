import React, { useEffect } from "react";
import PageHeader from "../components/PageHeader";
import BrowserFrame from "../components/BrowserFrame";
import CtaBand from "../components/CtaBand";
import "./Solutions.css";

const STAGES = [
  {
    id: "monitor",
    num: "01",
    kicker: "Real-time health",
    title: "Monitor",
    summary: "Every cell of the stack, watched in real time.",
    body: "Stack health is tracked through an aggregate of live values — voltage, temperature, efficiency — so potential faults and degradation risks are detected as they emerge, not at the next inspection.",
    specs: [
      ["Live stack health", "voltage, temperature and efficiency, aggregated per cell."],
      ["Fault detection", "potential faults flagged in real time."],
      ["Degradation risks", "early indicators surfaced before they become damage."],
    ],
    media: (
      <BrowserFrame
        src="/images/software.png"
        alt="The Splitter dashboard tracking live stack health, cell condition and maintenance suggestions"
      />
    ),
    photo: false,
    caption: "The Splitter control room — stack health, live.",
  },
  {
    id: "model",
    num: "02",
    kicker: "Optimal load",
    title: "Model",
    summary: "Run on cheap renewables — without paying for it in degradation.",
    body: "Energy prices swing with the wind and sun, and chasing them blindly damages electrolyser cells. Our models suggest optimal load profiles that capture cheap renewable energy without driving excessive degradation — a step beyond reactive operation.",
    specs: [
      ["Load profiles", "run harder when energy is cheap, spare the stack when it isn't."],
      ["Degradation aware", "every suggestion weighs production value against cell wear."],
      ["Beyond reactive", "decisions made before damage, not after alarms."],
    ],
    media: (
      <img
        src="/images/wind-energy.jpg"
        alt="A wind farm under a blue sky — the fluctuating renewable energy that drives electrolysis"
        loading="lazy"
      />
    ),
    photo: true,
    caption: "Cheap renewable supply sets the opportunity; the model sets the load.",
  },
  {
    id: "forecast",
    num: "03",
    kicker: "Planned maintenance",
    title: "Forecast",
    summary: "Maintenance that is planned, not suffered.",
    body: "The system plans what is maintained and when, based on where degradation is heading. Downtime shrinks, maintenance costs fall, and the cost-effectiveness of electrolysis improves with them.",
    specs: [
      ["What and when", "interventions planned around predicted component health."],
      ["Less downtime", "service scheduled on your terms — downtime is expensive."],
      ["Cheaper hydrogen", "longer-lived stacks and lower maintenance costs per kilogram."],
    ],
    media: (
      <img
        src="/images/hero-1.jpg"
        alt="A PEM electrolyser stack in an industrial test bay"
        loading="lazy"
      />
    ),
    photo: true,
    caption: "The asset itself — a PEM electrolyser stack in its test bay.",
  },
];

function jumpTo(e, id) {
  e.preventDefault();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
}

function Solutions() {
  useEffect(() => {
    document.title = "Solutions • Splitter";
  }, []);

  return (
    <div>
      <PageHeader
        eyebrow="Solutions"
        title="Monitor. Model. Forecast."
        lede="Splitter is a machine-learning powered predictive maintenance system for PEM electrolysis — real-time, actionable insight into electrolyser performance, in three stages."
      >
        <nav className="solution-jump" aria-label="Stages on this page">
          {STAGES.map((s) => (
            <a key={s.id} href={`#${s.id}`} onClick={(e) => jumpTo(e, s.id)}>
              <b>{s.num}</b>
              {s.title}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="context-strip">
        <div className="container context-inner">
          <span className="context-label">Why it matters</span>
          <p>
            <b>920 million tonnes of CO₂ a year</b> — hydrogen production
            out-emits Germany. Electrolysis is the only clean alternative, but
            stacks degrade unpredictably and downtime is expensive.
          </p>
        </div>
      </div>

      {STAGES.map((s, i) => (
        <section
          className={`chapter${i % 2 ? " alt" : ""}`}
          id={s.id}
          key={s.id}
        >
          <div className="container">
            <header className="chapter-head">
              <span className="chapter-num" aria-hidden="true">
                {s.num}
              </span>
              <div>
                <span className="eyebrow">{s.kicker}</span>
                <h2>{s.title}</h2>
                <p className="chapter-summary">{s.summary}</p>
              </div>
            </header>

            <div className={`chapter-body${i % 2 ? " flip" : ""}`}>
              <figure className="chapter-media">
                <div className={s.photo ? "photo-box" : "frame-box"}>
                  {s.media}
                </div>
                <figcaption className="media-caption">{s.caption}</figcaption>
              </figure>

              <div className="chapter-detail">
                <p>{s.body}</p>
                <dl className="spec-list">
                  {s.specs.map(([term, desc]) => (
                    <div key={term}>
                      <dt>{term}</dt>
                      <dd>{desc}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>
      ))}

      <CtaBand
        title="Run longer. Fail less."
        text="We make electrolyser plants produce cheaper hydrogen — and we aim to pilot Splitter on a 2.5 MW offshore-connected PEM platform. Connect with the team to explore collaboration."
        actionText="Get in touch"
        actionTo="/about/#contact"
      />
    </div>
  );
}

export default Solutions;
