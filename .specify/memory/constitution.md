<!--
Sync Impact Report:
- Version change: Initial → 1.0.0
- Modified principles:
  - Added Clean Architecture & Modular Design
  - Added Performance & Optimization
  - Added Environment Configuration
  - Added Mobile-First & Accessibility
  - Added Semantic Structure
- Added sections: Technology Stack Requirements, Development Workflow
- Removed sections: N/A
- Templates requiring updates: ✅ .specify/templates/plan-template.md
- Follow-up TODOs: None
-->
# React Web Frontend Project Constitution

## Core Principles

### I. Clean Architecture & Modular Design
The project MUST follow Clean Architecture principles and use a modular design based on reusable components.

### II. Performance & Optimization
The frontend MUST be modern, fast, and optimized, utilizing React with Vite as the bundler and Tailwind CSS for styling.

### III. Environment Configuration
Environment variables (.env files) MUST be supported from the very beginning to inject configurations such as contact numbers and coordinates. Hardcoding these values is strictly prohibited.

### IV. Mobile-First & Accessibility
Implementations MUST use a mobile-first design approach to ensure perfect rendering on mobile devices, and MUST include basic accessibility (a11y) practices.

### V. Semantic Structure
The project MUST maintain a semantic folder structure to ensure maintainability and clarity.

## Technology Stack Requirements

- **Framework**: React
- **Bundler**: Vite
- **Styling**: Tailwind CSS

## Development Workflow

- All UI components must be designed mobile-first.
- Environment variables must be documented and updated as necessary.

## Governance

All PRs and code reviews MUST verify compliance with Clean Architecture and mobile-first design. New components MUST be modular and reusable. Changes to external configurations MUST be managed via environment variables.

**Version**: 1.0.0 | **Ratified**: 2026-06-14 | **Last Amended**: 2026-06-14
