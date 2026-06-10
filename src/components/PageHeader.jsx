import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
  Plain variant: a quiet canvas band with eyebrow + title + lede.
  With `image`: a full-bleed photo hero (navy overlay, white text),
  matching the Home hero's treatment — entrance + one soft parallax.
*/
function PageHeader({ eyebrow, title, lede, image, caption }) {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      if (!image) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }
      const root = rootRef.current;

      gsap.fromTo(
        root.querySelectorAll(".page-hero-text > *, .page-hero-caption"),
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.1, ease: "power2.out", delay: 0.05 },
      );
      gsap.fromTo(
        root.querySelector(".page-hero-img img"),
        { scale: 1.06 },
        { scale: 1, duration: 1.5, ease: "power2.out" },
      );
      gsap.to(root.querySelector(".page-hero-img img"), {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: rootRef, dependencies: [image] },
  );

  if (!image) {
    return (
      <div className="page-header">
        <div className="container">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1>{title}</h1>
          {lede && <p className="lede">{lede}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="page-header has-hero" ref={rootRef}>
      <div className="page-hero-img" aria-hidden="true">
        <img src={image} alt="" fetchPriority="high" />
      </div>
      <div className="page-hero-overlay" aria-hidden="true" />
      <div className="container page-hero-content">
        <div className="page-hero-text">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1>{title}</h1>
          {lede && <p className="lede">{lede}</p>}
        </div>
        {caption && <p className="page-hero-caption">{caption}</p>}
      </div>
    </div>
  );
}

export default PageHeader;
