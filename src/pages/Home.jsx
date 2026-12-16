import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import CtaBand from "../components/CtaBand";
import "./Home.css";

const BENEFITS = [
  {
    title: "Innovation",
    description:
      "Using the latest in computational modeling and machine learning to predict how stacks will perform over time.",
  },
  {
    title: "Reliability",
    description:
      "Robust models tested against rigorous industrial standards, built to be trusted in day-to-day operations.",
  },
  {
    title: "Efficiency",
    description:
      "Optimized energy consumption for greener hydrogen production, with output targets still met.",
  },
];

function Home() {
  useEffect(() => {
    document.title = "Home • Splitter";
  }, []);

  return (
    <div>
      <Hero
        image="/images/hero-1.jpg"
        eyebrow="Predictive maintenance for green hydrogen production"
        title="Intelligent monitoring for electrolysis stacks"
        text="Team Splitter creates advanced simulation and modeling solutions to optimize hydrogen production efficiency and longevity."
        primaryAction={{ text: "View our solutions", link: "/solutions/" }}
        secondaryAction={{ text: "About the team", link: "/about/" }}
      />

      <section className="section">
        <div className="container feature-grid">
          <div className="feature-copy">
            <span className="eyebrow">What we do</span>
            <h2>Precision engineering</h2>
            <p>
              We're designing robust stack management technology that provides
              a real-time virtual representation of physical electrolysis
              stacks. By integrating sensor data with custom ML models, we
              deliver effective predictive maintenance and operational
              optimization at scale.
            </p>
            <p>
              We bridge the gap between theoretical design and real-world
              performance, so industrial partners can maximize the value of
              their assets.
            </p>
            <Link to="/solutions/" className="text-link">
              Learn more about our technology
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
          <figure className="feature-photo">
            <img
              src="/images/euroteqathon-pitch.jpg"
              title="Charlie pitching Splitter at the EuroTeQaThon 2026"
              alt="Charlie Johnston presenting Splitter's live stack telemetry on stage at the EuroTeQaThon 2026"
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="benefits-head">
            <h2>Why partner with us?</h2>
          </div>
          <div className="benefits-grid">
            {BENEFITS.map((b, i) => (
              <article className="benefit-card" key={b.title}>
                <span className="benefit-index">{String(i + 1).padStart(2, "0")}</span>
                <h3>{b.title}</h3>
                <p>{b.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Curious what your stacks are telling you?"
        text="Connect with our team to learn more about our modeling approach and explore collaboration opportunities."
        actionText="Get in touch"
        actionTo="/about/#contact"
      />
    </div>
  );
}

export default Home;
