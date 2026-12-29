/**
 * Capabilities.jsx — Interactive Skills Universe
 * 
 * Features:
 * - 3D React Three Fiber Skills Galaxy Sphere replacing the old orbit
 * - Filterable skill cards with hover depth effects
 * - "What I bring" dark manifesto section
 */

import React, { useState } from 'react';
import PageIntro from '../components/ui/PageIntro';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import SolarSystem from '../features/skills/SolarSystem';
import './Capabilities.css';

/* The solar-system implementation is a lightweight CSS visualization. */

/* ================================================================
   CAPABILITY AREA CARD
   ================================================================ */
const capabilities = [
  {
    key: 'engineering',
    title: 'Frontend Engineering',
    tag: 'Engineering',
    color: 'var(--accent)',
    summary: 'Building production-grade React applications with clean component architecture.',
    areas: [
      { name: 'React Development', skills: ['Component Architecture', 'Hooks & Context', 'State Management', 'Performance Opt.'] },
      { name: 'Modern JavaScript', skills: ['ES6+ Features', 'Async/Await', 'API Integration', 'Error Handling'] },
      { name: 'Styling & UI', skills: ['Tailwind CSS', 'Responsive Design', 'Animation', 'Accessibility'] },
      { name: 'Build & Deploy', skills: ['Vite', 'Firebase', 'Vercel', 'Git Workflow'] },
    ],
  },
  {
    key: 'teaching',
    title: 'Teaching & Pedagogy',
    tag: 'Teaching',
    color: 'var(--accent-warm)',
    summary: 'Translating complex technical concepts into structured learning experiences.',
    areas: [
      { name: 'Programming Fundamentals', skills: ['C Programming', 'Python', 'Problem Decomposition', 'Debugging Methodology'] },
      { name: 'Curriculum Design', skills: ['Course Planning', 'Assessment Design', 'Learning Outcomes', 'NBA/OBE Mapping'] },
      { name: 'Student Mentorship', skills: ['Project Guidance', 'Career Counseling', 'Code Review', 'Tech Interview Prep'] },
    ],
  },
  {
    key: 'backend',
    title: 'Backend & Data',
    tag: 'Backend',
    color: 'var(--accent-cyan)',
    summary: 'Databases, APIs, and server-side technologies for complete full-stack solutions.',
    areas: [
      { name: 'Database Management', skills: ['MySQL', 'MongoDB', 'Schema Design', 'Query Optimization'] },
      { name: 'Firebase', skills: ['Authentication', 'Firestore', 'Real-time Data', 'Cloud Functions'] },
      { name: 'API Development', skills: ['RESTful APIs', 'Node.js + Express', 'Middleware', 'Data Validation'] },
    ],
  },
  {
    key: 'systems',
    title: 'System Thinking',
    tag: 'Systems',
    color: '#a78bfa',
    summary: 'Holistic problem-solving with consideration for architecture and maintainability.',
    areas: [
      { name: 'Project Coordination', skills: ['Team Leadership', 'Technical Planning', 'Code Review', 'Documentation'] },
      { name: 'Problem Solving', skills: ['Algorithm Design', 'Data Structures', 'Optimization', 'Debugging'] },
      { name: 'Quality Assurance', skills: ['Code Standards', 'Error Handling', 'Testing Mindset', 'Performance'] },
    ],
  },
];

