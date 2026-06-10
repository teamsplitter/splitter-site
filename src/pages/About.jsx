import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import TeamMember from "../components/TeamMember";
import { useReveal } from "../lib/useReveal";
import "./About.css";

const TEAM = [
  {
    name: "Alexandru Udrea",
    role: "Mechanical Engineer",
    linkedinUrl: "https://www.linkedin.com/in/alexandru-udrea-933756272/",
    imageSrc: "/images/team/member-1.jpg",
  },
  {
    name: "Charlie Johnston",
    role: "Software Developer",
    linkedinUrl: "https://www.linkedin.com/in/charliej2005/",
    imageSrc: "/images/team/member-2.jpg",
  },
  {
    name: "Thomas Christmas",
    role: "Software Developer",
    linkedinUrl: "https://www.linkedin.com/in/thomas-christmas-553a90285/",
    imageSrc: "/images/team/member-4.jpg",
  },
  {
    name: "Trisztan Horvath",
    role: "Chemical Engineer",
    linkedinUrl: "https://www.linkedin.com/in/trisztan-horvath-a66216247/",
    imageSrc: "/images/team/member-5.jpg",
  },
  {
    name: "Rafael Isakov",
    role: "Business Strategist",
    linkedinUrl: "https://www.linkedin.com/in/rafael-isakov/",
    imageSrc: "/images/team/member-6.jpg",
  },
];

function About() {
  useEffect(() => {
    document.title = "About Us • Splitter";
  }, []);

  const scope = useReveal();

  return (
    <div ref={scope}>
      {/* The team sheet: title block + people in one ruled panel,
          like the parts list of a technical drawing. */}
      <section className="sheet-wrap">
        <div className="container">
          <div className="team-sheet" data-reveal>
            <div className="sheet-cell sheet-title">
              <div>
                <span className="eyebrow">About us</span>
                <h1>The team behind Splitter</h1>
                <p className="lede">
                  We are a dedicated team of engineering students focused on
                  the future of sustainable energy through advanced modeling
                  of electrolysis stacks.
                </p>
              </div>
              <p className="sheet-meta">
                Eindhoven University of Technology — five disciplines, one
                stack.
              </p>
            </div>

            {TEAM.slice(0, 2).map((member) => (
              <TeamMember key={member.name} {...member} />
            ))}

            <div className="sheet-cell sheet-brand">
              <img src="/images/logo.png" alt="Splitter" />
              <div>
                <p>
                  Mechanical, chemical, software and strategy — pointed at one
                  machine.
                </p>
                <Link className="sheet-link" to="/about/#mission">
                  Our mission <span aria-hidden="true">↓</span>
                </Link>
              </div>
            </div>

            {TEAM.slice(2).map((member) => (
              <TeamMember key={member.name} {...member} />
            ))}
          </div>
        </div>
      </section>

      <section className="campus-band" aria-label="Eindhoven University of Technology campus">
        <img
          src="/images/hero-2.jpg"
          alt="The Eindhoven University of Technology campus on a clear day"
          loading="lazy"
        />
        <span className="campus-caption">
          Eindhoven University of Technology — where Splitter is built
        </span>
      </section>

      <section id="mission" className="section bg-light">
        <div className="container mission-grid">
          <div className="mission-copy" data-reveal>
            <span className="eyebrow">Our mission</span>
            <h2>Clean hydrogen needs trustworthy machines</h2>
            <p>
              The world runs on hydrogen, and several major industries spanning
              from agriculture to metallurgy depend almost entirely on a steady
              supply of it. The issue is, the majority of global hydrogen
              production stems from fossil fuels, creating carbon emissions and
              harming the environment. Electrolysis serves as a promising
              alternative, generating hydrogen from water — but it relies on
              complex systems that degrade unpredictably and are difficult to
              monitor in real time.
            </p>
            <p>
              Splitter tackles this issue by developing an advanced monitoring
              system that provides real-time insights into electrolyser
              performance, accelerating the adoption and increasing the
              efficiency of electrolysis for green hydrogen production. By
              building a system that facilitates transparency and ease of
              operation, we hope to refine the electrolysis process and shape
              the future of sustainable hydrogen production.
            </p>
            <p>
              We believe digital transformation is key to this goal. With
              high-fidelity machine learning models, operators can see inside
              their systems, predict failures before they happen, and run
              their plants at peak performance.
            </p>
          </div>

          <aside id="contact" className="contact-card" data-reveal="0.1">
            <h3>Contact us</h3>
            <dl>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href="mailto:contact@splitter.cc">contact@splitter.cc</a>
                </dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>
                  Eindhoven University of Technology
                  <br />
                  5612 AZ Eindhoven, the Netherlands
                </dd>
              </div>
              <div>
                <dt>Connect</dt>
                <dd>
                  <a
                    href="https://www.linkedin.com/company/106958885/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Splitter on LinkedIn
                  </a>
                </dd>
              </div>
            </dl>
            <a
              className="btn btn-primary contact-card-btn"
              href="https://maps.google.com/?q=Eindhoven+University+of+Technology"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
            </a>
          </aside>
        </div>
      </section>
    </div>
  );
}

export default About;
