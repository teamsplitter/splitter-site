import React, { useEffect } from "react";
import PageHeader from "../components/PageHeader";
import SolutionRow from "../components/SolutionRow";
import BrowserFrame from "../components/BrowserFrame";
import CtaBand from "../components/CtaBand";
import "./Solutions.css";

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
      />

      <section className="section flush-top">
        <div className="container solutions-stack">
          <SolutionRow
            eyebrow="01 — Modeling"
            title="Electrolysis stack modeling"
            media={
              <figure className="solution-photo">
                <img
                  src="/images/hero-1.jpg"
                  alt="A PEM electrolyser stack in an industrial test bay"
                  loading="lazy"
                />
              </figure>
            }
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
            media={
              <BrowserFrame
                src="/images/software.png"
                alt="The Splitter dashboard ranking maintenance suggestions next to live cell health data"
              />
            }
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
            media={
              <figure className="solution-photo">
                <img
                  src="/images/wind-energy.jpg"
                  alt="A wind farm under a blue sky — the renewable energy that drives green hydrogen production"
                  loading="lazy"
                />
              </figure>
            }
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
