import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/solutions/", label: "Solutions" },
  { to: "/about/", label: "About us" },
];

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const linkClass = ({ isActive }) => `nav-link${isActive ? " active" : ""}`;

  return (
    <header className="site-header">
      <div className="container header-content">
        <Link to="/" className="logo" aria-label="Splitter home">
          <img src="/images/logo.png" alt="Splitter" />
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/about/#contact" className="btn btn-light nav-cta">
            Get in touch
          </Link>
        </nav>

        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-nav" className={`mobile-nav${open ? " open" : ""}`}>
        <nav className="container" aria-label="Mobile">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={linkClass}
              onClick={close}
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/about/#contact"
            className="btn btn-light mobile-nav-cta"
            onClick={close}
          >
            Get in touch
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
