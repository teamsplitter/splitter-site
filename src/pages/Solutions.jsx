import React, { useEffect } from "react";
import PageHeader from "../components/PageHeader";
import BrowserFrame from "../components/BrowserFrame";
import CtaBand from "../components/CtaBand";
import "./Solutions.css";

const CHAPTERS = [
  {
    id: "modeling",
    num: "01",
    kicker: "Modeling",
    title: "Electrolysis stack modeling",
    pill: "Stack modeling",
    summary: "A living reference for what your hardware should be doing.",
    body: "We develop high-precision machine learning models that capture the electrochemical, thermal and fluid-dynamic behaviour of electrolysis stacks — cell by cell, under any load.",
    specs: [
      ["Thermal management", "predicting hotspots and optimizing cooling strategies."],
      ["Performance analysis", "voltage–current characteristics under varying loads."],
      ["Degradation tracking", "the health of membranes and electrodes over time."],
    ],
    media: (
      <img
        src="/images/hero-1.jpg"
        alt="A PEM electrolyser stack in an industrial test bay"
        loading="lazy"
      />
    ),
    photo: true,
    caption: "A PEM electrolyser stack in its test bay.",
  },
  {
    id: "maintenance",
    num: "02",
    kicker: "Maintenance",
    title: "Predictive maintenance",
    pill: "Predictive maintenance",
    summary: "Service on your schedule — not the stack's.",
    body: "Real-time sensor data flows through anomaly-detection models that recognize the patterns of early-stage faults — so intervention happens before failure, not after.",
    specs: [
      ["Anomaly detection", "live telemetry scored against learned baselines."],
      ["Early warnings", "emerging faults surfaced while they are still cheap to fix."],
      ["Longer lifespans", "less downtime, more life from the most expensive components."],
    ],
    media: (
      <BrowserFrame
        src="/images/software.png"
        alt="The Splitter dashboard ranking maintenance suggestions next to live cell health data"
      />
    ),
    photo: false,
    caption: "The Splitter control room — maintenance suggestions ranked by urgency.",
  },
  {
    id: "optimization",
    num: "03",
    kicker: "Optimization",
    title: "Operational optimization",
    pill: "Operational optimization",
    summary: "The operating point where output, energy and longevity meet.",
    body: "Our models identify the operating parameters that balance hydrogen production efficiency with energy consumption — minimizing standard OPEX while meeting output expectations.",
    specs: [
      ["Efficiency mapping", "hydrogen output versus energy draw, across the whole envelope."],
      ["Load strategy", "when to push the stack, and when to spare it."],
      ["OPEX control", "production targets met for less energy."],
    ],
    media: (
      <img
        src="/images/wind-energy.jpg"
        alt="A wind farm under a blue sky — the renewable energy that drives green hydrogen production"
        loading="lazy"
      />
    ),
    photo: true,
    caption: "Renewable supply sets the rhythm — the models set the operating point.",
  },
];

const LOOP = ["Sense", "Model", "Predict", "Optimize"];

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
        title="Models built for the hydrogen industry"
        lede="Advanced machine learning and predictive analytics, applied to the systems that make green hydrogen possible."
      >
        <nav className="solution-jump" aria-label="Solutions on this page">
          {CHAPTERS.map((c) => (
            <a key={c.id} href={`#${c.id}`} onClick={(e) => jumpTo(e, c.id)}>
              <b>{c.num}</b>
              {c.pill}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="loop-strip">
        <div className="container loop-inner">
          <span className="loop-label">One loop</span>
          {LOOP.map((step, i) => (
            <React.Fragment key={step}>
              <span className="loop-step">
                <b>{i + 1}</b>
                {step}
              </span>
              {i < LOOP.length - 1 && (
                <span className="loop-arrow" aria-hidden="true">
                  →
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {CHAPTERS.map((c, i) => (
        <section
          className={`chapter${i % 2 ? " alt" : ""}`}
          id={c.id}
          key={c.id}
        >
          <div className="container">
            <header className="chapter-head">
              <span className="chapter-num" aria-hidden="true">
                {c.num}
              </span>
              <div>
                <span className="eyebrow">{c.kicker}</span>
                <h2>{c.title}</h2>
                <p className="chapter-summary">{c.summary}</p>
              </div>
            </header>

            <div className={`chapter-body${i % 2 ? " flip" : ""}`}>
              <figure className="chapter-media">
                <div className={c.photo ? "photo-box" : "frame-box"}>
                  {c.media}
                </div>
                <figcaption className="media-caption">{c.caption}</figcaption>
              </figure>

              <div className="chapter-detail">
                <p>{c.body}</p>
                <dl className="spec-list">
                  {c.specs.map(([term, desc]) => (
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
        title="Interested in Splitter?"
        text="Connect with our team to learn more about our modeling approach and explore collaboration opportunities."
        actionText="Get in touch"
        actionTo="/about/#contact"
      />
    </div>
  );
}

export default Solutions;
