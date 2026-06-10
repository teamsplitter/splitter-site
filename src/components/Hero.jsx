import React, { useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Hero({ eyebrow, title, text, primaryAction, secondaryAction, image }) {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }
      const hero = heroRef.current;

      // quiet entrance
      gsap.fromTo(
        hero.querySelectorAll(".hero-content > *"),
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power2.out", delay: 0.1 },
      );
      gsap.fromTo(
        hero.querySelector(".hero-image img"),
        { scale: 1.06 },
        { scale: 1, duration: 1.6, ease: "power2.out" },
      );

      // the one soft parallax
      gsap.to(hero.querySelector(".hero-image img"), {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: heroRef },
  );

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-image" aria-hidden="true">
        <img src={image} alt="" fetchPriority="high" />
      </div>
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container hero-content">
        {eyebrow && <span className="eyebrow hero-eyebrow">{eyebrow}</span>}
        <h1 className="hero-title">{title}</h1>
        <p className="hero-text">{text}</p>
        <div className="hero-actions">
          {primaryAction && (
            <Link to={primaryAction.link} className="btn btn-light">
              {primaryAction.text}
            </Link>
          )}
          {secondaryAction && (
            <Link to={secondaryAction.link} className="btn btn-outline-white">
              {secondaryAction.text}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export default Hero;
