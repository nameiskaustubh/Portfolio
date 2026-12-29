/**
 * Work.jsx — 3D Tilt Cards + Cinematic Project Reveals
 * 
 * - Filter bar with morphing active state
 * - 3D tilt cards via react-tilt (fallback if not installed)
 * - Hovering reveals project details via animated overlay
 * - CTA links open with transform + icon animation
 */

import { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ExternalLink, Github } from 'lucide-react';
import mentiiCover from '../components/assets/mentiii.webp';
import pasteCover from '../components/assets/Paste.webp';
import weatherCover from '../components/assets/weather.webp';
import colorMazeCover from '../components/assets/colormaz.webp';
import Badge from '../components/ui/Badge';
import PageIntro from '../components/ui/PageIntro';
import './Work.css';

/* ================================================================
   DATA
   ================================================================ */
const projects = [
  {
    id: 1,
    title: 'Mentiii',
    subtitle: 'Mental Health Support Platform',
    category: 'fullstack',
    year: '2024',
    type: 'Major Academic Project',
    badge: 'Featured / 02',
    badgeColor: 'var(--accent)',
    accentColor: '#818cf8',
    cover: mentiiCover,
    problem:
      'Students lack accessible, stigma-free mental health resources. Traditional counseling barriers — cost, availability, privacy — prevent early intervention.',
    decisions: [
      'React SPA with component-driven architecture for maintainability',
      'CBT-based chatbot using pattern matching (zero-cost NLP)',
      'Firebase for real-time sync + auth (zero infrastructure cost)',
      'TensorFlow.js for client-side sentiment analysis (privacy-first)',
      'Mood prediction via color psychology game mechanic',
    ],
    outcome: [
      'Production deployment serving real users',
      '<2s load time via code splitting + lazy loading',
      'Zero hosting cost — Firebase free tier',
      '4-member team coordination through full SDLC',
    ],
    stack: ['React', 'Firebase', 'TensorFlow.js', 'Tailwind CSS', 'Vite'],
    links: {
      github: 'https://github.com/nameiskaustubh/mentiii',
      live: 'https://mentiii-kaustubhds-projects.vercel.app/',
    },
  },
  {
    id: 2,
    title: 'PasteApp',
    subtitle: 'Clipboard Management System',
    category: 'frontend',
    year: '2024',
    type: 'Portfolio Project',
    badge: null,
    accentColor: '#fbbf24',
    cover: pasteCover,
    problem:
      'Persistent, searchable clipboard history with cross-session sharing capabilities.',
    decisions: [
      'Redux Toolkit for centralized state management',
      'localStorage persistence with automatic sync layer',
      'Debounced search for instant, performant filtering',
      'Component hierarchy designed for reusability',
    ],
    outcome: [
      'Full CRUD with instant search across all entries',
      'Clean UI/State/Storage separation of concerns',
      'Extracted reusable component library',
      'Vercel deployment with zero config',
    ],
    stack: ['React', 'Redux Toolkit', 'Tailwind CSS', 'Vite'],
    links: {
      github: 'https://github.com/nameiskaustubh/Paste-App',
      live: 'https://paste-app-silk-alpha.vercel.app/',
    },
  },
  {
    id: 3,
    title: 'WeatherApp',
    subtitle: 'Real-time Data Visualization',
    category: 'frontend',
    year: '2024',
    type: 'API Integration Project',
    badge: null,
    accentColor: '#22d3ee',
    cover: weatherCover,
    problem:
      'Location-based weather with forecasting, graceful offline handling, and mobile-first UX.',
    decisions: [
      'OpenWeather API integration with proper error boundaries',
      'Geolocation with cascading fallback mechanisms',
      'Material-UI component system for rapid UI',
      'Response caching strategy for sub-second repeat loads',
    ],
    outcome: [
      '5-day forecast with hourly breakdown',
      'Sub-second response for cached locations',
      'Graceful degradation on API failures',
      'Mobile-first responsive across all breakpoints',
    ],
    stack: ['React', 'OpenWeather API', 'Material-UI', 'Vite'],
    links: {
      github: 'https://github.com/nameiskaustubh/weather-app',
      live: 'https://weather-app-kaustubh-deshmukhs-projects.vercel.app/',
    },
  },
  {
    id: 4,
    title: 'ColorMaze',
    subtitle: 'Mood Predictor Game',
    category: 'experimental',
    year: '2024',
    type: 'Psychology × Engineering',
    badge: 'Experimental',
    badgeColor: 'var(--accent-warm)',
    accentColor: '#f472b6',
    cover: colorMazeCover,
    problem:
      'Exploring correlation between color preferences and emotional states through interactive gameplay.',
    decisions: [
      'Custom game engine with Canvas API for 60fps performance',
      'Color psychology mapping algorithm (hue → emotion)',
      'Firebase Analytics for behavior pattern research',
      'Completion time tracking as a secondary mood signal',
    ],
    outcome: [
      'Smooth 60fps gameplay with Canvas optimization',
      'Mood data collection for research purposes',
      'Novel approach to emotional state inference',
      'Demonstrated advanced vanilla JS capabilities',
    ],
    stack: ['JavaScript', 'Canvas API', 'Firebase', 'CSS3'],
    links: { github: '#', live: '#' },
  },
  {
    id: 5,
    title: 'Autonest',
    subtitle: 'Vehicle Purchasing Android Application',
    category: 'mobile',
    year: '',
    type: 'Mobile Application',
    badge: null,
    accentColor: '#68c8bb',
    problem: 'Vehicle purchasing experience for Android users.',
    decisions: ['Flutter application', 'Firebase integration'],
    outcome: [],
    stack: ['Flutter', 'Firebase'],
    links: { github: '#', live: '#' },
  },
  {
    id: 6,
    title: 'Carbookings.com',
    subtitle: 'Car Booking Website',
    category: 'fullstack',
    year: '',
    type: 'Web Application',
    badge: null,
    accentColor: '#e2a86f',
    problem: 'Car booking website.',
    decisions: ['PHP', 'HTML, CSS and JavaScript', 'MySQL'],
    outcome: [],
    stack: ['PHP', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
    links: { github: '#', live: '#' },
  },
  {
    id: 7,
    title: 'KodeDrishti',
    subtitle: 'Education and Programming Platform',
    category: 'education',
    year: '',
    type: 'Education Platform',
    badge: null,
    accentColor: '#9c8bea',
    problem: 'Education and programming platform.',
    decisions: [],
    outcome: [],
    stack: [],
    links: { github: 'https://github.com/nameiskaustubh/KodeDrishti', live: '#' },
  },
  {
    id: 8,
    title: 'ML Journey OS',
    subtitle: 'Machine Learning Learning and Progress Platform',
    category: 'education',
    year: '',
    type: 'Learning Platform',
    badge: 'Featured / 01',
    badgeColor: 'var(--accent)',
    accentColor: '#8aa6ee',
    problem: 'Machine learning learning and progress platform.',
    decisions: [],
    outcome: [],
    stack: [],
    links: { github: 'https://github.com/nameiskaustubh/ml-journey-os', live: 'https://ml-journey-os.vercel.app/' },
  },
];

/* ================================================================
   PROJECT CARD
   ================================================================ */
const ProjectCard = ({ project, index, isOpen, onToggle }) => {
  const titleId = `project-title-${project.id}`;
  const caseStudyId = `project-case-study-${project.id}`;
  return (
    <Motion.article
      className={`project-card${project.badge?.startsWith('Featured') ? ' project-card--featured' : ''}${isOpen ? ' project-card--open' : ''}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.04, .2), ease: [0.22, 1, 0.36, 1] }}
      style={{ marginBottom: '2px', '--art-accent': project.accentColor }}
    >
      <div className="glass-surface project-card-surface">
        <div className="project-artwork" style={{ '--art-accent': project.accentColor }}>
          {project.cover ? <img src={project.cover} alt={`${project.title} project interface`} loading="lazy" /> : <><span className="project-artwork__orbit" aria-hidden="true" /><span className="project-artwork__title">{project.title}</span><span className="project-artwork__type">{project.type}</span></>}
        </div>

        <div className="project-card__summary" style={{ padding: 'clamp(1rem, 1.7vw, 1.4rem)', position: 'relative', zIndex: 2 }}>
          {/* Header */}
          <div
            className="project-card__header"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '1.5rem',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  marginBottom: '0.5rem',
                  flexWrap: 'wrap',
                }}
              >
                {project.badge && (
                  <Badge variant={project.badgeColor === 'var(--accent-warm)' ? 'warning' : 'violet'}>
                    {project.badge}
                  </Badge>
                )}
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    color: 'var(--text-3)',
                    letterSpacing: '0.1em',
                  }}
                >
                  {project.type}{project.year ? ` · ${project.year}` : ''}
                </span>
              </div>

              <h2
                id={titleId}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                  letterSpacing: '0.02em',
                  color: 'var(--text-1)',
                  lineHeight: 1,
                  marginBottom: '0.25rem',
                }}
              >
                {project.title}
              </h2>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem',
                  color: 'var(--text-3)',
                }}
              >
                {project.subtitle}
              </p>
            </div>

            {/* Stack pills */}
            <div className="project-card__stack" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', maxWidth: '280px' }}>
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    letterSpacing: '0.08em',
                    padding: '0.3rem 0.7rem',
                    borderRadius: '100px',
                    background: 'var(--bg-2)',
                    color: 'var(--text-3)',
                    border: '1px solid var(--border)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <button
            className="project-case-study__toggle"
            type="button"
            aria-expanded={isOpen}
            aria-controls={isOpen ? caseStudyId : undefined}
            onClick={onToggle}
          >
            {isOpen ? 'Close case study' : 'Open case study'}
            <ChevronDown size={16} aria-hidden="true" />
          </button>

          <AnimatePresence initial={false}>
            {isOpen && <Motion.div
              id={caseStudyId}
              className="project-case-study"
              role="region"
              aria-labelledby={titleId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: 'hidden' }}
            >
          {/* Content grid */}
          <div className="project-case-study__grid">
            {/* Problem */}
            <div>
              <h3
                className="project-case-study__label"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: project.accentColor,
                  marginBottom: '0.75rem',
                }}
              >
                Problem
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  color: 'var(--text-2)',
                  lineHeight: 1.6,
                }}
              >
                {project.problem}
              </p>
            </div>

            {/* Decisions */}
            {project.decisions.length > 0 && <div>
              <h3
                className="project-case-study__label"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: project.accentColor,
                  marginBottom: '0.75rem',
                }}
              >
                Technical Decisions
              </h3>
              <ul style={{ listStyle: 'none' }}>
                {project.decisions.map((d, i) => (
                  <li
                    key={i}
                    style={{
                      display: 'flex',
                      gap: '0.6rem',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.82rem',
                      color: 'var(--text-3)',
                      marginBottom: '0.4rem',
                      lineHeight: 1.5,
                    }}
                  >
                    <span style={{ color: project.accentColor, flexShrink: 0, marginTop: '2px' }}>→</span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>}

            {/* Outcome */}
            {project.outcome.length > 0 && <div>
              <h3
                className="project-case-study__label"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: project.accentColor,
                  marginBottom: '0.75rem',
                }}
              >
                Outcome
              </h3>
              <ul style={{ listStyle: 'none' }}>
                {project.outcome.map((o, i) => (
                  <li
                    key={i}
                    style={{
                      display: 'flex',
                      gap: '0.6rem',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.82rem',
                      color: 'var(--text-3)',
                      marginBottom: '0.4rem',
                      lineHeight: 1.5,
                    }}
                  >
                    <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '2px' }}>✓</span>
                    {o}
                  </li>
                ))}
              </ul>
            </div>}
          </div>

          {/* Links */}
          <div className="project-case-study__links">
            {project.links.github !== '#' && <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-case-study__link project-case-study__link--source"
            >
              <Github size={15} aria-hidden="true" />
              Source
            </a>}

            {project.links.live !== '#' && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="project-case-study__link"
              >
                <ExternalLink size={15} aria-hidden="true" />
                Live Demo
              </a>
            )}
          </div>
            </Motion.div>}
          </AnimatePresence>
        </div>
      </div>
    </Motion.article>
  );
};

/* ================================================================
   MAIN COMPONENT
   ================================================================ */
const Work = () => {
  const [filter, setFilter] = useState('all');
  const [openProjectId, setOpenProjectId] = useState(null);
  const [projectOrder, setProjectOrder] = useState(() => [8, ...projects.filter((project) => project.id !== 8).map((project) => project.id)]);
  const [draggingId, setDraggingId] = useState(null);

  const moveProject = (id, targetId) => {
    if (!targetId || id === targetId) return;
    setProjectOrder((current) => {
      const next = [...current];
      const from = next.indexOf(id);
      const to = next.indexOf(targetId);
      if (from < 0 || to < 0) return current;
      next.splice(from, 1);
      next.splice(to, 0, id);
      return next;
    });
  };

  const filters = [
    { id: 'all',          label: 'All',         count: projects.length },
    { id: 'fullstack',    label: 'Full-Stack',   count: projects.filter((p) => p.category === 'fullstack').length },
    { id: 'frontend',     label: 'Frontend',     count: projects.filter((p) => p.category === 'frontend').length },
    { id: 'mobile',       label: 'Mobile',       count: projects.filter((p) => p.category === 'mobile').length },
    { id: 'education',    label: 'Education',    count: projects.filter((p) => p.category === 'education').length },
    { id: 'experimental', label: 'Experimental', count: projects.filter((p) => p.category === 'experimental').length },
  ];

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter);
  const technologyCounts = projects.reduce((counts, project) => {
    project.stack.forEach((technology) => { counts[technology] = (counts[technology] || 0) + 1; });
    return counts;
  }, {});
  const topTechnologies = Object.entries(technologyCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);

  return (
    <div className="page-shell" data-tour="work">
      <div className="page-container page-container--wide">
        <PageIntro eyebrow="Selected Work" title={<>ENGINEERING<br /><span className="page-intro__accent">PROJECT WORK</span></>} description="An index of current projects, including learning platforms, web applications, and experiments." />

        <section className="work-overview glass-surface" aria-label="Project portfolio overview">
          <div className="work-overview__intro"><span className="label">Portfolio map</span><strong>{projects.length} documented projects</strong></div>
          <div className="work-overview__bars" aria-label={filters.slice(1).map(({ label, count }) => `${count} ${label} projects`).join(', ')}>
            {filters.slice(1).map((item) => {
              const count = projects.filter((project) => project.category === item.id).length;
              return <div className="work-overview__row" key={item.id} title={`${count} ${item.label.toLowerCase()} project${count === 1 ? '' : 's'}`}><span>{item.label}</span><div><i style={{ '--bar-size': `${(count / projects.length) * 100}%` }} /></div><b>{count}</b></div>;
            })}
          </div>
          <div className="work-overview__technology" aria-label="Most frequently listed project technologies">
            <span className="label">Technology distribution</span>
            <div>{topTechnologies.map(([technology, count]) => <span key={technology} title={`${technology} appears in ${count} project records`}><i style={{ '--technology-share': `${(count / projects.length) * 100}%` }} />{technology}<b>{count}</b></span>)}</div>
          </div>
        </section>

        {/* Filter Bar */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="work-filter-bar"
        >
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`ui-button ui-button--sm ${filter === f.id ? 'ui-button--primary' : 'ui-button--ghost'}`}
              aria-pressed={filter === f.id}
              onClick={() => {
                setFilter(f.id);
                setOpenProjectId(null);
              }}
            >
              {f.label}
              <span style={{ opacity: 0.5, marginLeft: '0.4rem' }}>({f.count})</span>
            </button>
          ))}
        </Motion.div>

        {/* Projects */}
        <AnimatePresence mode="wait">
          <Motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="work-projects-grid"
          >
            {[...filtered].sort((a, b) => projectOrder.indexOf(a.id) - projectOrder.indexOf(b.id)).map((project, i, list) => (
              <div
                className={`sortable-project${project.badge?.startsWith('Featured') ? ' sortable-project--featured' : ''}${openProjectId === project.id ? ' sortable-project--expanded' : ''}${draggingId === project.id ? ' sortable-project--dragging' : ''}`}
                key={project.id}
                draggable
                onDragStart={() => setDraggingId(project.id)}
                onDragEnd={() => setDraggingId(null)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => { moveProject(draggingId, project.id); setDraggingId(null); }}
              >
                <div className="sortable-project__controls" role="group" aria-label={`Reorder ${project.title}`}>
                  <button type="button" aria-label={`Move ${project.title} up`} disabled={i === 0} onClick={() => moveProject(project.id, list[i - 1]?.id)}>↑</button>
                  <button type="button" aria-label={`Move ${project.title} down`} disabled={i === list.length - 1} onClick={() => moveProject(project.id, list[i + 1]?.id)}>↓</button>
                </div>
                <ProjectCard
                  project={project}
                  index={i}
                  isOpen={openProjectId === project.id}
                  onToggle={() => setOpenProjectId((current) => current === project.id ? null : project.id)}
                />
              </div>
            ))}
          </Motion.div>
        </AnimatePresence>

        {/* Footer CTA */}
        <Motion.div
          className="work-footer-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            marginTop: '8rem',
            paddingTop: '4rem',
            borderTop: '1px solid var(--border)',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-3)',
              marginBottom: '2rem',
              fontSize: '0.9rem',
            }}
          >
            Interested in technical collaboration or project consultation?
          </p>
          <a
            href="/contact"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.9rem 2.5rem',
              borderRadius: '100px',
              background: 'transparent',
              border: '1px solid var(--border-hover)',
              color: 'var(--text-1)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--accent)';
              e.currentTarget.style.color = 'var(--accent)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-hover)';
              e.currentTarget.style.color = 'var(--text-1)';
            }}
          >
            Get in Touch
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </Motion.div>
      </div>
    </div>
  );
};

export default Work;
