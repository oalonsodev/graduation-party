# Quickstart Validation Guide

Follow these steps to validate the Graduation Invitation Landing Page locally.

## Prerequisites
- Node.js (v18+)
- npm or yarn

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a local `.env.local` file with test configurations:
   ```bash
   cat <<EOF > .env.local
   VITE_EVENT_DATE="2026-07-15T15:00:00"
   VITE_MAP_URL="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115132.86107248881!2d-100.4072671!3d25.6487281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86629531b437f8f5%3A0xa3d3d3ca6ac89894!2sMonterrey%2C%20N.L.!5e0!3m2!1sen!2smx!4v1700000000000!5m2!1sen!2smx"
   VITE_RSVP_PHONE="5215551234567"
   VITE_RSVP_MESSAGE="Hola!%20Confirmo%20mi%20asistencia%20a%20la%20fiesta%20de%20Rony."
   EOF
   ```

## Running the Application

Start the local development server:
```bash
npm run dev
```

Open your browser to `http://localhost:5173`.

## Validation Scenarios

1. **Verify Countdown**: Check that the countdown accurately reflects the time remaining until July 15, 2026. Temporarily change `VITE_EVENT_DATE` to a past date to verify the "¡Hoy es la fiesta, a celebrar!" message appears.
2. **Verify Map**: Scroll down and ensure the Google Maps iframe loads successfully using the test URL.
3. **Verify RSVP**: Click the "Confirmar Asistencia por WhatsApp" button at the bottom. Verify it redirects you to `https://wa.me/5215551234567?text=Hola!...`.
4. **Responsive Check**: Use Chrome DevTools (F12) to toggle device simulation and confirm the layout renders correctly on mobile devices.
