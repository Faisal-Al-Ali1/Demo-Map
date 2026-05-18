import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import useReducedMotion from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Thin fixed top progress bar tracking page scroll. Hidden on reduced motion. */
export default function ScrollProgress() {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !ref.current) return;
      gsap.fromTo(
        ref.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3,
          },
        },
      );
    },
    { dependencies: [reduced] },
  );

  if (reduced) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none"
      aria-hidden="true"
    >
      <div
        ref={ref}
        className="h-full w-full bg-sky-500 origin-left"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
