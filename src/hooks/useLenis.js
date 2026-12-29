/**
 * useLenis.js — Fixed Smooth Scroll Hook
 *
 * FIX #5: Exposes lenis instance on window.__lenis__ so useJourneyEngine
 *         can subscribe to Lenis scroll events instead of native window.scrollY.
 *         This eliminates the scroll position lag between Lenis's virtual
 *         position and the raw DOM scroll.
 */

import { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useLenis(frameAdvanceRef) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const lenis = new Lenis({
      duration:        1.2,
      easing:          (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation:     'vertical',
      smoothWheel:     true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    /* FIX #5: Expose on window so useJourneyEngine can subscribe
       to the Lenis scroll event instead of native window.scrollY.
       Using 'scroll' on lenis gives the virtual (smoothed) position,
       which matches what the user actually sees on screen. */
    window.__lenis__ = lenis;
    window.dispatchEvent(new Event('lenis-ready'));

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      if (document.hidden) return;
      const timestamp = time * 1000;
      lenis.raf(timestamp);
      frameAdvanceRef?.current?.(timestamp);
    };
    gsap.ticker.add(tick);

    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis__ = null;
      window.dispatchEvent(new Event('lenis-ready'));
    };
  }, [frameAdvanceRef]);

  return lenisRef;
}

/**
 * scrollTo — Programmatic smooth scroll
 * Usage: scrollTo('#section-work', { offset: -80 })
 */
export function scrollTo(target, options = {}) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.__lenis__ && !reducedMotion) {
    window.__lenis__.scrollTo(target, { duration: 1.4, ...options });
  } else {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  }
}
