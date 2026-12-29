import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { Compass, Moon, Search, Sparkles, Sun } from 'lucide-react';
import './Navbar.css';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/work', label: 'Work' },
  { path: '/teaching', label: 'Teaching' },
  { path: '/experience', label: 'Experience' },
  { path: '/capabilities', label: 'Skills' },
  { path: '/dsa', label: 'DSA' },
  { path: '/professionalengagements', label: 'Research' },
  { path: '/contact', label: 'Contact' },
];

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/nameiskaustubh' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/kaustubh-deshmukh8851' },
];

const Navbar = ({ theme = 'dark', sceneEnabled = true, onToggleScene = () => {}, onToggleTheme = () => {}, onStartTour = () => {}, onOpenCommands = () => {} }) => {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 48);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef(null);
  const mobilePanelRef = useRef(null);
  const mobileItemsRef = useRef([]);
  const progressRef = useRef(null);

  useEffect(() => {
    let activeLenis = null;
    const updateProgress = (event) => {
      const scrollingElement = document.scrollingElement;
      const available = Math.max(1, scrollingElement.scrollHeight - window.innerHeight);
      const scrollPosition = typeof event?.scroll === 'number'
        ? event.scroll
        : (activeLenis?.scroll ?? window.scrollY);
      const progress = Math.min(1, Math.max(0, scrollPosition / available));
      progressRef.current?.style.setProperty('--scroll-progress', progress);
    };

    const attachProgressSource = () => {
      if (activeLenis) activeLenis.off('scroll', updateProgress);
      window.removeEventListener('scroll', updateProgress);
      activeLenis = window.__lenis__ || null;
      if (activeLenis) {
        activeLenis.on('scroll', updateProgress);
        updateProgress({ scroll: activeLenis.scroll });
      } else {
        window.addEventListener('scroll', updateProgress, { passive: true });
        updateProgress();
      }
    };

    attachProgressSource();
    window.addEventListener('lenis-ready', attachProgressSource);
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      if (activeLenis) activeLenis.off('scroll', updateProgress);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      window.removeEventListener('lenis-ready', attachProgressSource);
    };
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const panel = mobilePanelRef.current;
    const items = mobileItemsRef.current.filter(Boolean);
    if (!panel) return undefined;

    gsap.killTweensOf([panel, ...items]);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(panel, { clipPath: mobileOpen ? 'circle(150% at 95% 5%)' : 'circle(0% at 95% 5%)' });
      gsap.set(items, { opacity: mobileOpen ? 1 : 0, x: 0 });
      return undefined;
    }

    if (mobileOpen) {
      gsap.to(panel, { clipPath: 'circle(150% at 95% 5%)', duration: 0.65, ease: 'power3.inOut' });
      gsap.fromTo(items, { opacity: 0, x: -18 }, {
        opacity: 1,
        x: 0,
        duration: 0.38,
        stagger: 0.045,
        ease: 'power2.out',
        delay: 0.18,
      });
    } else {
      gsap.to(panel, { clipPath: 'circle(0% at 95% 5%)', duration: 0.45, ease: 'power2.inOut' });
      gsap.set(items, { opacity: 0, x: 0, delay: 0.45 });
    }

    return () => gsap.killTweensOf([panel, ...items]);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const panel = mobilePanelRef.current;
    const menuButton = menuButtonRef.current;
    const background = document.querySelectorAll('main, footer, .site-brand, .site-nav-links, .site-resume-link, .theme-toggle, .tour-trigger, .scene-toggle, .command-trigger');
    const previousInert = [...background].map((element) => element.inert);
    const previousOverflow = document.body.style.overflow;
    background.forEach((element) => { element.inert = true; });
    document.body.style.overflow = 'hidden';
    window.__lenis__?.stop();

    const getFocusable = () => [menuButton, ...panel.querySelectorAll('a[href], button:not([disabled])')].filter(Boolean);
    panel.querySelector('.mobile-navigation__link')?.focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileOpen(false);
        menuButtonRef.current?.focus({ preventScroll: true });
        return;
      }

      const focusable = getFocusable();
      if (event.key !== 'Tab' || focusable.length < 2) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      background.forEach((element, index) => { element.inert = previousInert[index]; });
      document.body.style.overflow = previousOverflow;
      window.__lenis__?.start();
      menuButton?.focus({ preventScroll: true });
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isActive = (path) => {
    const normalize = (value) => value.toLowerCase().replace(/\/+$/, '') || '/';
    const current = normalize(location.pathname);
    const target = normalize(path);
    return target === '/' ? current === '/' : current === target || current.startsWith(`${target}/`);
  };

  return (
    <>
      <div ref={progressRef} className="site-scroll-progress" aria-hidden="true" />
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`} data-section={location.pathname.toLowerCase()}>
        <nav className="site-header__inner" aria-label="Primary navigation">
          <Link className="site-brand" to="/" aria-label="Kaustubh Deshmukh, home">
            <span className="site-brand__monogram" aria-hidden="true">KD</span>
            <span className="site-brand__name">KAUSTUBH DESHMUKH</span>
          </Link>

          <div className="site-nav-links">
            {navItems.map((item) => (
              <Link
                key={item.path}
                className={`site-nav-link ${isActive(item.path) ? 'site-nav-link--active' : ''}`}
                to={item.path}
                aria-current={isActive(item.path) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <button
            className="command-trigger"
            type="button"
            onClick={onOpenCommands}
            aria-label="Search portfolio pages"
            aria-keyshortcuts="Control+K Meta+K"
            title="Search pages (Ctrl+K)"
          >
            <Search size={16} aria-hidden="true" />
            <span>Ctrl K</span>
          </button>

          <a
            className="site-resume-link"
            href="/assets/Kaustubh_Deshmukh_Resume1.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume <span aria-hidden="true">↗</span>
          </a>

          <button className="theme-toggle" type="button" role="switch" aria-checked={theme === 'light'} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} onClick={onToggleTheme}>
            {theme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          </button>
          <button className="tour-trigger" type="button" aria-label="Start interactive portfolio tour" title="Explore my portfolio" onClick={onStartTour}><Compass size={17} aria-hidden="true" /></button>
          <button
            className="scene-toggle"
            type="button"
            aria-label={sceneEnabled ? 'Turn off ambient structure' : 'Turn on ambient structure'}
            aria-pressed={sceneEnabled}
            title={sceneEnabled ? 'Turn off ambient structure' : 'Turn on ambient structure'}
            onClick={onToggleScene}
          >
            <Sparkles size={17} aria-hidden="true" />
          </button>

          <button
            ref={menuButtonRef}
            className={`site-menu-toggle ${mobileOpen ? 'site-menu-toggle--open' : ''}`}
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </nav>
      </header>

      <div
        ref={mobilePanelRef}
        id="mobile-navigation"
        className="mobile-navigation"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        role="dialog"
        aria-modal={mobileOpen ? 'true' : undefined}
        aria-label="Mobile navigation"
      >
        <div className="mobile-navigation__content">
          <p className="mobile-navigation__eyebrow">Navigate the portfolio</p>
          <nav className="mobile-navigation__links" aria-label="Mobile navigation">
            {navItems.map((item, index) => (
              <Link
                key={item.path}
                ref={(element) => { mobileItemsRef.current[index] = element; }}
                className={`mobile-navigation__link ${isActive(item.path) ? 'mobile-navigation__link--active' : ''}`}
                to={item.path}
                aria-current={isActive(item.path) ? 'page' : undefined}
                onClick={() => setMobileOpen(false)}
              >
                <span className="mobile-navigation__index">0{index + 1}</span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mobile-navigation__footer">
            <button className="mobile-tour-trigger" type="button" onClick={() => { setMobileOpen(false); onStartTour(); }}>Explore my portfolio <span aria-hidden="true">→</span></button>
            <a href="/assets/Kaustubh_Deshmukh_Resume1.pdf" target="_blank" rel="noopener noreferrer">Resume <span aria-hidden="true">↗</span></a>
            {socialLinks.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label} <span aria-hidden="true">↗</span></a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
