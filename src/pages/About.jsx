import React, { useEffect } from "react";
import PageHeader from "../components/PageHeader";
import TeamMember from "../components/TeamMember";
import { initials } from "../lib/initials";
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

  return (
    <div>
      <PageHeader
        eyebrow="About us"
        title="The team behind Splitter"
        lede="We are a dedicated team of engineering students focused on the future of sustainable energy through advanced modeling of electrolysis stacks."
      >
        <div className="header-avatars">
          <span className="avatars" aria-hidden="true">
            {TEAM.map((m) =>
              m.imageSrc ? (
                <img key={m.name} src={m.imageSrc} alt="" />
              ) : (
                <span key={m.name} className="avatar-initials">
                  {initials(m.name)}
                </span>
              ),
            )}
          </span>
          <span className="note">
            Five engineers &amp; strategists · TU Eindhoven
          </span>
        </div>
      </PageHeader>

      <section className="section flush-top">
        <div className="container">
          <div className="team-head">
            <span className="eyebrow">The people</span>
            <h2>Meet the team</h2>
          </div>
          <div className="team-grid">
            {TEAM.map((member) => (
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

      <section className="section bg-light">
        <div className="container mission-grid">
          <div className="mission-copy">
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

          <aside id="contact" className="contact-card">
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
