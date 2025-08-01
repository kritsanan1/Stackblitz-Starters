
# File Structure Documentation

## Project Overview
**Total Files:** 47  
**Complexity Distribution:** 🟢 Low: 35 files | 🟡 Medium: 8 files | 🔴 High: 4 files

## File Tree with Import Complexity

```
tourderwang/
├── 🟢 README.md - Project overview and basic information
├── 🟢 package.json - Node.js dependencies and scripts configuration
├── 🟢 package-lock.json - Locked dependency versions for reproducible builds
├── 🟢 vite.config.ts - Vite bundler configuration for development and build
├── 🟢 tsconfig.json - TypeScript compiler configuration
├── 🟢 tsconfig.app.json - Application-specific TypeScript settings
├── 🟢 tsconfig.node.json - Node.js environment TypeScript configuration
├── 🟢 tailwind.config.js - Tailwind CSS framework configuration
├── 🟢 postcss.config.js - PostCSS processor configuration for CSS transforms
├── 🟢 eslint.config.js - ESLint linting rules and configuration
├── 🟢 .prettierrc - Prettier code formatting rules
├── 🟢 .gitignore - Git version control ignore patterns
├── 🟢 .replit - Replit platform configuration file
├── 🟢 .env.example - Environment variables template file
├── 🟢 index.html - Main HTML entry point for the application
├── 🟢 database-schema.sql - Database structure and table definitions
├── 🟢 Tools.json - Development tools and utilities configuration
├── .bolt/
│   ├── 🟢 TASKS.md - Project task list and development roadmap
│   └── 🟢 prompt - Development prompt templates and guidelines
├── attached_assets/
│   ├── 🟢 Pasted-You-are-a-technical-documentation-specialist-tasked-with-creating-comprehensive-web-application-docu-1754042322036_1754042322036.txt - Documentation requirements specification
│   └── 🟢 lovable-prompts-export-2025-08-01_1754041457743.json - Exported prompt templates and configurations
├── src/
│   ├── 🔴 main.tsx - Application entry point with routing and providers setup
│   ├── 🔴 App.tsx - Main application component with routing configuration
│   ├── 🟢 index.css - Global CSS styles and Tailwind directives
│   ├── 🟢 vite-env.d.ts - Vite environment type definitions
│   ├── types/
│   │   └── 🟢 index.ts - TypeScript type definitions and interfaces
│   ├── utils/
│   │   ├── 🟢 constants.ts - Application constants and configuration values
│   │   └── 🟢 helpers.ts - Utility functions and helper methods
│   ├── lib/
│   │   └── 🟡 supabase.ts - Supabase client configuration and authentication
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── 🟡 Navbar.tsx - Navigation component with routing links
│   │   │   └── 🟡 Footer.tsx - Footer component with links and branding
│   │   ├── UI/
│   │   │   ├── 🟢 Loading.tsx - Loading spinner component
│   │   │   ├── 🟢 ErrorMessage.tsx - Error display component
│   │   │   └── 🟢 Card.tsx - Reusable card component with styling
│   │   └── Audio/
│   │       └── 🟢 AudioPlayer.tsx - Audio playback component
│   └── pages/
│       ├── 🟡 Home.tsx - Landing page component with main content
│       ├── 🟡 Businesses.tsx - Business directory page component
│       ├── 🟡 Community.tsx - Community features page component
│       ├── 🟡 Culture.tsx - Cultural content page component
│       ├── 🟢 Jobs.tsx - Job listings page component
│       ├── 🟢 Learning.tsx - Educational resources page component
│       ├── 🟢 Map.tsx - Interactive map page component
│       └── 🟢 Pricing.tsx - Pricing information page component
```

## Complexity Legend
- 🟢 **Low Complexity (0-3 imports):** Basic components, utilities, and configuration files
- 🟡 **Medium Complexity (4-7 imports):** Feature components with moderate dependencies
- 🔴 **High Complexity (8+ imports):** Core application files with extensive dependencies

## Key Architecture Notes
- **Frontend Framework:** React with TypeScript
- **Styling:** Tailwind CSS with custom components
- **Backend:** Supabase integration for database and authentication
- **Build Tool:** Vite for fast development and optimized builds
- **Routing:** React Router for client-side navigation
- **Code Quality:** ESLint + Prettier for consistent code formatting
