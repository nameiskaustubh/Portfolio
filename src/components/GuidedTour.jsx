import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import './guided-tour.css';

const steps = [
  { route: '/', selector: '[data-tour="home"]', title: 'Introduction', text: 'Start with the person, perspective and work behind this portfolio.' },
  { route: '/work', selector: '[data-tour="work"]', title: 'Project work', text: 'Browse engineering case studies, project categories and verified source links.' },
  { route: '/capabilities', selector: '[data-tour="skills"]', title: 'Technical ecosystem', text: 'Explore the technologies orbiting software engineering.' },
  { route: '/experience', selector: '[data-tour="experience"]', title: 'Academic experience', text: 'Review academic coordination, mentoring and project supervision.' },
  { route: '/teaching', selector: '[data-tour="teaching"]', title: 'Teaching', text: 'See the programming subjects and concepts covered.' },
  { route: '/professionalengagements', selector: '[data-tour="research"]', title: 'Research and achievements', text: 'Review the academic qualification and project recognition listed here.' },
  { route: '/dsa', selector: '[data-tour="achievements"]', title: 'Practice and learning', text: 'Explore problem-solving practice and technical learning.' },
  { route: '/contact', selector: '[data-tour="contact"]', title: 'Contact', text: 'Continue the conversation or discuss a collaboration.' },
];

export default function GuidedTour({ open, onClose }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [targetRect, setTargetRect] = useState(null);
  const panelRef = useRef(null);
  const closeRef = useRef(onClose);
  const location = useLocation();
  const navigate = useNavigate();
  const step = steps[stepIndex];

  useEffect(() => { closeRef.current = onClose; }, [onClose]);
  useEffect(() => { if (open) setStepIndex(0); }, [open]);

  const measureTarget = useCallback(() => {
    const target = document.querySelector(step.selector);
    if (!target) return;
    const rect = target.getBoundingClientRect();
    setTargetRect({ top: rect.top, left: rect.left, width: rect.width, height: rect.height });
  }, [step.selector]);

  useLayoutEffect(() => {
    if (!open || location.pathname.toLowerCase() !== step.route.toLowerCase()) return undefined;
    const timeoutId = window.setTimeout(() => {
      document.querySelector(step.selector)?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'center',
      });
      window.requestAnimationFrame(measureTarget);
    }, 700);
    return () => window.clearTimeout(timeoutId);
  }, [location.pathname, measureTarget, open, step.route, step.selector]);

  useEffect(() => {
    if (!open) return undefined;
    const update = () => measureTarget();
    window.addEventListener('resize', update, { passive: true });
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update);
    };
  }, [measureTarget, open]);

  useEffect(() => {
    if (!open) return undefined;
    const returnFocus = document.activeElement;
    const background = document.querySelectorAll('.site-header, main, footer');
    const previousInert = [...background].map((element) => element.inert);
    background.forEach((element) => { element.inert = true; });
    window.__lenis__?.stop();
    panelRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeRef.current();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = [...panelRef.current.querySelectorAll('button:not([disabled])')];
      if (!focusable.length) {
        event.preventDefault();
        panelRef.current.focus();
      } else if (event.shiftKey && document.activeElement === panelRef.current) {
        event.preventDefault();
        focusable[focusable.length - 1].focus();
      } else if (event.shiftKey && document.activeElement === focusable[0]) {
        event.preventDefault();
        focusable[focusable.length - 1].focus();
      } else if (!event.shiftKey && document.activeElement === focusable[focusable.length - 1]) {
        event.preventDefault();
        focusable[0].focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      background.forEach((element, index) => { element.inert = previousInert[index]; });
      window.__lenis__?.start();
      if (returnFocus instanceof HTMLElement && returnFocus.isConnected) returnFocus.focus({ preventScroll: true });
    };
  }, [open]);

  const goToStep = (index) => {
    const bounded = Math.max(0, Math.min(steps.length - 1, index));
    setTargetRect(null);
    setStepIndex(bounded);
    if (steps[bounded].route.toLowerCase() !== location.pathname.toLowerCase()) navigate(steps[bounded].route);
  };
  const nextStep = () => stepIndex === steps.length - 1 ? closeRef.current() : goToStep(stepIndex + 1);
  const previousStep = () => goToStep(stepIndex - 1);

  if (!open) return null;
  const tooltipTop = targetRect ? Math.min(window.innerHeight - 190, targetRect.top + targetRect.height + 14) : 96;
  const tooltipLeft = targetRect ? Math.max(16, Math.min(window.innerWidth - 360, targetRect.left + targetRect.width / 2 - 170)) : 16;

  return (
    <div className="guided-tour" role="presentation" onWheel={(event) => event.preventDefault()} onTouchMove={(event) => event.preventDefault()}>
      <div className="guided-tour__backdrop" aria-hidden="true" />
      {targetRect && <div className="guided-tour__spotlight" aria-hidden="true" style={{ top: targetRect.top - 8, left: targetRect.left - 8, width: targetRect.width + 16, height: targetRect.height + 16 }} />}
      <section ref={panelRef} className="guided-tour__panel glass-surface" role="dialog" aria-modal="true" aria-labelledby="guided-tour-title" tabIndex={-1} style={{ top: tooltipTop, left: tooltipLeft }}>
        <div className="guided-tour__top">
          <span className="label">Portfolio tour · {stepIndex + 1} / {steps.length}</span>
          <button type="button" aria-label="Exit portfolio tour" onClick={closeRef.current}><X size={17} aria-hidden="true" /></button>
        </div>
        <h2 id="guided-tour-title" aria-live="polite" aria-atomic="true">{step.title}</h2>
        <p>{step.text}</p>
        <div className="guided-tour__progress" role="progressbar" aria-label="Tour progress" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={stepIndex + 1}><i style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }} /></div>
        <div className="guided-tour__actions">
          <button type="button" className="guided-tour__skip" onClick={closeRef.current}>Skip tour</button>
          <div>
            {stepIndex > 0 && <button type="button" aria-label="Previous tour step" onClick={previousStep}><ArrowLeft size={16} aria-hidden="true" /></button>}
            <button type="button" className="guided-tour__next" onClick={nextStep}>{stepIndex === steps.length - 1 ? 'Finish' : 'Next'} <ArrowRight size={16} aria-hidden="true" /></button>
          </div>
        </div>
      </section>
    </div>
  );
}
