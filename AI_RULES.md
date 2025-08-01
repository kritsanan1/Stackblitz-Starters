# AI Development Rules for TourDerWang

This document outlines the core technologies used in the TourDerWang application and provides clear guidelines for their usage during development.

## 🚀 Tech Stack Overview

The TourDerWang platform is built on a modern and robust technology stack designed for performance, scalability, and maintainability:

*   **Frontend Framework:** React 18 with TypeScript for building dynamic and type-safe user interfaces.
*   **Styling:** Tailwind CSS for utility-first CSS, enabling rapid and consistent UI development. Custom components are styled using Tailwind classes.
*   **Backend Services:** Supabase, providing a PostgreSQL database, authentication, and real-time capabilities. Supabase Edge Functions are used for serverless logic.
*   **Client-Side Routing:** React Router DOM v6 for declarative navigation within the single-page application.
*   **Build Tool:** Vite 7.x, offering a fast development server and optimized production builds.
*   **Code Quality:** ESLint and Prettier for enforcing consistent code style and identifying potential issues.
*   **Icons:** Lucide-React for a comprehensive set of customizable SVG icons.
*   **UI Components:** Shadcn/ui for accessible and customizable pre-built UI components, ensuring a consistent design system.
*   **Mapping:** Mapbox GL JS for interactive maps and geospatial features, integrated with Supabase Edge Functions for search and directions.

## 🛠️ Library Usage Guidelines

To maintain consistency, performance, and ease of collaboration, please adhere to the following rules when choosing and using libraries:

*   **React & TypeScript:**
    *   **Rule:** All new UI components and application logic must be written using React functional components with Hooks and TypeScript for strict type checking.
    *   **Avoid:** Class components, direct DOM manipulation outside of React's lifecycle, or `any` types without strong justification.

*   **Styling (Tailwind CSS):**
    *   **Rule:** All styling should primarily be done using Tailwind CSS utility classes.
    *   **Avoid:** Custom CSS files (`.css`, `.scss`) for component-specific styles. Global styles are managed in `src/index.css`. Inline styles should be used sparingly and only for dynamic, computed values.

*   **Backend & Data (Supabase):**
    *   **Rule:** All data fetching, authentication, and server-side logic (e.g., API calls to external services) must utilize the Supabase client and Supabase Edge Functions.
    *   **Avoid:** Introducing other backend-as-a-service (BaaS) or custom API integrations without prior approval.

*   **Routing (React Router DOM):**
    *   **Rule:** Use React Router DOM for all client-side navigation. Routes are centrally defined in `src/App.tsx`.
    *   **Avoid:** Manual window location changes or other routing libraries.

*   **UI Components (Shadcn/ui):**
    *   **Rule:** Prioritize using components from the shadcn/ui library for common UI elements (e.g., Button, Card, Input, Dialog). If a specific component is not available or requires significant customization, create a new component in `src/components/` that adheres to Tailwind CSS styling.
    *   **Avoid:** Introducing other UI component libraries. Do not modify shadcn/ui source files directly; extend or wrap them if needed.

*   **Icons (Lucide-React):**
    *   **Rule:** All icons used throughout the application must come from the `lucide-react` library.
    *   **Avoid:** Using SVG assets directly or other icon libraries.

*   **Mapping (Mapbox GL JS):**
    *   **Rule:** For all interactive map functionalities, use Mapbox GL JS. Mapbox Edge Functions are configured for search and directions.
    *   **Avoid:** Integrating other mapping libraries (e.g., Google Maps, Leaflet) for core map features.

*   **Utility Functions:**
    *   **Rule:** Common helper functions (e.g., date formatting, currency formatting, text truncation) should be placed in `src/utils/helpers.ts`. Constants should be in `src/utils/constants.ts`.
    *   **Avoid:** Duplicating utility logic across multiple files.

By adhering to these guidelines, we ensure a consistent, maintainable, and high-quality codebase for TourDerWang.