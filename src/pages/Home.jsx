import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import BrowserFrame from "../components/BrowserFrame";
import CtaBand from "../components/CtaBand";
import { useReveal } from "../lib/useReveal";
import "./Home.css";

const BENEFITS = [
  {
    title: "Innovation",
    description:
      "Leveraging the latest in computational management and machine learning to model what stacks will do — not just what they did.",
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

  const scope = useReveal();

  return (
    <div ref={scope}>
      <Hero
        image="/images/hero-1.jpg"
        eyebrow="Predictive maintenance for PEM electrolysis"
        title="Intelligent monitoring for electrolysis stacks"
        text="Splitter builds advanced simulation and modeling solutions that optimize hydrogen production efficiency — and extend the life of the hardware behind it."
        primaryAction={{ text: "View our solutions", link: "/solutions/" }}
        secondaryAction={{ text: "About the team", link: "/about/" }}
      />

      <section className="section">
        <div className="container feature-grid">
          <div className="feature-copy" data-reveal>
            <span className="eyebrow">What we do</span>
            <h2>Precision engineering, made visible</h2>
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
          <div className="feature-media" data-reveal="0.12">
            <BrowserFrame
              src="/images/software.png"
              alt="The Splitter monitoring dashboard showing live stack telemetry, cell health and maintenance suggestions"
            />
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="benefits-head" data-reveal>
            <span className="eyebrow">Why partner with us</span>
            <h2>Built for operators, not demos</h2>
          </div>
          <div className="benefits-grid">
            {BENEFITS.map((b, i) => (
              <article className="benefit-card" key={b.title} data-reveal={i * 0.1 || undefined}>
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
