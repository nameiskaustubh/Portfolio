import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import MagneticButton from '../components/MagneticButton';
import ExperienceLab from '../components/effects/ExperienceLab';
import PortfolioHero from '../components/hero/PortfolioHero';
import './Home.css';

function useWindowSize() {
  const [width, setWidth] = useState(() => typeof window !== 'undefined' ? window.innerWidth : 1200);
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return width;
}

const tickerItems = ['React','★','Node.js','★','Firebase','★','Python','★','Tailwind','★','GSAP','★','Framer Motion','★','MySQL','★','DSA','★','Teaching','★','System Design','★','Mentorship'];
const Ticker = ({ items }) => <div className="home-tech-strip" role="group" aria-label="Technology and practice areas">
  <span>Practice /</span>
  <ul>{items.filter((item) => item !== '★').map((item) => <li key={item}>{item}</li>)}</ul>
</div>;

const BentoCard = ({ title, items, accent, delay = 0 }) => <Motion.div
  className="ui-card ui-card--secondary"
  initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
  style={{ padding: '1.25rem', backdropFilter: 'blur(12px)' }}
  whileHover={{ borderColor: 'var(--border-hover)' }}>
  <div style={{ width: '24px', height: '3px', background: accent || 'var(--accent)', borderRadius: '2px', marginBottom: '0.875rem' }} />
  <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: '0.65rem' }}>{title}</h3>
  <ul style={{ listStyle: 'none' }}>{items.map((item) => <li key={item} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-3)', padding: '0.2rem 0', letterSpacing: '0.04em', borderBottom: '1px solid var(--border)' }}>{item}</li>)}</ul>
</Motion.div>;

const Home = () => {
  const isMobile = useWindowSize() < 768;
  return <>
    <div className="home-page" style={{ background: 'transparent', color: 'var(--text-1)' }}>
      <style>{`
        @media(max-width:767px){.philosophy-grid{gap:.75rem}}
        .philosophy-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1px}
        .bento-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.875rem}
        @media(max-width:479px){.bento-grid{grid-template-columns:repeat(2,1fr);gap:.625rem}}
        .sec-lg{padding:clamp(3rem,5vw,5rem) 2.5rem}.sec-md{padding:clamp(2.5rem,4vw,4rem) 2.5rem}
        @media(max-width:767px){.sec-lg{padding:3rem 1.25rem}.sec-md{padding:2.5rem 1.25rem}}
        @media(min-width:768px) and (max-width:1023px){.sec-lg{padding:4rem 2rem}.sec-md{padding:3rem 2rem}}
        .hw-inner{max-width:1100px;margin:0 auto}.cta-row{display:flex;gap:1rem;flex-wrap:wrap}
        @media(max-width:380px){.cta-row{flex-direction:column;align-items:stretch}.cta-row a{width:100%!important;justify-content:center}}
      `}</style>
      <section className="hero-panel" data-tour="home"><PortfolioHero /></section>
      <Ticker items={tickerItems} />
      <section className="sec-md home-story-section home-story-section--signals" aria-labelledby="home-signals-title"><div className="hw-inner"><header className="home-story-heading"><p className="label">Field notes / 01</p><h2 id="home-signals-title">Ideas shared.<br /><span>Systems built.</span></h2></header><Motion.div className="home-signal-grid" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        <article><span>01 / TEACH</span><h3>Engineering education</h3><p>Programming subjects, laboratory work, and student mentorship.</p></article>
        <article><span>02 / COORDINATE</span><h3>Academic practice</h3><p>Project, class, internship, and research coordination.</p></article>
        <article><span>03 / BUILD</span><h3>Software development</h3><p>Web experiences and exploration of AI and machine learning.</p></article>
      </Motion.div></div></section>
      <section className="sec-lg home-story-section home-story-section--principles"><div className="hw-inner">
        <header className="home-story-heading home-story-heading--split"><p className="label">Field notes / 02</p><h2>How I think<br /><span>through the work.</span></h2><p>Teaching, project judgment, and long-term engineering decisions sit in the same practice.</p></header>
        <div className="philosophy-grid">{[
          { num: '01', title: 'Teaching builds thinking', body: 'Programming instruction means teaching problem decomposition and logic, not just syntax.', color: 'var(--accent)' },
          { num: '02', title: 'Projects require judgment', body: 'Coordinating student work means evaluating feasibility and learning outcomes.', color: 'var(--accent-warm)' },
          { num: '03', title: 'Systems outlive intentions', body: 'Production work requires different decisions than prototypes. I build for the people who inherit the code.', color: 'var(--accent-cyan)' },
        ].map((item, i) => <Motion.div className="ui-card ui-card--secondary" key={item.num} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.12 }} style={{ padding: isMobile ? '1.75rem 1.5rem' : '2.5rem', position: 'relative', overflow: 'hidden' }}>
          <div aria-hidden="true" style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', color: `${item.color}10`, position: 'absolute', top: '-0.5rem', right: '1rem', lineHeight: 1, userSelect: 'none' }}>{item.num}</div><div style={{ width: '20px', height: '2px', background: item.color, marginBottom: '1.1rem', borderRadius: '1px' }} /><h3 style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: '0.6rem' }}>{item.title}</h3><p style={{ fontFamily: 'var(--font-body)', fontSize: '0.84rem', color: 'var(--text-3)', lineHeight: 1.7 }}>{item.body}</p>
        </Motion.div>)}</div>
      </div></section>
      <section className="sec-md home-story-section home-story-section--practice"><div className="hw-inner"><div className="home-story-heading home-story-heading--row"><div><p className="label">Field notes / 03</p><h2>Practice, across<br /><span>different disciplines.</span></h2></div><Link to="/capabilities" className="home-story-link">Explore capabilities <span aria-hidden="true">↗</span></Link></div>
        <div className="bento-grid"><BentoCard title="Teaching" items={['C Programming', 'Python & PPS', 'First-Year Eng.', 'Algorithmic Thinking']} accent="var(--accent)" /><BentoCard title="Coordination" items={['MCA Major Projects', 'Industry Internships', 'Tech Mentorship', 'Feasibility Review']} accent="var(--accent-warm)" delay={0.1} /><BentoCard title="Engineering" items={['React Apps', 'Firebase & Node.js', 'API Design', 'System Architecture']} accent="var(--accent-cyan)" delay={0.2} /><BentoCard title="Practice" items={['DSA — LeetCode', 'System Design', 'Code Review', 'Documentation']} accent="var(--text-3)" delay={0.3} /></div>
      </div></section>
      <section className="sec-lg home-story-section home-story-section--projects" aria-labelledby="home-projects-title"><div className="hw-inner">
        <header className="home-story-heading home-story-heading--row"><div><p className="label">Field notes / 04</p><h2 id="home-projects-title">Selected<br /><span>project work.</span></h2></div><Link to="/work" className="home-story-link">Open project index <span aria-hidden="true">↗</span></Link></header>
        <div className="home-project-preview">
          <Link className="home-project-preview__card home-project-preview__card--ml" to="/work" aria-label="Explore ML Journey OS in the project portfolio"><span className="home-project-preview__index">01 / FEATURED PROJECT</span><span className="home-project-preview__art" aria-hidden="true"><i /><i /><i /></span><span className="home-project-preview__title">ML Journey OS</span><span className="home-project-preview__action">Explore in Work <b aria-hidden="true">↗</b></span></Link>
          <Link className="home-project-preview__card home-project-preview__card--mentiii" to="/work" aria-label="Explore Mentiii in the project portfolio"><span className="home-project-preview__index">02 / FEATURED CASE STUDY</span><span className="home-project-preview__art" aria-hidden="true"><i /><i /></span><span className="home-project-preview__title">Mentiii</span><span className="home-project-preview__action">Explore in Work <b aria-hidden="true">↗</b></span></Link>
        </div>
      </div></section>
      <section className="sec-md home-story-section home-story-section--closing"><div style={{ maxWidth: '680px', margin: '0 auto' }}><Motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,5vw,3.5rem)', letterSpacing: '0.02em', color: 'var(--text-1)', marginBottom: '1rem' }}>LET'S BUILD SOMETHING</div><p style={{ fontFamily: 'var(--font-body)', fontSize: '0.92rem', color: 'var(--text-3)', marginBottom: '2rem', lineHeight: 1.65 }}>Open to collaboration — academic partnerships, frontend consulting, and meaningful mentorship.</p><div className="cta-row" style={{ justifyContent: 'center' }}><MagneticButton href="/contact" variant="primary">Get in Touch</MagneticButton><MagneticButton href="/work" variant="outline">See My Work</MagneticButton></div>
      </Motion.div></div></section>
      <details className="home-motion-disclosure">
        <summary>Open the motion studies</summary>
        <ExperienceLab />
      </details>
    </div>
  </>;
};

export default Home;
