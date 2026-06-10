import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
  Quiet scroll reveals: any element with [data-reveal] inside the returned
  scope fades and rises ~22px once, when it enters the viewport.
  data-reveal="0.15" adds a small delay for staggering within a row.
  Skipped entirely under prefers-reduced-motion.
*/
export function useReveal() {
  const scope = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }
      const els = scope.current?.querySelectorAll("[data-reveal]") ?? [];
      els.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            delay: Number(el.dataset.reveal) || 0,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });
    },
    { scope },
  );

  return scope;
}
