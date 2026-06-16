# Research & Technology Decisions

## Countdown Timer Implementation
**Decision**: Create a custom `useCountdown` React hook instead of relying on external libraries like `react-countdown`.
**Rationale**: The countdown logic is straightforward (calculating the difference between a target date and `Date.now()`). A custom hook avoids unnecessary bundle size bloat, gives complete control over the layout shift (handling the zero-state when the target date is reached), and perfectly fits the React 18 functional paradigm.
**Alternatives considered**: Using `react-countdown` (heavier, less customizable formatting without extra wrappers).

## Map Integration
**Decision**: Use an embedded Google Maps `<iframe>` driven by an environment variable.
**Rationale**: An iframe is the simplest, most performant way to embed a map without requiring complex API keys exposed to the client or adding heavy mapping libraries like `leaflet` or `react-google-maps`.
**Alternatives considered**: Google Maps Javascript API (requires managing API keys and adds unnecessary complexity for a simple location pin).

## Styling and Assets
**Decision**: Tailwind CSS for styling and `lucide-react` for icons.
**Rationale**: Tailwind aligns with the constitution's mobile-first directive and rapid development requirements. `lucide-react` provides lightweight, consistent, and tree-shakeable SVG icons for the timeline, RSVP, and location components.
