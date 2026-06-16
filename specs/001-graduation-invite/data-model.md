# Data Model & State

As a static Single Page Application, there is no backend database. The "Data Model" consists of runtime environment variables and ephemeral local state.

## Environment Variables

These variables MUST be configured in the `.env` file (and production hosting platform):

- `VITE_EVENT_DATE`: The target date and time for the countdown (e.g., `2026-07-15T15:00:00`).
- `VITE_MAP_URL`: The iframe `src` URL for the embedded map.
- `VITE_RSVP_PHONE`: The WhatsApp phone number (including country code) for the RSVP (e.g., `5215551234567`).
- `VITE_RSVP_MESSAGE`: The URL-encoded message for the WhatsApp pre-filled text.

## Component State

### Countdown State (`useCountdown` hook)
- `timeLeft`: Object containing `days`, `hours`, `minutes`, `seconds`.
- `isExpired`: Boolean indicating if `Date.now() >= VITE_EVENT_DATE`.

### UI State
- Animations/Transitions: Handled via CSS classes (Tailwind) rather than heavy React state to maintain high performance.
