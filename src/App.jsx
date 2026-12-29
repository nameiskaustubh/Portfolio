/**
 * App.jsx — Root Application
 * 
 * Orchestrates:
 *  - Loader (cinematic intro, shown once)
 *  - CustomCursor (global magnetic cursor)
 *  - Lenis (smooth scroll)
 *  - Navbar + Footer
 *  - Framer Motion page transitions
 *  - GSAP scroll reveals (global .reveal class batch)
 * 
 * ROUTE NAMING FIX:
 *  All routes are lowercase to match Navbar links.
 */

import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion as Motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

import Navbar       from './components/Navbar';
import Footer       from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Loader       from './components/Loader';
import CommandPalette from './components/CommandPalette';
import ErrorBoundary from './components/ErrorBoundary';

const Home = lazy(() => import('./pages/Home'));
const Capabilities = lazy(() => import('./pages/Capabilities'));
const DSA = lazy(() => import('./pages/DSA'));
const Work = lazy(() => import('./pages/Work'));
const Teaching = lazy(() => import('./pages/Teaching'));
const Experience = lazy(() => import('./pages/Experience'));
const ProfessionalEngagements = lazy(() => import('./pages/ProfessionalEngagements'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
import GuidedTour             from './components/GuidedTour';

import { useLenis } from './hooks/useLenis';
import { MOTION } from './motion/motionTokens';
import StaticStructure from './3d/StaticStructure';

const Scene = lazy(() => import('./3d/Scene'));

gsap.registerPlugin(ScrollTrigger);

/* ============================================================
   Page transition variants
   ============================================================ */
const pageVariants = {
  initial: { opacity: 0, y: 20, scale: .992, rotateX: 1.4 },
  enter:   { opacity: 1, y: 0, scale: 1, rotateX: 0,
    transition: { duration: MOTION.section, ease: MOTION.easeEmphasized } },
  exit:    { opacity: 0, y: -12, scale: .995,
    transition: { duration: MOTION.route, ease: MOTION.easeStandard } },
};
const reducedPageVariants = {
  initial: { opacity: 0 },
  enter: { opacity: 1, transition: { duration: 0.12 } },
  exit: { opacity: 0, transition: { duration: 0.08 } },
};

/* ============================================================
   Animated routes
   ============================================================ */
function AnimatedRoutes() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  // Re-register scroll reveals after route change
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Motion.div
        className="route-stage"
        key={location.pathname}
        variants={prefersReducedMotion ? reducedPageVariants : pageVariants}
        initial="initial"
        animate="enter"
        exit="exit"
        style={{ width: '100%', transformPerspective: 1400, transformOrigin: '50% 0%' }}
      >
        <Suspense fallback={<div className="route-loading" role="status">Loading section…</div>}>
        <Routes location={location}>
          <Route path="/"                       element={<Home />} />
          <Route path="/work"                   element={<Work />} />
          <Route path="/teaching"               element={<Teaching />} />
          <Route path="/experience"             element={<Experience />} />
          <Route path="/capabilities"           element={<Capabilities />} />
          <Route path="/dsa"                    element={<DSA />} />
          <Route path="/professionalengagements" element={<ProfessionalEngagements />} />
          <Route path="/contact"                element={<Contact />} />
          {/* Redirect old capitalized routes for backwards compat */}
          <Route path="/Work"                   element={<Work />} />
          <Route path="/Teaching"               element={<Teaching />} />
          <Route path="/Experience"             element={<Experience />} />
          <Route path="/Capabilities"           element={<Capabilities />} />
          <Route path="/DSA"                    element={<DSA />} />
          <Route path="/ProfessionalEngagements" element={<ProfessionalEngagements />} />
          <Route path="/Contact"                element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </Motion.div>
    </AnimatePresence>
  );
}

/* ============================================================
   App shell with Lenis
   ============================================================ */
function canRenderScene() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) return false;
  if (navigator.deviceMemory && navigator.deviceMemory <= 2) return false;

  const probe = document.createElement('canvas');
  const context = probe.getContext('webgl2', { failIfMajorPerformanceCaveat: true })
    || probe.getContext('webgl', { failIfMajorPerformanceCaveat: true });
  context?.getExtension('WEBGL_lose_context')?.loseContext();
  return Boolean(context);
}

