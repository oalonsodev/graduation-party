# Tasks: Graduation Invitation Landing Page

**Input**: Design documents from `/specs/001-graduation-invite/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Initialize React project with Vite in repository root
- [x] T002 Install Tailwind CSS, its dependencies, and lucide-react
- [x] T003 Configure Tailwind in `tailwind.config.js` and `src/index.css`
- [x] T004 Create environment variable template in `.env.example`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [x] T005 [P] Setup main App layout and global typography in `src/App.tsx`
- [x] T006 [P] Create custom `useCountdown` hook in `src/hooks/useCountdown.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - View Event Details & Countdown (Priority: P1) 🎯 MVP

**Goal**: Guests want to know whose graduation it is, the main details of the party, and exactly how much time is left.
**Independent Test**: Load the page and verify the hero section and countdown render correctly, followed by the details section.

### Implementation for User Story 1

- [x] T007 [P] [US1] Create Hero component in `src/components/Hero.tsx`
- [x] T008 [P] [US1] Create Countdown UI component utilizing the hook in `src/components/Countdown.tsx`
- [x] T009 [P] [US1] Create EventDetails component for banquet info in `src/components/EventDetails.tsx`
- [x] T010 [US1] Integrate Hero, Countdown, and EventDetails into `src/App.tsx`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently.

---

## Phase 4: User Story 2 - View Location & Timeline (Priority: P1)

**Goal**: Guests need to know the location of the event and the schedule so they can arrive on time.
**Independent Test**: Scroll to the location section, verify the map renders via env var URL (or falls back), and check the visual timeline.

### Implementation for User Story 2

- [x] T011 [P] [US2] Create LocationMap component (with fallback UI) in `src/components/LocationMap.tsx`
- [x] T012 [P] [US2] Create Timeline component with lucide icons in `src/components/Timeline.tsx`
- [x] T013 [US2] Integrate LocationMap and Timeline into `src/App.tsx`

**Checkpoint**: Both US1 and US2 are completely functional.

---

## Phase 5: User Story 3 - RSVP via WhatsApp (Priority: P1)

**Goal**: Guests must be able to confirm their attendance easily so the host can have an accurate headcount.
**Independent Test**: Click the RSVP button and verify it opens a `wa.me/` link with the env var phone number and message.

### Implementation for User Story 3

- [x] T014 [P] [US3] Create RSVPButton component handling WhatsApp redirect in `src/components/RSVPButton.tsx`
- [x] T015 [US3] Integrate RSVPButton into `src/App.tsx`

**Checkpoint**: All user stories should now be independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T016 Run Lighthouse audit to ensure 90+ Mobile Score
- [x] T017 Refine mobile responsiveness and fluid transitions
- [x] T018 Execute validation scenarios outlined in `quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion
- **User Stories (Phase 3-5)**: All depend on Foundational phase completion. Since all are P1, they can be implemented sequentially to build the page top-to-bottom.
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### Parallel Opportunities

- Hooks (`useCountdown`) and UI components without logic dependencies can be developed simultaneously.
- `LocationMap`, `Timeline`, and `EventDetails` components do not depend on each other and can be built in parallel.

### Implementation Strategy

#### Incremental Delivery
1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deliver (MVP)
3. Add User Story 2 → Test independently → Deliver
4. Add User Story 3 → Test independently → Deliver
