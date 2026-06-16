# Feature Specification: Graduation Invitation Landing Page

**Feature Branch**: `001-graduation-invite`

**Created**: 2026-06-14

**Status**: Draft

**Input**: User description: "Desarrolla una Landing Page de una sola página (Single Page Application) que servirá como invitación digital interactiva para la fiesta de graduación de primaria de Rony de Jesús Córdova de la Cruz. El diseño UI/UX debe tener un estilo fresco, juvenil, enérgico y divertido, adecuado para un niño de 11 años (utiliza colores vibrantes, tipografía moderna y transiciones fluidas). La página debe estar dividida en las siguientes secciones secuenciales: 1. Hero Section (Inicio): Un encabezado festivo con el nombre del graduado (\"¡Rony se gradúa!\"). Debajo, integra un Reloj de Cuenta Regresiva (Countdown) en tiempo real que apunte a la fecha y hora del evento. 2. Detalles y Menú: Una sección breve y visual que explique qué esperar del evento (música, fotos y baile). Incluye una nota atractiva sobre el banquete, mencionando que se servirán frijoles charros y tacos de asada. 3. Ubicación y Mapa: Una tarjeta que indique el nombre del salón/lugar y la dirección en texto. Debajo, integra un componente de mapa (tipo Google Maps iframe o enlace). Importante: La URL o coordenadas del mapa deben consumirse desde una variable de entorno. 4. Timeline / Itinerario Sugerido: Una pequeña línea de tiempo visual que muestre los momentos clave (Recepción, Entrada del Graduado, Comida, Pastel, Baile). 5. Confirmación de Asistencia (RSVP): Un Call to Action (CTA) principal al final de la página. Debe ser un botón grande y llamativo que diga \"Confirmar Asistencia por WhatsApp\". Al hacer clic, debe abrir un enlace de wa.me/ con un mensaje prellenado. Importante: El número de teléfono destino y el texto del mensaje deben consumirse mediante variables de entorno para facilitar su modificación."

## Clarifications

### Session 2026-06-15

- Q: What should the countdown component display once the event target date and time are reached? → A: Display a celebratory message (e.g., "¡Hoy es la fiesta, a celebrar!").
- Q: What should happen if the embedded map fails to load due to network issues or ad blockers? → A: Just show the textual address and a prominent "Mostrar en el mapa" button.
- Q: Is there a deadline for RSVPing? If so, should the RSVP button be disabled or hidden after a certain date? → A: No deadline enforced in the UI (always active).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View Event Details & Countdown (Priority: P1)

Guests want to know whose graduation it is, the main details of the party, and exactly how much time is left until the event starts.

**Why this priority**: This is the core purpose of the invitation; users must see this immediately upon opening the link.

**Independent Test**: Can be tested by loading the page and verifying the hero section ("¡Rony se gradúa!") and countdown render correctly, followed by the details section.

**Acceptance Scenarios**:

1. **Given** a user opens the landing page, **When** the page loads, **Then** they see the festive hero section "¡Rony se gradúa!" and a real-time countdown to the event.
2. **Given** the user scrolls down, **When** they reach the Details section, **Then** they see information about music, photos, dancing, and the menu (specifically mentioning frijoles charros y tacos de asada).

---

### User Story 2 - View Location & Timeline (Priority: P1)

Guests need to know the location of the event and the schedule so they can arrive on time and know what to expect.

**Why this priority**: Finding the venue and knowing the schedule is critical for event attendance.

**Independent Test**: Can be tested by scrolling to the location section, verifying the map renders using the environment variable URL, and checking the visual timeline.

**Acceptance Scenarios**:

1. **Given** the user is on the page, **When** they scroll to the Location section, **Then** they see the venue name/address and an embedded map.
2. **Given** the user looks at the Timeline, **When** they read it, **Then** they see the suggested itinerary (Recepción, Entrada del Graduado, Comida, Pastel, Baile).

---

### User Story 3 - RSVP via WhatsApp (Priority: P1)

Guests must be able to confirm their attendance easily so the host can have an accurate headcount.

**Why this priority**: An accurate headcount is necessary for the banquet and seating arrangements.

**Independent Test**: Can be tested by clicking the RSVP button and verifying it opens a `wa.me/` link with the correct phone number and pre-filled message from the environment variables.

**Acceptance Scenarios**:

1. **Given** the user reaches the bottom of the page, **When** they click "Confirmar Asistencia por WhatsApp", **Then** they are redirected to WhatsApp with a pre-filled message directed to the configured phone number.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a Hero Section with the text "¡Rony se gradúa!" and a real-time countdown timer to the event date. The target date for the countdown MUST be configurable via an environment variable. Once the target date and time are reached, the countdown MUST be replaced by a celebratory message (e.g., "¡Hoy es la fiesta!").
- **FR-002**: System MUST present a Details & Menu section mentioning music, photos, dancing, and the banquet (frijoles charros y tacos de asada).
- **FR-003**: System MUST display a Location section with a map component (e.g. iframe), utilizing a map URL/coordinates provided via an environment variable. If the map fails to load, it MUST gracefully degrade by showing the textual address and a prominent "Open in Maps" button.
- **FR-004**: System MUST display a visual Timeline with the following key moments in order: Recepción, Entrada del Graduado, Comida, Pastel, Baile.
- **FR-005**: System MUST provide an RSVP Call to Action button that opens a `wa.me/` link. The destination phone number and pre-filled message MUST be consumed from environment variables. The button MUST always remain active with no enforced deadline in the UI.
- **FR-006**: System MUST ensure the UI/UX is vibrant, energetic, and suitable for an 11-year-old child's graduation (using vibrant colors, modern typography, and fluid transitions).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of configurable external links (Map, WhatsApp), phone numbers, and the countdown target date are loaded dynamically via environment variables without requiring code changes.
- **SC-002**: The page achieves a 90+ Lighthouse score on Mobile for Performance, Accessibility, and Best Practices.
- **SC-003**: The countdown accurately calculates and displays the remaining time down to the second without UI layout shifts upon hydration.
- **SC-004**: Users can successfully click the RSVP button and be redirected to WhatsApp on both mobile and desktop browsers 100% of the time.

## Assumptions

- The application will be deployed on a hosting platform that supports environment variables at build and/or runtime (e.g., Vercel, Netlify).
- Guests have WhatsApp installed on their mobile devices or use WhatsApp Web if on a desktop browser.
- The target audience primarily uses mobile devices, reinforcing the strict mobile-first design mandate from the project constitution.
- The countdown target date is assumed to be provided via an environment variable to maintain consistency with the map and WhatsApp configurability.
