import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import useReducedMotion from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Scroll-triggered reveal. Direction-agnostic (vertical only) so it is safe
 * under RTL. Set `stagger` to animate direct children in sequence.
 *
 * Props: as, className, y (default 28), delay, stagger, once (default true).
 */
export default function Reveal({
  as: Tag = "div",
  className = "",
  children,
  y = 28,
  delay = 0,
  stagger = 0,
  once = true,
  ...rest
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const targets = stagger ? el.children : el;

      if (reduced) {
        // Collapsed fallback: short opacity fade, no transform (spec §3.2).
        gsap.fromTo(
          targets,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.15,
            stagger: stagger || 0,
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          },
        );
        return;
      }

      gsap.fromTo(
        targets,
        { opacity: 0, y, willChange: "transform, opacity" },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay,
          ease: "power3.out",
          stagger: stagger || 0,
          clearProps: "willChange",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: once
              ? "play none none none"
              : "play none none reverse",
          },
        },
      );
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
