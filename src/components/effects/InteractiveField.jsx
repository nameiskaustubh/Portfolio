import { useEffect, useRef } from 'react';
import './interactive-field.css';

/** Lightweight, decorative canvas field. It draws only while the hero is visible. */
export default function InteractiveField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!context) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerFine = window.matchMedia('(pointer: fine)');
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let dpr = 1;
    let pointer = { x: -1000, y: -1000 };
    let time = 0;
    const nodes = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.max(34, Math.floor(width / 16)));
      nodes.length = 0;
      for (let index = 0; index < count; index += 1) {
        nodes.push({ x: Math.random() * width, y: Math.random() * height, phase: Math.random() * Math.PI * 2, radius: 1 + Math.random() * 1.3 });
      }
      paint();
    };

    const paint = () => {
      context.clearRect(0, 0, width, height);
      const points = nodes.map((node) => {
        const drift = reduced.matches ? 0 : Math.sin(time * .55 + node.phase) * 12;
        const dx = node.x + drift;
        const dy = node.y + Math.cos(time * .4 + node.phase) * (reduced.matches ? 0 : 8);
        const px = dx - pointer.x;
        const py = dy - pointer.y;
        const distance = Math.hypot(px, py);
        const push = pointerFine.matches && distance < 130 ? (130 - distance) / 130 : 0;
        return { x: dx + (distance ? px / (distance || 1) * push * 26 : 0), y: dy + (distance ? py / (distance || 1) * push * 26 : 0), radius: node.radius, phase: node.phase };
      });
      points.forEach((point, index) => {
        for (let next = index + 1; next < points.length; next += 1) {
          const other = points[next];
          const distance = Math.hypot(point.x - other.x, point.y - other.y);
          if (distance < 152) {
            context.strokeStyle = `rgba(170, 151, 255, ${(1 - distance / 152) * .24})`;
            context.lineWidth = .7;
            context.beginPath(); context.moveTo(point.x, point.y); context.lineTo(other.x, other.y); context.stroke();
          }
        }
        const amber = Math.sin(point.phase) > .75;
        context.fillStyle = amber ? 'rgba(255,194,112,.66)' : 'rgba(184,166,255,.72)';
        context.beginPath(); context.arc(point.x, point.y, point.radius, 0, Math.PI * 2); context.fill();
      });
    };

    const draw = () => {
      frame = 0;
      if (!visible || document.hidden || reduced.matches) return;
      time += .012;
      paint();
      frame = window.requestAnimationFrame(draw);
    };
    const sync = () => {
      if (!visible || document.hidden || reduced.matches) {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        paint();
      } else if (!frame) frame = window.requestAnimationFrame(draw);
    };
    const onPointer = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(canvas);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    window.addEventListener('pointermove', onPointer, { passive: true });
    const onPointerLeave = () => { pointer = { x: -1000, y: -1000 }; };
    window.addEventListener('blur', onPointerLeave);
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener?.('change', sync);
    resize(); sync();
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      observer.disconnect(); resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('blur', onPointerLeave);
      document.removeEventListener('visibilitychange', sync);
      reduced.removeEventListener?.('change', sync);
    };
  }, []);

  return <canvas ref={canvasRef} className="interactive-field" aria-hidden="true" />;
}
