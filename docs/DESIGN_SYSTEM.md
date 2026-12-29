# Portfolio design system

The shared tokens live in `src/styles/Global.css`. Reusable UI component styles live in `src/components/ui/ui.css`, imported once from `src/main.jsx`. Existing page components keep their current APIs and layouts; compatibility aliases in the global stylesheet let them adopt the refreshed tokens without requiring a page-wide migration.

## Visual foundation

- Dark surfaces: main `#09090F`, secondary `#100D19`, elevated `#171322`.
- Primary accent: electric violet `#7C3AED`, with secondary `#8B5CF6`, accessible light accent `#A78BFA`, and deep state `#5B21B6`.
- Text: `#F5F3FA`, `#B8B2C6`, and `#858092` for primary, secondary, and muted roles.
- Border, surface, shadow, gradient, and interactive state colors use semantic `--color-*`, `--state-*`, and `--gradient-*` tokens.
- Bebas Neue remains the display face, Manrope the heading/body face, and JetBrains Mono the metadata face.
- Layout uses a 4 px based spacing scale, responsive gutters, 44/72/82 rem inner content widths, and an 8/12/16/24 px radius scale.

Legacy aliases (`--bg-*`, `--accent`, `--text-*`, and `--border*`) map to the new values. New UI work should use the semantic tokens. Existing pages can move over incrementally when they are next edited.

## Component API

Import from `src/components/ui`:

```jsx
import { Badge, Button, Container, FormInput, GlassCard, SectionHeading } from '../components/ui';

<Container size="content">
  <SectionHeading eyebrow="Selected work" title="Projects" description="A short introduction." />
  <GlassCard variant="primary">
    <Badge variant="violet">Featured</Badge>
    <Button variant="primary" to="/work">Explore work</Button>
    <FormInput label="Email address" type="email" required />
  </GlassCard>
</Container>
```

- `Button`: native button, anchor, or React Router link semantics via `to`, with `primary`, `secondary`, `outline`, and `ghost` variants and `sm`, `md`, and `lg` sizes. Native buttons expose the disabled state; disabled links render a non-interactive disabled element.
- `SectionHeading`: semantic heading level via `as`, optional eyebrow/description, and left/center alignment.
- `Container`: `narrow`, `content`, `wide`, or `full` width.
- `GlassCard`: `primary`, `secondary`, `elevated`, or restrained `glass` surface.
- `Badge`: neutral, violet, success, or warning status treatment.
- `FormInput`: labelled input or textarea with optional hint/error relationships and forwarded ref.

Controls use visible focus styling, a minimum 44 px control height, disabled/error states, and reduced-motion-aware transitions. The components are foundations only; existing pages have not been converted to use them.

## Responsive and motion conventions

The foundation uses the existing mobile breakpoint at 767 px and tablet range through 1023 px; desktop rules begin at 1024 px. Containers use responsive gutters, heading sizes use `clamp()`, and UI grids use auto-fit columns with a 16 rem minimum that collapses naturally at narrow widths.

Motion tokens are `--duration-fast` (200 ms), `--duration-base` (280 ms), and `--duration-slow` (480 ms), with standard and emphasized easing tokens. GSAP remains responsible for complex timelines and scroll sequences, Framer Motion for React state/route transitions, and CSS for lightweight state transitions. This phase adds no page animation.
