import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import profileImg from '../../assets/profile.jpg';
import { HERO_MODES, PROFILE_CODE } from './heroModes';
import './hero.css';

export default function PortfolioHero() {
  const [mode, setMode] = useState('engineer');
  const [output, setOutput] = useState('Ready when you are.');
  const [running, setRunning] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const rootRef = useRef(null);
  const timerRef = useRef(null);
  const selected = HERO_MODES[mode];

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo('.portfolio-hero__reveal', { opacity: 0, y: 18 }, {
        opacity: 1, y: 0, duration: 0.65, stagger: 0.08, ease: 'power2.out', delay: 0.12,
      });
    }, rootRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const runProfile = () => {
    window.clearTimeout(timerRef.current);
    if (reducedMotion) {
      setOutput(selected.output);
      return;
    }
    setRunning(true);
    setOutput('Preparing the selected perspective…');
    timerRef.current = window.setTimeout(() => {
      setOutput(selected.output);
      setRunning(false);
    }, 420);
  };

  const changeMode = (nextMode) => {
    window.clearTimeout(timerRef.current);
    setRunning(false);
    setMode(nextMode);
    setOutput(HERO_MODES[nextMode].output);
  };

  return (
    <div className="portfolio-hero" data-mode={mode} ref={rootRef}>
      <div className="portfolio-hero__copy">
        <p className="portfolio-hero__eyebrow portfolio-hero__reveal">Portfolio / Educator &amp; Engineer</p>
        <h1 className="portfolio-hero__title portfolio-hero__reveal">Kaustubh<br /><span>Deshmukh</span></h1>
        <p className="portfolio-hero__position portfolio-hero__reveal">Assistant Professor <i aria-hidden="true">/</i> Full-Stack React Engineer</p>
        <p className="portfolio-hero__intro portfolio-hero__reveal">I teach engineering, build web experiences, and explore practical applications of AI and machine learning.</p>
        <p className="portfolio-hero__location portfolio-hero__reveal">Engineering educator</p>
        <div className="portfolio-hero__actions portfolio-hero__reveal">
          <Link className="portfolio-hero__primary" to={selected.action.href}>{selected.action.label}<span aria-hidden="true"> ↗</span></Link>
          <Link className="portfolio-hero__secondary" to="/contact">Get in touch</Link>
        </div>
      </div>

      <div className="portfolio-hero__stage portfolio-hero__reveal">
        <figure className="portfolio-hero__portrait">
          {portraitFailed ? <div className="portfolio-hero__portrait-fallback" aria-label="Portrait unavailable">KD</div> :
            <img src={profileImg} alt="Portrait of Kaustubh Deshmukh" onError={() => setPortraitFailed(true)} />}
          <figcaption><strong>Kaustubh Deshmukh</strong><span>Educator · Builder</span></figcaption>
        </figure>

        <details className="portfolio-profile">
          <summary>Explore my profile <span aria-hidden="true">+</span></summary>
          <section className="portfolio-editor" aria-label="Interactive portfolio profile">
            <div className="portfolio-editor__chrome"><span aria-hidden="true"><i /><i /><i /></span><span>profile.js</span><span>JS</span></div>
            <div className="portfolio-editor__modes" role="group" aria-label="Choose portfolio perspective">
              {Object.entries(HERO_MODES).map(([key, value]) => <button key={key} type="button" aria-pressed={mode === key} onClick={() => changeMode(key)}>{value.label}</button>)}
            </div>
            <p className="portfolio-editor__role">{selected.role}</p>
            <p className="portfolio-editor__summary">{selected.summary}</p>
            <ul className="portfolio-editor__focus" aria-label={`${selected.label} focus areas`}>
              {selected.focus.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <pre className="portfolio-editor__code" aria-label="Read-only profile code"><code>{PROFILE_CODE.map((line, index) => <span className={`code-${line.type}`} key={index}>{line.text}{'\n'}</span>)}</code></pre>
            <div className="portfolio-editor__runrow">
              <button className="portfolio-editor__run" type="button" onClick={runProfile} disabled={running} aria-label="Run the predefined portfolio preview">{running ? 'Running…' : '▶ Run preview'}</button>
              <span className="portfolio-editor__safe">Predefined preview</span>
            </div>
            <p className="portfolio-editor__output" role="status" aria-live="polite"><span aria-hidden="true">›</span> {output}</p>
          </section>
        </details>
      </div>
    </div>
  );
}
