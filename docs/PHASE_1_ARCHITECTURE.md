# Phase 1 architecture notes

## Application shell and errors

- `src/main.jsx` is the single entry point for `src/styles/Global.css` and wraps the application in the root `ErrorBoundary`.
- `src/App.jsx` owns routing, page transitions, the shared navigation/footer shell, loader, cursor, and Lenis initialization. Existing route paths, including the legacy capitalized paths, remain registered.
- A catch-all route renders `src/pages/NotFound.jsx` inside the existing page transition wrapper.
- `ErrorBoundary` catches render and lifecycle errors below its boundary. It does not catch rejected requests, event-handler errors, or other asynchronous failures; those remain handled at the feature level.

## Animation responsibilities

- **GSAP:** complex timelines, ticker-driven sequences, and scroll-linked animation in page-specific logic and hooks.
- **Framer Motion:** route transitions and React component state transitions. Existing page-level interactions remain in place.
- **CSS:** theme, layout, lightweight hover states, and small decorative micro-interactions.

No animation package was added. New animation work should use these existing responsibilities and avoid duplicating the same transition in multiple systems.

## Voice assistant status and consolidation recommendation

Two implementations remain in the repository and neither is imported into the routed application:

1. `src/components/VoiceAssistant.jsx` is the earlier, larger implementation. Its direct OpenAI browser SDK and `VITE_OPENAI_API_KEY` usage were removed. Speech output now posts to `/api/speak` and reports a graceful text-only error if the endpoint is unavailable.
2. `src/features/VoiceAssistant/` separates UI, hook, voice profiles, response logic, and message rendering. It also posts speech requests to `/api/speak`, but that endpoint is not implemented in this repository.

Recommended consolidation: treat the feature-folder implementation as the candidate canonical version because its UI, state, and response data are separated. Keep both implementations unmounted and intact until the owner confirms the feature's intended role. Before mounting either one, review its behavior and privacy implications, add a protected server-side speech endpoint in a separately approved phase, and keep provider credentials exclusively on that server. Remove the legacy component only after the canonical version is accepted.

## External services and environment variables

- Contact delivery uses the EmailJS browser SDK and requires `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`. The page has a configuration guard; deployment values and actual delivery still need a deployment-side check.
- The DSA page requests public LeetCode statistics from third-party APIs, uses timeouts/cache, and surfaces an error if both providers fail. Availability and response shape remain outside this application's control.
- No OpenAI browser key is needed or documented in `.env.example`. A `VITE_` value is public to browser visitors and must not contain a private credential.

## Shared route structure canvas

- The R3F canvas is owned by `AppShell`, not by an individual route, and stays mounted while route content changes.
- On capable devices it is imported after the first paint/idle period. Reduced-motion preferences, weak hardware, and missing WebGL use the SVG static structure instead. The navigation scene switch disables either rendering mode.
- Route names are normalized to lowercase before selecting the particle target: Home text, Work architecture, Teaching tree, Experience path, Capabilities clusters, DSA graph, Professional Engagements network, Contact convergence, and scattered not-found points.
- The R3F root uses `frameloop="never"`; the existing GSAP ticker advances both Lenis and the R3F root. The journey hook no longer starts a separate animation-frame loop. Hidden tabs do not advance Lenis or the scene.
- Particle count is reduced on mobile. Canvas colors read the current semantic theme tokens so the dark and light palettes remain aligned.

## Work project interaction

- Project records, images, descriptions, outcomes, and existing links remain in `src/pages/Work.jsx`; no project details or URLs are added by the presentation layer.
- Project case-study sections open from an explicit button and retain keyboard-operable controls. Only one case study is expanded at a time; changing filters closes the open case.
- Category filters and project order controls remain available. Drag reorder remains supported, and the per-project up/down buttons remain the keyboard alternative.

## Shared navigation and route presentation

- The command palette opens from Ctrl/Cmd+K or the navigation search control. It searches the existing route destinations and navigates without replacing their registered aliases.
- Navbar scroll progress subscribes to Lenis scroll events when the smooth-scroll instance is available, with native scroll as the reduced-motion fallback.
- Space Grotesk is the display face, Manrope the body face, and JetBrains Mono the utility face. The shared type scale is defined by the `--type-*` tokens in `src/styles/Global.css`.
- Route-specific rings, oversized watermarks, and entry sweeps were removed so the persistent scene remains the common ambient visual and page content stays primary.
- Teaching lesson mode presents the existing course groups, courses, and topics as a labelled text map, and points learners to the existing course details for approach and outcomes.
- Capability accordions use semantic buttons and labelled regions. Technology names and categories remain available in a static, keyboard-accessible catalog; route-specific motion is supplied by the shared canvas.