function AppShell() {
  const frameAdvanceRef = useRef(null);
  useLenis(frameAdvanceRef);
  const [tourOpen, setTourOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [sceneEnabled, setSceneEnabled] = useState(true);
  const [sceneCapable, setSceneCapable] = useState(false);
  const [sceneForce, setSceneForce] = useState(false);
  const [sceneReason, setSceneReason] = useState('Checking 3D support');
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 767px)').matches);
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  });

  useEffect(() => {
    let cancelled = false;
    let timeoutId;
    let idleId;
    const probe = () => {
      if (cancelled) return;
      if (prefersReducedMotion) {
        setSceneReason('Reduced motion is enabled');
        setSceneCapable(false);
        return;
      }
      if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) {
        setSceneReason('This device is below the 3D speed threshold');
        setSceneCapable(false);
        return;
      }
      if (navigator.deviceMemory && navigator.deviceMemory <= 2) {
        setSceneReason('This device is below the 3D memory threshold');
        setSceneCapable(false);
        return;
      }
      const capable = canRenderScene();
      setSceneReason(capable ? '' : 'WebGL is unavailable');
      setSceneCapable(capable);
    };

    if (prefersReducedMotion) {
      setSceneReason('Reduced motion is enabled');
      setSceneCapable(false);
      return () => { cancelled = true; };
    }

    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(probe, { timeout: 1200 });
    } else {
      timeoutId = window.setTimeout(probe, 160);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(query.matches);
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const sceneLayer = sceneEnabled && (
    sceneCapable || sceneForce ? (
      <ErrorBoundary fallback={<StaticStructure pathname={location.pathname} />}>
        <Suspense fallback={<StaticStructure pathname={location.pathname} />}>
          <Scene
            pathname={location.pathname}
            particleCount={isMobile ? 480 : 1200}
            frameAdvanceRef={frameAdvanceRef}
          />
        </Suspense>
      </ErrorBoundary>
    ) : (
      <>
        <StaticStructure pathname={location.pathname} />
        <div className="road-trip-fallback" role="status">
          <span>{sceneReason}. Quick view is active.</span>
          <button type="button" onClick={() => navigate(location.pathname === '/' ? '/work' : '/')}>Quick view</button>
          {sceneReason === 'WebGL is unavailable' && (
            <button type="button" onClick={() => setSceneForce(true)}>Start 3D anyway</button>
          )}
        </div>
      </>
    )
  );

  return (
    <div
      className="app-shell"
      style={{
        position: 'relative',
        isolation: 'isolate',
        background: 'transparent',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {sceneLayer}
      <Navbar
        theme={theme}
        sceneEnabled={sceneEnabled}
        onOpenCommands={() => setCommandPaletteOpen(true)}
        onToggleScene={() => setSceneEnabled((enabled) => !enabled)}
        onToggleTheme={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
        onStartTour={() => setTourOpen(true)}
      />
      <CommandPalette open={commandPaletteOpen} onOpen={() => setCommandPaletteOpen(true)} onClose={() => setCommandPaletteOpen(false)} />
      <GuidedTour open={tourOpen} onClose={() => setTourOpen(false)} />
      <main style={{ flexGrow: 1, position: 'relative', zIndex: 1 }}>
        <AnimatedRoutes />
      </main>
      <div style={{ position: 'relative', zIndex: 1 }}><Footer /></div>
    </div>
  );
}

/* ============================================================
   Root
   ============================================================ */
function App() {
  const [loaded, setLoaded] = useState(false);

  // Check sessionStorage so loader only plays once per session
  const [showLoader, setShowLoader] = useState(() => {
    return !sessionStorage.getItem('portfolio_loaded');
  });

  const handleLoaderComplete = () => {
    sessionStorage.setItem('portfolio_loaded', 'true');
    setShowLoader(false);
    setLoaded(true);
  };

  return (
    <MotionConfig reducedMotion="user">
    <Router>
      {/* Custom cursor — global */}
      <CustomCursor />

      {/* Cinematic loader — first visit only */}
      <AnimatePresence>
        {showLoader && (
          <Loader onComplete={handleLoaderComplete} />
        )}
      </AnimatePresence>

      {/* Main site — fades in after loader */}
      <Motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded || !showLoader ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        {(!showLoader || loaded) && <AppShell />}
      </Motion.div>
    </Router>
    </MotionConfig>
  );
}

export default App;
