/** Tracks Lenis scroll and pointer state without starting a separate animation loop. */

import { useRef, useEffect, useCallback } from 'react';

/* ── Station definitions ── */
export const STATIONS = [
  { id: 'hero',        threshold: 0.00, z:    0, label: 'Entry' },
  { id: 'stats',       threshold: 0.17, z:  -22, label: 'Stats' },
  { id: 'philosophy',  threshold: 0.34, z:  -44, label: 'Philosophy' },
  { id: 'bento',       threshold: 0.51, z:  -66, label: 'What I Do' },
  { id: 'stack',       threshold: 0.68, z:  -88, label: 'Stack' },
  { id: 'cta',         threshold: 0.85, z: -110, label: 'CTA' },
];

const CAMERA_START_Z = 50;
const CAMERA_END_Z   = -110;

const lerp         = (a, b, t) => a + (b - a) * t;
const easeOutCubic = (t) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);

export function useJourneyEngine() {
  const scrollProgress = useRef(0);
  const cameraTargetZ  = useRef(CAMERA_START_Z);
  const cameraCurrentZ = useRef(CAMERA_START_Z);
  const velocity       = useRef(0);
  const speed          = useRef(0);
  const activeStation  = useRef('hero');
  const mouse          = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  const sectionCallbacks = useRef({});
  const lastActive       = useRef('');

  const engineRef = useRef({
    scrollProgress,
    cameraTargetZ,
    cameraCurrentZ,
    velocity,
    speed,
    mouse,
    activeStation,
  });

  const onStation = useCallback((id, fn) => {
    sectionCallbacks.current[id] = fn;
  }, []);

  const activateStation = useCallback((id) => {
    if (lastActive.current === id) return;
    lastActive.current = id;
    activeStation.current = id;
    sectionCallbacks.current[id]?.();
  }, []);

  const updateCameraFromProgress = useCallback((p) => {
    const RUSH_END = 0.04;
    if (p < RUSH_END) {
      cameraTargetZ.current = lerp(CAMERA_START_Z, 0, easeOutCubic(p / RUSH_END));
    } else {
      cameraTargetZ.current = lerp(0, CAMERA_END_Z, (p - RUSH_END) / (1 - RUSH_END));
    }
  }, []);

  useEffect(() => {
    let lastScroll = 0;
    const getTotalH = () => Math.max(1, document.body.scrollHeight - window.innerHeight);

    const handleScroll = (scrollY) => {
      const raw      = scrollY / getTotalH();
      const progress = Math.max(0, Math.min(1, raw));

      velocity.current = (scrollY - lastScroll) * 0.01;
      speed.current = Math.abs(velocity.current);
      lastScroll = scrollY;
      scrollProgress.current = progress;

      updateCameraFromProgress(progress);
      cameraCurrentZ.current = cameraTargetZ.current;

      for (let i = STATIONS.length - 1; i >= 0; i--) {
        if (progress >= STATIONS[i].threshold - 0.02) {
          activateStation(STATIONS[i].id);
          break;
        }
      }
    };

    const onLenisScroll = ({ scroll }) => handleScroll(scroll);
    const onNativeScroll = () => handleScroll(window.scrollY);
    const usesLenis = Boolean(window.__lenis__);
    if (usesLenis) window.__lenis__.on('scroll', onLenisScroll);
    else window.addEventListener('scroll', onNativeScroll, { passive: true });

    const onMouseMove = (e) => {
      mouse.current.tx = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouse.current.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      mouse.current.x = mouse.current.tx;
      mouse.current.y = mouse.current.ty;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    handleScroll(window.scrollY);

    return () => {
      if (usesLenis) window.__lenis__?.off('scroll', onLenisScroll);
      else window.removeEventListener('scroll', onNativeScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [activateStation, updateCameraFromProgress]);

  return {
    ...engineRef.current,
    onStation,
  };
}
