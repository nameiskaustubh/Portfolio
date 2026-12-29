/**
 * Teaching.jsx — Animated Journey Timeline
 * 
 * Features:
 * - GSAP-driven vertical timeline with progress line
 * - Scroll-triggered timeline nodes
 * - Stats counters
 * - Course cards with expandable content
 */

import React, { useState } from 'react';
import PageIntro from '../components/ui/PageIntro';
import SectionHeading from '../components/ui/SectionHeading';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { motion as Motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import './Teaching.css';


const courses = [
  {
    code: 'PPS',
    name: 'Programming and Problem Solving using Python',
    language: 'Python',
    level: 'First-Year Engineering',
    accentColor: 'var(--accent)',
    topics: [
      'Python syntax, data types & operators',
      'Control flow, iteration, comprehensions',
      'Functions, recursion & modular design',
      'Lists, dicts, sets & tuples',
      'OOP — classes, inheritance, polymorphism',
      'File I/O & exception handling',
    ],
    approach:
      'Focus on practical problem-solving with clean, readable code. Students learn to translate problems into algorithmic solutions using Python\'s expressive syntax.',
    outcomes: [
      'Develop solutions using Python core libraries',
      'Write maintainable, documented code',
      'Apply OOP principles appropriately',
      'Solve computational problems independently',
    ],
  },
  {
  code: 'FPL',
  name: 'Fundamentals of Programming Languages',
  language: 'C Programming',
  level: '1st-Year Engineering',
  accentColor: 'var(--accent-cyan)',

  topics: [
    'Problem solving using algorithms and flowcharts',
    'Basics of C — variables, data types, operators',
    'Control structures — if-else, loops',
    'Functions and modular programming',
    'Arrays and strings',
    'Pointers and memory concepts',
    'Structures and file handling'
  ],

  approach:
    'Focused on building strong programming fundamentals using C. Emphasis on logic building, step-by-step problem solving, and understanding how code executes at memory level.',

  outcomes: [
    'Develop strong problem-solving and logical thinking skills',
    'Write structured and efficient C programs',
    'Understand memory management and pointers',
    'Build a solid foundation for advanced programming and DSA'
  ],
  },
  {
    code: 'CPP',
    name: 'C++ Programming',
    language: 'C++',
    level: 'Programming subject',
    accentColor: 'var(--accent)',
    topics: ['C++ syntax and core language features', 'Functions and modular programs', 'Classes and objects', 'Programming problem solving'],
    approach: 'Build programming fluency in C++ and connect language constructs with object-oriented ideas.',
    outcomes: ['Write structured C++ programs', 'Use classes and objects in program design'],
  },
  {
    code: 'OOP',
    name: 'Object-Oriented Programming',
    language: 'Object-oriented concepts',
    level: 'Programming subject',
    accentColor: 'var(--accent-warm)',
    topics: ['Classes and objects', 'Encapsulation and abstraction', 'Inheritance', 'Polymorphism'],
    approach: 'Study object-oriented concepts through program design and implementation.',
    outcomes: ['Model problems with classes and objects', 'Apply core object-oriented concepts in programs'],
  },
  {
    code: 'OOPL',
    name: 'Object-Oriented Programming Laboratory',
    language: 'Programming laboratory',
    level: 'Laboratory subject',
    accentColor: 'var(--accent-cyan)',
    topics: ['Implement classes and objects', 'Practice inheritance and polymorphism', 'Build and debug small programs'],
    approach: 'Apply object-oriented concepts through hands-on programming exercises.',
    outcomes: ['Implement object-oriented programs', 'Test and debug practical exercises'],
  }
];

const courseGroups = [
  { title: 'Programming foundations', eyebrow: 'Python and C', codes: ['PPS', 'FPL'] },
  { title: 'Object-oriented programming', eyebrow: 'C++ and laboratory subjects', codes: ['CPP', 'OOP', 'OOPL'] },
];

/* ---- Course card ---- */
const CourseCard = ({ course, index }) => {
  const [expanded, setExpanded] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const detailsId = `course-${course.code.toLowerCase()}-details`;

  return (
    <Motion.div
      className="glass-surface course-card"
      id={`course-${course.code.toLowerCase()}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : index * 0.08 }}
    >
      {/* Card header */}
      <button className="course-card__trigger" type="button" aria-expanded={expanded} aria-controls={expanded ? detailsId : undefined} onClick={() => setExpanded((e) => !e)}>
        <div data-code={course.code} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '0.75rem' }}>
              <Badge variant="warning">{course.code}</Badge>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.65rem',
                  color: 'var(--text-3)',
                  letterSpacing: '0.08em',
                }}
              >
                {course.level}
              </span>
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
                fontWeight: 700,
                color: 'var(--text-1)',
                marginBottom: '0.25rem',
              }}
            >
              {course.name}
            </h3>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-3)',
              }}
            >
              {course.language}
            </span>
          </div>

          <span
              className="course-card__toggle"
              aria-hidden="true"
              style={{ transform: expanded ? 'rotate(45deg)' : 'none' }}
          >
            +
          </span>
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <Motion.div
            id={detailsId}
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="course-card__details"
            style={{ overflow: 'hidden' }}
          >
            <div
              style={{
                padding: '2rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '2rem',
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: course.accentColor,
                    marginBottom: '0.75rem',
                  }}
                >
                  Core Topics
                </div>
                <ul style={{ listStyle: 'none' }}>
                  {course.topics.map((t, i) => (
                    <li
                      key={i}
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.82rem',
                        color: 'var(--text-3)',
                        padding: '0.3rem 0',
                        borderBottom: i < course.topics.length - 1 ? '1px solid var(--border)' : 'none',
                      }}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: course.accentColor,
                    marginBottom: '0.75rem',
                  }}
                >
                  Teaching Approach
                </div>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.85rem',
                    color: 'var(--text-3)',
                    lineHeight: 1.7,
                    marginBottom: '1.5rem',
                  }}
                >
                  {course.approach}
                </p>

                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: course.accentColor,
                    marginBottom: '0.75rem',
                  }}
                >
                  Student Outcomes
                </div>
                <ul style={{ listStyle: 'none' }}>
                  {course.outcomes.map((o, i) => (
                    <li
                      key={i}
                      style={{
                        display: 'flex',
                        gap: '0.5rem',
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.82rem',
                        color: 'var(--text-3)',
                        marginBottom: '0.4rem',
                      }}
                    >
                      <span style={{ color: 'var(--accent)' }}>✓</span>
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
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
const Teaching = () => {
  const [lessonMode, setLessonMode] = useState(false);

  return (
    <div className="page-shell" data-tour="teaching">
      <div className="page-container">
        <PageIntro eyebrow="Teaching" title={<>PROGRAMMING<br /><span className="page-intro__accent">COURSE PORTFOLIO</span></>} description="C++, object-oriented programming and laboratory work, Python-based programming and problem solving, and fundamentals of programming languages." />

        <div className="teaching-lesson-control">
          <div>
            <span className="label">Explore the structure</span>
            <p>Switch on Lesson mode for a labelled, plain-language map of the course structure.</p>
          </div>
          <button type="button" aria-pressed={lessonMode} aria-controls={lessonMode ? 'teaching-lesson-map' : undefined} onClick={() => setLessonMode((enabled) => !enabled)}>
            {lessonMode ? 'Exit lesson mode' : 'Enter lesson mode'}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {lessonMode && (
            <Motion.section
              id="teaching-lesson-map"
              className="teaching-lesson-map"
              aria-labelledby="teaching-lesson-heading"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h2 id="teaching-lesson-heading">Course structure in plain language</h2>
              <p className="teaching-lesson-map__intro">
                The ambient tree represents this course map: each branch is a subject group, and each labelled node is one of its listed courses. The course topics are the concepts covered; open a course below to read its teaching approach and student outcomes.
              </p>
              <ol className="teaching-lesson-map__groups">
                {courseGroups.map((group) => (
                  <li key={group.title}>
                    <strong>{group.title}</strong>
                    <span className="teaching-lesson-map__branch">{group.eyebrow}</span>
                    <ol>
                      {courses.filter((course) => group.codes.includes(course.code)).map((course) => (
                        <li key={course.code}>
                          <a href={`#course-${course.code.toLowerCase()}`}>{course.name}</a>
                          <span>{course.topics.join(' · ')}</span>
                        </li>
                      ))}
                    </ol>
                  </li>
                ))}
              </ol>
            </Motion.section>
          )}
        </AnimatePresence>

        {/* Stats */}
        <Motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '1px',
            background: 'var(--border)',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            overflow: 'hidden',
            marginBottom: '6rem',
          }}
        >
          {[
            { val: `${courses.length}`, label: 'Subjects listed' },
            { val: 'Python', label: 'PPS' },
            { val: 'C', label: 'FPL' },
            { val: 'C++', label: 'Programming' },
          ].map(({ val, label }) => (
            <div
              key={label}
              style={{
                background: 'var(--bg-1)',
                padding: '2rem',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                  color: 'var(--text-1)',
                  lineHeight: 1,
                  marginBottom: '0.5rem',
                }}
              >
                {val}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--text-3)',
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </Motion.div>

        {/* Courses grouped by academic subject area */}
        <div className="teaching-course-groups">
          {courseGroups.map((group) => (
            <section className="teaching-course-group" key={group.title} aria-labelledby={`teaching-${group.codes[0].toLowerCase()}-heading`}>
              <SectionHeading eyebrow={group.eyebrow} title={group.title} titleId={`teaching-${group.codes[0].toLowerCase()}-heading`} />
              <div className="teaching-course-group__list">
                {courses.filter((course) => group.codes.includes(course.code)).map((course) => (
                  <CourseCard key={course.code} course={course} index={courses.indexOf(course)} />
                ))}
              </div>
            </section>
          ))}
        </div>
        {/* Philosophy */}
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
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-50%',
              right: '-20%',
              width: '400px',
              height: '400px',
              background: 'radial-gradient(circle, rgba(129,140,248,0.07) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              marginBottom: '1.5rem',
            }}
          >
            Teaching Philosophy
          </div>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(1rem, 2vw, 1.3rem)',
              fontWeight: 300,
              color: 'var(--text-1)',
              lineHeight: 1.7,
              maxWidth: '680px',
              position: 'relative',
              zIndex: 1,
            }}
          >
            I don't just teach programming — I prepare students for real industry problems.
            My dual role as educator and practicing engineer allows me to bring{' '}
            <span style={{ color: 'var(--accent)' }}>current development practices</span>{' '}
            directly into the classroom.
          </p>
        </Motion.div>

        {/* CTA */}
        <div style={{ marginTop: '5rem', textAlign: 'center' }}>
          <Button to="/contact" variant="outline">Academic Collaboration <span aria-hidden="true">↗</span></Button>
        </div>
      </div>
    </div>
  );
};

export default Teaching;
