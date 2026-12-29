import { useEffect, useRef, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import './experience-lab.css';

function Cradle() {
  const [releaseCount, setReleaseCount] = useState(0);
  const ballRefs = useRef([]);
  const directionRef = useRef(-1);

  useEffect(() => {
    if (!releaseCount || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const angles = Array(5).fill(0);
    const velocities = Array(5).fill(0);
    const previous = Array(5).fill(0);
    const direction = directionRef.current;
    const releasedBall = direction < 0 ? 0 : 4;
    angles[releasedBall] = direction * 0.57;
    let frameId;
    let lastTime = performance.now();
    let quietFrames = 0;

    const simulate = (time) => {
      const dt = Math.min((time - lastTime) / 1000, 0.032);
      lastTime = time;
      for (let i = 0; i < angles.length; i += 1) {
        previous[i] = angles[i];
        velocities[i] += (-7.8 * Math.sin(angles[i]) - 0.12 * velocities[i]) * dt;
        angles[i] += velocities[i] * dt;
      }

      for (let i = 0; i < angles.length; i += 1) {
        const crossedCenter = previous[i] * angles[i] <= 0 && Math.abs(previous[i] - angles[i]) > 0.008;
        if (!crossedCenter || Math.abs(velocities[i]) < 0.2) continue;
        const neighbor = i + Math.sign(velocities[i]);
        if (neighbor < 0 || neighbor >= angles.length || Math.abs(angles[neighbor]) > 0.075) continue;
        velocities[neighbor] = velocities[i] * 0.96;
        velocities[i] *= 0.025;
      }

      angles.forEach((angle, index) => {
        ballRefs.current[index]?.setAttribute('transform', `rotate(${angle * 57.3})`);
      });
      if (velocities.every((velocity) => Math.abs(velocity) < 0.025)) quietFrames += 1;
      else quietFrames = 0;
      if (quietFrames < 45) frameId = requestAnimationFrame(simulate);
    };

    frameId = requestAnimationFrame(simulate);
    return () => cancelAnimationFrame(frameId);
  }, [releaseCount]);

  const release = () => {
    directionRef.current *= -1;
    setReleaseCount((count) => count + 1);
  };

  return <button className="cradle-stage" onClick={release} aria-label="Release the Newton's cradle pendulum">
    <svg viewBox="0 0 280 145" role="img" aria-hidden="true" className="cradle-svg">
      <defs><radialGradient id="cradle-metal" cx="30%" cy="24%"><stop stopColor="#fff"/><stop offset=".18" stopColor="#d7c5ff"/><stop offset=".6" stopColor="#8062c7"/><stop offset="1" stopColor="#231536"/></radialGradient></defs>
      <path className="cradle-frame" d="M32 24 H248 M45 24 L57 12 H223 L235 24" />
      {Array.from({ length: 5 }, (_, i) => <g key={i} transform={`translate(${70 + i * 35} 0)`}><g ref={(element) => { ballRefs.current[i] = element; }}><path className="cradle-string" d="M0 24 L0 100"/><circle cx="0" cy="103" r="14" fill="url(#cradle-metal)" stroke="rgba(233,222,255,.55)" strokeWidth=".8"/><ellipse cx="-4" cy="98" rx="3.6" ry="2.5" fill="rgba(255,255,255,.62)" /></g></g>)}
    </svg>
    <span className="lab-hint">click to release</span>
  </button>;
}

function Hourglass() {
  const [flipped, setFlipped] = useState(false);
  return <button className={`hourglass ${flipped ? 'hourglass--flipped' : ''}`} onClick={() => setFlipped((v) => !v)} aria-label="Flip hourglass">
    <span className="hourglass-frame"><i className="hourglass-sand" /><i className="hourglass-stream" /></span>
    <span className="lab-hint">tap to flip</span>
  </button>;
}

function InfinityTrace() {
  return <div className="infinity-stage" aria-label="Animated infinity light trace">
    <svg viewBox="0 0 240 120" role="img" aria-hidden="true"><defs><linearGradient id="infinity-gradient"><stop stopColor="#a78bfa"/><stop offset=".5" stopColor="#fff"/><stop offset="1" stopColor="#7c3aed"/></linearGradient><filter id="infinity-glow"><feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><path className="infinity-path" d="M120 60 C86 10 25 18 25 60 S86 110 120 60 S215 10 215 60 S154 110 120 60" fill="none" stroke="url(#infinity-gradient)" strokeWidth="2.2" filter="url(#infinity-glow)" strokeLinecap="round" /></svg>
  </div>;
}

function WaveCharacter() {
  return <div className="wave-character" aria-label="A small animated waving character"><span className="character-greeting">Hello there</span><span className="character-body"><i className="character-arm" /><i className="character-face">•ᴗ•</i><i className="character-leg character-leg--left" /><i className="character-leg character-leg--right" /></span></div>;
}

export default function ExperienceLab() {
  const rootRef = useRef(null);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (!('IntersectionObserver' in window)) {
      root.classList.add('experience-lab--active');
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      root.classList.toggle('experience-lab--active', entry.isIntersecting);
    }, { rootMargin: '120px 0px' });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return <section ref={rootRef} className="experience-lab" aria-labelledby="experience-lab-title">
    <div className="experience-lab__heading"><div><p className="label">A little interaction</p><h2 id="experience-lab-title" className="heading-md">Motion studies</h2></div><p className="body-copy">Small explorations in light, balance and time.</p></div>
    <div className="experience-lab__grid">
      <Motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 14 }} viewport={{ once: true }}><GlassCard className="lab-card"><h3>Momentum</h3><Cradle /></GlassCard></Motion.div>
      <Motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 14 }} viewport={{ once: true }} transition={{ delay: .08 }}><GlassCard className="lab-card"><h3>In motion</h3><InfinityTrace /></GlassCard></Motion.div>
      <Motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 14 }} viewport={{ once: true }} transition={{ delay: .16 }}><GlassCard className="lab-card"><h3>Passing time</h3><Hourglass /></GlassCard></Motion.div>
    </div>
    <div className="welcome-strip"><WaveCharacter /><p><strong>Thanks for stopping by.</strong> Take a look around.</p></div>
  </section>;
}
