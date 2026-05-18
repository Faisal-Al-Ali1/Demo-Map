import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useReducedMotion from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Wraps the page in Lenis inertia scrolling synced to GSAP ScrollTrigger.
 *
 * - Under prefers-reduced-motion, Lenis is NOT started (native scroll) and we
 *   only keep ScrollTrigger alive so reveal fallbacks still fire (spec §3.2).
 * - ScrollTrigger.refresh() runs after fonts + window load so pinned/scrubbed
 *   sections measure correctly (spec §3.1, risk in §8).
 */
export default function SmoothScroll({ children }) {
  const reduced = useReducedMotion();

  useEffect(() => {
    // Reduced motion: no smooth scroll, no rAF loop. ScrollTrigger still works
    // with native scroll for the collapsed fade fallbacks.
    if (reduced) {
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh);
      return () => window.removeEventListener("load", refresh);
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    // Late refresh after hero media / images settle.
    const lateRefresh = setTimeout(refresh, 1200);

    return () => {
      window.removeEventListener("load", refresh);
      clearTimeout(lateRefresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reduced]);

  return children;
}
