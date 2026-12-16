import React, { useEffect } from "react";
import PageHeader from "../components/PageHeader";
import BrowserFrame from "../components/BrowserFrame";
import CtaBand from "../components/CtaBand";
import "./Solutions.css";

const STAGES = [
  {
    id: "monitor",
    num: "01",
    title: "Monitor",
    body: "Our monitoring system tracks the health of each electrolysis stack using an aggregate of live sensor values, including voltage, temperature and efficiency. By processing this data in real time, we can detect potential faults and early signs of degradation as they develop. This enables:",
    specs: [
      [
        "Stack health tracking",
        "Following voltage, temperature and efficiency across the stack.",
      ],
      ["Fault detection", "Flagging potential faults as soon as they appear."],
      [
        "Degradation tracking",
        "Identifying early signs of membrane and electrode wear.",
      ],
    ],
    media: (
      <BrowserFrame
        src="/images/dashboard.jpg"
        alt="The Splitter dashboard showing live stack health, cell condition and maintenance suggestions"
      />
    ),
    box: "frame",
    hint: "The Splitter dashboard, monitoring Stack 2 live",
  },
  {
    id: "model",
    num: "02",
    title: "Model",
    body: "Electricity prices change with the availability of wind and solar power, and following those changes without care can damage electrolyser cells. Our machine learning models are designed to suggest optimal load profiles that make use of cheap renewable energy while keeping degradation under control. This enables:",
    specs: [
      [
        "Load optimization",
        "Suggesting when to raise or lower load based on energy prices.",
      ],
      [
        "Degradation-aware operation",
        "Balancing hydrogen output against long-term wear on the stack.",
      ],
      [
        "Lower operating costs",
        "Reducing OPEX while meeting output expectations.",
      ],
    ],
    media: (
      <img
        src="/images/site-visit.jpg"
        alt="The Splitter team visiting the Phynix electrolysis platform in Eemshaven, with wind turbines behind"
        loading="lazy"
      />
    ),
    box: "photo",
    hint: "Visiting the Phynix electrolysis platform in Eemshaven",
  },
  {
    id: "forecast",
    num: "03",
    title: "Forecast",
    body: "Based on the predicted degradation of the stack, our system helps plan which components should be maintained and when. This approach to predictive maintenance helps in reducing downtime, lowering maintenance costs and extending the lifespan of expensive stack components. This enables:",
    specs: [
      [
        "Maintenance planning",
        "Scheduling interventions around predicted component health.",
      ],
      [
        "Reduced downtime",
        "Avoiding unplanned shutdowns through earlier intervention.",
      ],
      [
        "Cheaper hydrogen",
        "Longer stack lifetimes and lower maintenance costs per kilogram.",
      ],
    ],
    media: (
      <img
        src="/images/maintenance-suggestions.jpg"
        alt="Maintenance suggestions in the Splitter dashboard, such as replacing a degrading cell within a month and scheduled membrane checks in three months"
        loading="lazy"
      />
    ),
    box: "shot",
    hint: "Maintenance suggestions from the Splitter dashboard",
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
        title="Our solutions"
        lede="Advanced ML models and predictive analytics built for the hydrogen industry. Splitter helps electrolyser plants run longer, fail less and produce cheaper hydrogen."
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
            Hydrogen production emits around <b>920 million tonnes of CO₂</b>{" "}
            each year. Electrolysis offers a clean alternative, but electrolyser
            stacks degrade unpredictably and unplanned downtime is expensive.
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
              <h2>{s.title}</h2>
            </header>

            <div className={`chapter-body${i % 2 ? " flip" : ""}`}>
              <figure className="chapter-media">
                <div className={`${s.box}-box`} title={s.hint}>
                  {s.media}
                </div>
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
        title="Interested in Splitter?"
        text="Connect with our team to learn more about our modeling approach and explore collaboration opportunities."
        actionText="Get in touch"
        actionTo="/about/#contact"
      />
    </div>
  );
}

export default Solutions;
