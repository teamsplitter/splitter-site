import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/images/logo.png" alt="Splitter" />
            <p>
              Intelligent monitoring solutions for electrolysis stacks —
              optimizing hydrogen production efficiency and longevity.
            </p>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/solutions/">Solutions</Link>
              </li>
              <li>
                <Link to="/about/">About us</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="mailto:contact@splitter.cc">contact@splitter.cc</a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/106958885/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 448 512"
                    aria-hidden="true"
                  >
                    <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
                  </svg>
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=Eindhoven+University+of+Technology"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  TU Eindhoven, NL
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-legal">
          <p>&copy; {currentYear} Team Splitter. All rights reserved.</p>
          <p>Built at Eindhoven University of Technology.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
