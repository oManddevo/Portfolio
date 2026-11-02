import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

// Scroll-linked section transition (modeled on spaceship.com's section changes): elements marked
// `data-reveal` rise and fade in as the section enters, and the whole section dims and drifts up as it leaves,
// so neighbouring sections cross-fade. The exit starts only once the section's last content is in the upper half
// of the screen, so nothing dims while it is still being read. Skipped when the visitor prefers reduced motion.
export function useSectionTransition(sectionRef) {
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          section.querySelectorAll("[data-reveal]"),
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            stagger: 0.12,
            scrollTrigger: { trigger: section, start: "top 90%", end: "top 30%", scrub: 0.6 },
          },
        );
        gsap.fromTo(
          section,
          { opacity: 1, y: 0, scale: 1 },
          {
            opacity: 0.25,
            y: -40,
            scale: 0.985,
            ease: "none",
            transformOrigin: "50% 100%",
            immediateRender: false,
            scrollTrigger: { trigger: section, start: "bottom 55%", end: "bottom 5%", scrub: 0.6 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );
}