const CapabilityCard = ({ cap, index }) => {
  const [expanded, setExpanded] = useState(false);
  const triggerId = `capability-${cap.key}-trigger`;
  const panelId = `capability-${cap.key}-details`;

  return (
    <Motion.div
      className="glass-surface capability-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      style={{ overflow: 'hidden', '--capability-color': cap.color }}
      whileHover={{ borderColor: `${cap.color}40` }}
    >
      <button
        className="capability-card__trigger"
        id={triggerId}
        type="button"
        aria-expanded={expanded}
        aria-controls={expanded ? panelId : undefined}
        onClick={() => setExpanded((current) => !current)}
      >
        <span className="capability-card__copy">
          <span className="capability-card__tag">{cap.tag}</span>
          <span className="capability-card__title">{cap.title}</span>
          <span className="capability-card__summary">{cap.summary}</span>
        </span>
        <span className={`capability-card__toggle ${expanded ? 'capability-card__toggle--open' : ''}`} aria-hidden="true">+</span>
      </button>

      <AnimatePresence>
        {expanded && (
          <Motion.div
            id={panelId}
            role="region"
            aria-labelledby={triggerId}
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div
              style={{
                padding: '0 1.75rem 1.75rem',
                borderTop: '1px solid var(--border)',
                paddingTop: '1.5rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {cap.areas.map((area, i) => (
                <div key={i}>
                  <div
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: 'var(--text-1)',
                      marginBottom: '0.75rem',
                    }}
                  >
                    {area.name}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {area.skills.map((skill) => (
                      <span
                        key={skill}
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.65rem',
                          letterSpacing: '0.06em',
                          padding: '0.25rem 0.65rem',
                          borderRadius: '100px',
                          background: `${cap.color}12`,
                          color: cap.color,
                          border: `1px solid ${cap.color}30`,
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </Motion.div>
  );
};

/* ================================================================
   MAIN COMPONENT
   ================================================================ */
const Capabilities = () => {
  const [activeTag, setActiveTag] = useState('all');
  const tags = ['all', 'Engineering', 'Teaching', 'Backend', 'Systems'];

  const filtered = activeTag === 'all'
    ? capabilities
    : capabilities.filter((c) => c.tag === activeTag);

  return (
    <div className="page-shell" data-tour="skills">
      <div className="page-container">
        <PageIntro eyebrow="Capabilities" title={<>SKILLS &amp;<br /><span className="page-intro__accent">EXPERTISE</span></>} description="A map of teaching, engineering, and systems skills. Select a technology to see its category, then browse the capability areas below." />

        {/* ---- TECHNOLOGY MAP ---- */}
        <Motion.div
          className="capabilities-orbit"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{
            width: '100%',
            marginBottom: '4rem',
            position: 'relative',
            borderRadius: 'var(--radius-xl)',
            padding: 'clamp(0.75rem, 2vw, 1.5rem)',
            overflow: 'hidden',
            border: '1px solid var(--border)',
            background: 'var(--color-surface-glass)',
          }}
        >
          <SolarSystem />
        </Motion.div>

        {/* ---- Filter ---- */}
        <div
          className="capabilities-filters"
          style={{
            display: 'flex',
            gap: '0.5rem',
            marginBottom: '2.5rem',
            flexWrap: 'wrap',
          }}
        >
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              aria-pressed={activeTag === tag}
              style={{
                minHeight: '2.75rem',
                padding: '0.45rem 1.1rem',
                borderRadius: '100px',
                border: '1px solid var(--border)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.08em',
                textTransform: 'capitalize',
                background: activeTag === tag ? 'var(--text-1)' : 'transparent',
                color: activeTag === tag ? 'var(--bg-0)' : 'var(--text-3)',
                transition: 'all 0.3s ease',
              }}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* ---- Capability cards ---- */}
        <AnimatePresence mode="wait">
          <Motion.div
            key={activeTag}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            {filtered.map((cap, i) => (
              <CapabilityCard key={cap.key} cap={cap} index={i} />
            ))}
          </Motion.div>
        </AnimatePresence>

        {/* ---- What I Bring ---- */}
        <Motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            marginTop: '6rem',
            padding: '3rem',
            background: 'var(--bg-1)',
            border: '1px solid var(--border)',
            borderRadius: '20px',
          }}
        >
          <div className="label" style={{ marginBottom: '2rem' }}>What I Bring to Projects</div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '2rem',
            }}
          >
            {[
              { title: 'Academic Rigor', body: 'Systematic problem-solving, clear documentation, and emphasis on maintainable code others can extend.', color: 'var(--accent)' },
              { title: 'Industry Awareness', body: 'Understanding of production constraints, deployment workflows, and trade-offs between ideal and practical.', color: 'var(--accent-warm)' },
              { title: 'Teaching Mindset', body: 'Ability to explain complex technical decisions clearly and create documentation as a learning resource.', color: 'var(--accent-cyan)' },
              { title: 'Coordination Proven', body: 'Track record coordinating multi-person projects, conducting reviews, and maintaining technical standards.', color: '#a78bfa' },
            ].map((item) => (
              <div key={item.title}>
                <div
                  style={{
                    width: '24px',
                    height: '2px',
                    background: item.color,
                    marginBottom: '1rem',
                    borderRadius: '1px',
                  }}
                />
                <h3
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    color: 'var(--text-1)',
                    marginBottom: '0.5rem',
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.82rem',
                    color: 'var(--text-3)',
                    lineHeight: 1.6,
                  }}
                >
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Motion.div>

        {/* ---- Currently Strengthening ---- */}
        <Motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ marginTop: '5rem' }}
        >
          <div className="label" style={{ marginBottom: '2rem' }}>Continuous Development</div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 15rem), 1fr))',
              gap: '2rem',
            }}
          >
            {[
              {
                heading: 'Currently Strengthening',
                items: [
                  'Advanced React patterns & performance',
                  'TypeScript for type-safe development',
                  'Next.js full-stack applications',
                  'DSA mastery via LeetCode daily practice',
                  'System design principles & scalability',
                ],
              },
              {
                heading: 'Future Exploration',
                items: [
                  'AWS / Azure for scalable deployment',
                  'Docker & Kubernetes for DevOps',
                  'React Native cross-platform mobile',
                  'GraphQL API design',
                  'Testing frameworks & TDD',
                ],
              },
            ].map(({ heading, items }) => (
              <div
                key={heading}
                style={{
                  background: 'var(--bg-1)',
                  border: '1px solid var(--border)',
                  borderRadius: '16px',
                  padding: '1.75rem',
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    color: 'var(--text-1)',
                    marginBottom: '1.25rem',
                  }}
                >
                  {heading}
                </h3>
                <ul style={{ listStyle: 'none' }}>
                  {items.map((item, i) => (
                    <li
                      key={i}
                      style={{
                        display: 'flex',
                        gap: '0.5rem',
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.82rem',
                        color: 'var(--text-3)',
                        padding: '0.35rem 0',
                        borderBottom: i < items.length - 1 ? '1px solid var(--border)' : 'none',
                      }}
                    >
                      <span style={{ color: 'var(--accent)', flexShrink: 0 }}>→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Motion.div>
      </div>
    </div>
  );
};

export default Capabilities;
