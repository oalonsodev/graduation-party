# Implementation Plan: Graduation Invitation Landing Page

**Branch**: `001-graduation-invite` | **Date**: 2026-06-15 | **Spec**: [spec.md](file:///Users/oalonso/Documents/GitHub/Personal/graduation/specs/001-graduation-invite/spec.md)

**Input**: Feature specification from `/specs/001-graduation-invite/spec.md`

## Summary

Develop a single-page interactive digital invitation for Rony's primary school graduation. The app will feature a vibrant, mobile-first design built with React, Vite, and Tailwind CSS. It includes a real-time countdown, event details, an embedded map, a visual timeline, and a WhatsApp RSVP button, with dynamic configurations managed via environment variables.

## Technical Context

**Language/Version**: TypeScript, HTML5, CSS3

**Primary Dependencies**: React 18, Vite, Tailwind CSS, lucide-react (for icons)

**Storage**: N/A (Stateless frontend application)

**Testing**: Vitest, React Testing Library

**Target Platform**: Web Browsers (Mobile-first, responsive to Desktop)

**Project Type**: Single Page Application (SPA)

**Performance Goals**: 90+ Lighthouse Mobile Score

**Constraints**: Configuration values (Countdown Date, Map URL, WhatsApp RSVP details) MUST be injected via environment variables. No backend server.

**Scale/Scope**: 1 Page (Hero, Details, Location, Timeline, RSVP)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Clean Architecture**: Yes. The UI will be modularized into discrete React components (Hero, Countdown, Details, MapCard, Timeline, RSVPCTA).
- **Environment Variables**: Yes. `VITE_EVENT_DATE`, `VITE_MAP_URL`, `VITE_RSVP_PHONE`, and `VITE_RSVP_MESSAGE` will be utilized.
- **Mobile-First**: Yes. Tailwind utility classes will target mobile layout as the default, scaling up for larger screens.
- **Technology Stack**: Yes. React + Vite + Tailwind CSS.

## Project Structure

### Documentation (this feature)

```text
specs/001-graduation-invite/
├── plan.md              # This file
├── research.md          # Technology decisions
├── data-model.md        # Environment variables & state
├── quickstart.md        # Validation guide
└── tasks.md             # To be generated
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── Hero.tsx
│   ├── Countdown.tsx
│   ├── EventDetails.tsx
│   ├── LocationMap.tsx
│   ├── Timeline.tsx
│   └── RSVPButton.tsx
├── hooks/
│   └── useCountdown.ts
├── App.tsx
├── main.tsx
└── index.css
```

**Structure Decision**: A single-project frontend structure is adopted as this is a standalone SPA. Components are separated by feature section.
