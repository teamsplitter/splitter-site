import React, { useEffect } from "react";
import PageHeader from "../components/PageHeader";
import SolutionRow from "../components/SolutionRow";
import {
  StackFigure,
  AnomalyFigure,
  EfficiencyFigure,
} from "../components/SolutionFigures";
import CtaBand from "../components/CtaBand";
import { useReveal } from "../lib/useReveal";
import "./Solutions.css";

function Solutions() {
  useEffect(() => {
    document.title = "Solutions • Splitter";
  }, []);

  const scope = useReveal();

  return (
    <div ref={scope}>
      <PageHeader
        eyebrow="Solutions"
        title="Models built for the hydrogen industry"
        lede="Advanced machine learning and predictive analytics, applied to the systems that make green hydrogen possible."
      />

      <section className="section flush-top">
        <div className="container solutions-stack">
          <SolutionRow
            eyebrow="01 — Modeling"
            title="Electrolysis stack modeling"
            media={<StackFigure />}
          >
            <p>
              We develop high-precision machine learning models that capture
              the electrochemical, thermal and fluid-dynamic behaviour of
              electrolysis stacks. This enables:
            </p>
            <ul className="solution-list">
              <li>
                <strong>Thermal management</strong> — predicting hotspots and
                optimizing cooling strategies.
              </li>
              <li>
                <strong>Performance analysis</strong> — understanding
                voltage–current characteristics under varying loads.
              </li>
              <li>
                <strong>Degradation tracking</strong> — monitoring the health
                of membranes and electrodes over time.
              </li>
            </ul>
          </SolutionRow>

          <SolutionRow
            eyebrow="02 — Maintenance"
            title="Predictive maintenance"
            flip
            media={<AnomalyFigure />}
          >
            <p>
              By processing real-time sensor data through our
              anomaly-detection models, we identify patterns that indicate
              early-stage faults — before they become failures.
            </p>
            <p>
              This approach to maintenance reduces downtime and extends the
              lifespan of the most expensive stack components, so service
              happens on your schedule rather than the stack's.
            </p>
          </SolutionRow>

          <SolutionRow
            eyebrow="03 — Optimization"
            title="Operational optimization"
            media={<EfficiencyFigure />}
          >
            <p>
              Our models identify optimal operating parameters to balance
              hydrogen production efficiency with energy consumption —
              minimizing standard OPEX while meeting output expectations.
            </p>
            <p>
              The result is a clear, defensible answer to a daily question:
              how hard should this stack be running right now?
            </p>
          </SolutionRow>
        </div>
      </section>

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
