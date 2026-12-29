import { useEffect, useRef } from 'react';
import { motion as Motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { professionalExperience } from '../data/professionalExperience';
import PageIntro from '../components/ui/PageIntro';
import SectionHeading from '../components/ui/SectionHeading';
import './experience.css';

gsap.registerPlugin(ScrollTrigger);

function ExperienceCard({ item, index }) {
  return <Motion.details className="experience-card glass-surface" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: .5, delay: Math.min(index * .06, .3) }} style={{ '--experience-color': item.color }}>
    <summary><span className="experience-card__marker" aria-hidden="true" /><span className="experience-card__content"><span className="label">Academic responsibility</span><strong>{item.title}</strong><span className="experience-card__summary">{item.summary}</span></span><ChevronDown className="experience-card__chevron" size={18} aria-hidden="true" /></summary>
    <div className="experience-card__details"><ul>{item.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul></div>
  </Motion.details>;
}

export default function Experience() {
  const timelineRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    if (!timelineRef.current || !progressRef.current) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(progressRef.current, { scaleY: 1 });
      return undefined;
    }
    const context = gsap.context(() => {
      gsap.fromTo(progressRef.current, { scaleY: 0 }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: timelineRef.current, start: 'top 72%', end: 'bottom 68%', scrub: 0.5 },
      });
    }, timelineRef);
    return () => context.revert();
  }, []);

  return <div className="experience-page page-shell" data-tour="experience">
    <div className="page-container page-container--narrow">
      <PageIntro eyebrow="Professional Experience" title={<>ASSISTANT<br /><span className="page-intro__accent">PROFESSOR</span></>} description={<>Department of MCA (Engineering)<br />Gokhale Education Society’s R.H. Sapat College of Engineering, Management Studies &amp; Research, Nashik.</>} />
      <SectionHeading eyebrow="Role scope" title="Academic responsibilities" description="Coordination, mentoring, supervision, and departmental academic contributions." />
      <div ref={timelineRef} className="experience-timeline" aria-label="Professional responsibilities"><div ref={progressRef} className="experience-timeline__progress" aria-hidden="true" />{professionalExperience.map((item, index) => <ExperienceCard key={item.id} item={item} index={index} />)}</div>
    </div>
  </div>;
}
