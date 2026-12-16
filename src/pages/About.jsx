import React, { useEffect } from "react";
import PageHeader from "../components/PageHeader";
import TeamMember from "../components/TeamMember";
import { initials } from "../lib/initials";
import "./About.css";

// TODO: photo and LinkedIn for Karan.

const TEAM = [
  {
    name: "Thomas Christmas",
    role: "Team Lead",
    linkedinUrl: "https://www.linkedin.com/in/thomas-christmas-553a90285/",
    imageSrc: "/images/team/thomas.jpg",
  },
  {
    name: "Charlie Johnston",
    role: "Technical Lead",
    linkedinUrl: "https://www.linkedin.com/in/charliej2005/",
    imageSrc: "/images/team/charlie.jpg",
  },
  {
    name: "Varvara Tolmach",
    role: "Data Scientist",
    linkedinUrl: "https://www.linkedin.com/in/varvara-tolmach-198877353/",
    imageSrc: "/images/team/varvara.jpg",
  },
  {
    name: "Zeynep Er",
    role: "Mechanical Engineer",
    linkedinUrl: "https://www.linkedin.com/in/zeynep-e-51569228b/",
    imageSrc: "/images/team/zeynep.jpg",
  },
  {
    name: "Benjamin Erdei",
    role: "Mechanical Engineer",
    linkedinUrl: "https://www.linkedin.com/in/benjamin-erdei-a2a8851bb/",
    imageSrc: "/images/team/benjamin.jpg",
  },
  {
    name: "Karan Pandey",
    role: "Mechanical Engineer",
  },
  {
    name: "Joseph Tham",
    role: "Mechanical Engineer",
    linkedinUrl: "https://www.linkedin.com/in/joseph-tham-779005357/",
    imageSrc: "/images/team/joseph.jpg",
  },
  {
    name: "Leonardo Charalambous",
    role: "Industrial Engineer",
    linkedinUrl: "https://www.linkedin.com/in/leonardo-charalambous-3a8aba28b/",
    imageSrc: "/images/team/leonardo.jpg",
  },
];

const JOIN_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScTZlqu7F2EkO7piDrE9N5xkvs4NTwttPqa9670gJ3hZb5sPw/viewform";

const FORMER_MEMBERS = [
  {
    name: "Trisztan Horvath",
    role: "Founder & Chemical Engineer",
    linkedinUrl: "https://www.linkedin.com/in/trisztan-horvath-a66216247/",
  },
  {
    name: "Alexandru Udrea",
    role: "Mechanical Engineer",
    linkedinUrl: "https://www.linkedin.com/in/alexandru-udrea-933756272/",
  },
  {
    name: "Rafael Marques Isakov",
    role: "Business Strategist",
    linkedinUrl: "https://www.linkedin.com/in/rafael-isakov/",
  },
];

const AWARDS = [
  {
    title: "EuroTeQaThon 2026",
    text: "Splitter represented TU/e at the EuroTeQaThon 2026, the international final of the EuroTeQ Collider, hosted at DTU in Copenhagen. Competing against teams from TUM, EPFL, DTU, École Polytechnique and TalTech, we were one of three winning teams and were awarded a €1000 prize.",
    imageSrc: "/images/euroteqathon.jpg",
    link: "https://euroteq.eurotech-universities.eu/news/euroteqathon-concludes-with-inspiring-student-solutions-for-sustainable-futures/",
    linkText: "Read the EuroTeQ article",
    imageAlt:
      "The Splitter team on stage holding their EuroTeQaThon 2026 award",
  },
  {
    title: "LeapSprong Demo-Day",
    text: "At the LeapSprong Demo-Day at the Energy Transition Campus Amsterdam, we won the University Challenge Team Audience Award. Beyond the award, what stood out most was the opportunity to connect with so many brilliant people working across the energy space, from industry leaders to fellow founders.",
    imageSrc: "/images/leapsprong.jpg",
    link: "https://www.leapsprong.com/report-out-2025-2026",
    linkText: "See the LeapSprong report",
    imageAlt: "Splitter team members receiving the LeapSprong Audience Award",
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
        lede={
          <>
            We are a dedicated team of engineering students focused on the
            future of sustainable energy through advanced modeling of
            electrolysis stacks. Splitter started in the Energy Transition track
            of TU/e's Honors Academy, and we're now heading a collaboration with{" "}
            <a
              href="https://phynix.now/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Phynix – Fire from Water
            </a>
            .
          </>
        }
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
          <span className="note">Eight members · TU Eindhoven</span>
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

          <div className="former-members">
            <h3>Former members</h3>
            <ul>
              {FORMER_MEMBERS.map((m) => (
                <li key={m.name}>
                  <a
                    href={m.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {m.name}
                  </a>
                  , {m.role}
                </li>
              ))}
            </ul>
          </div>

          <div className="join-card">
            <div>
              <h3>Join the team</h3>
              <p>
                We're recruiting TU/e students to join Splitter. We're
                especially looking for chemical engineers, but students from
                other disciplines are welcome to apply too.
              </p>
            </div>
            <a
              className="btn btn-primary"
              href={JOIN_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Apply to join
            </a>
          </div>
        </div>
      </section>

      <section className="photo-band">
        <img
          src="/images/team-photo.jpg"
          title="The Splitter team at GroeneWaterstofHuisNL 2026"
          alt="Five members of the Splitter team at GroeneWaterstofHuisNL 2026"
          loading="lazy"
        />
      </section>

      <section className="section">
        <div className="container">
          <h2 className="awards-title">Awards</h2>
          <div className="awards-grid">
            {AWARDS.map((a) => (
              <article className="award-card" key={a.title}>
                <img src={a.imageSrc} alt={a.imageAlt} loading="lazy" />
                <div className="award-body">
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                  <a
                    className="award-link"
                    href={a.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {a.linkText}
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path
                        d="M2.5 9.5 9.5 2.5M4.5 2.5h5v5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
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
              alternative, generating hydrogen from water, but it relies on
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
