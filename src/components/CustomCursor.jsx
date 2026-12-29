import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MOTION } from '../motion/motionTokens';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });
    const moveRingX = gsap.quickTo(ring, 'x', { duration: MOTION.quick, ease: 'power3.out' });
    const moveRingY = gsap.quickTo(ring, 'y', { duration: MOTION.quick, ease: 'power3.out' });
    const onMouseMove = (event) => {
      gsap.set(dot, { x: event.clientX, y: event.clientY });
      moveRingX(event.clientX);
      moveRingY(event.clientY);
    };
    const isInteractive = (element) => element.closest('a, button, [data-cursor="hover"]');
    const onMouseOver = (event) => {
      if (isInteractive(event.target)) {
        dot.classList.add('cursor-link');
        ring.classList.add('cursor-link');
      }
    };
    const onMouseOut = (event) => {
      if (isInteractive(event.target)) {
        dot.classList.remove('cursor-link');
        ring.classList.remove('cursor-link');
      }
    };
    const hide = () => gsap.to([dot, ring], { opacity: 0, duration: 0.2, overwrite: true });
    const show = () => gsap.to([dot, ring], { opacity: 1, duration: 0.2, overwrite: true });

    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);
    document.addEventListener('mouseleave', hide);
    document.addEventListener('mouseenter', show);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      document.removeEventListener('mouseleave', hide);
      document.removeEventListener('mouseenter', show);
      window.removeEventListener('mousemove', onMouseMove);
      gsap.killTweensOf([dot, ring]);
    };
  }, []);

  return <><div ref={dotRef} className="cursor-dot" aria-hidden="true" /><div ref={ringRef} className="cursor-ring" aria-hidden="true" /></>;
}
