# Same Day Appliance Repair Gainesville

## Overview

This is a marketing website for Same Day Appliance Repair, a local appliance repair service in Gainesville, FL with 30+ years of experience. The application provides information about repair services for major appliances (refrigerators, washers, dryers, ovens, dishwashers, wine coolers), showcases service areas, displays customer testimonials, and allows customers to submit service requests. The design follows a premium, professional aesthetic inspired by sjcrr.com, emphasizing trust, emergency availability, and expertise with high-end brands like Sub-Zero, Wolf, and KitchenAid.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript using Vite as the build tool and development server.

**Routing**: Client-side routing implemented with Wouter, a lightweight routing library. Routes include Home (`/`), Services (`/services`), Tips (`/tips`), Testimonials (`/testimonials`), and Contact (`/contact`).

**UI Component Library**: Shadcn UI (New York style) - a collection of re-usable components built on Radix UI primitives. Components are local to the project and fully customizable, stored in `client/src/components/ui/`. The design system uses CSS variables for theming and Tailwind CSS for styling.

**State Management**: TanStack Query (React Query) v5 for server state management. Configured with infinite stale time and disabled refetching by default. Local component state managed with React hooks.

**Form Handling**: React Hook Form with Zod validation via `@hookform/resolvers`. Forms are validated against shared schemas defined with Drizzle-Zod.

**Styling Approach**: Tailwind CSS with custom configuration. Uses HSL color system with CSS variables for light/dark mode support. Custom utility classes like `hover-elevate` and `active-elevate-2` provide consistent interaction feedback across the site. Typography primarily uses Inter font from Google Fonts.

**Design System**: Follows design guidelines in `design_guidelines.md` with a professional color palette (Deep Navy, Rich Blue, Clean White) and semantic colors for emergency services and guarantees. Component library includes specialized cards (ServiceCard, BrandCard, StatsCard) for consistent presentation of business information.

### Backend Architecture

**Runtime**: Node.js with Express.js framework.

**API Pattern**: RESTful API with JSON request/response format. All API routes are prefixed with `/api`.

**Middleware Stack**:
- JSON body parsing
- URL-encoded form parsing  
- Request logging with timing information
- Error handling middleware

**Service Layer**: Database operations abstracted through a storage interface (`IStorage`) implemented by `DatabaseStorage` class. This pattern allows for easier testing and potential future storage backend changes.

**Development Mode**: Vite dev server integrated as Express middleware for hot module replacement during development. Production mode serves static built files.

### Data Storage

**Database**: PostgreSQL hosted on Neon (serverless Postgres). Connection uses WebSocket-based protocol via `@neondatabase/serverless` with the `ws` package.

**ORM**: Drizzle ORM with the Neon serverless adapter. Schema definitions use Drizzle's type-safe table builders and are co-located with Zod validation schemas in `shared/schema.ts`.

**Schema Design**:
- `users` table: Basic user authentication (currently minimal implementation with username/password)
- `service_requests` table: Customer service request submissions with fields for contact info, appliance details, issue description, preferred service date, and emergency flag

**Migrations**: Managed through Drizzle Kit, configured to output migrations to `./migrations` directory.

**Shared Types**: TypeScript types derived from database schema are shared between frontend and backend via the `@shared` path alias, ensuring type safety across the full stack.

### External Dependencies

**Database Service**: Neon serverless PostgreSQL - provides scalable, serverless Postgres with WebSocket connections.

**UI Component Primitives**: Radix UI - unstyled, accessible component primitives for building the Shadcn UI components. Includes accordion, dialog, dropdown, select, toast, and many other interactive elements.

**Google Fonts**: Inter font family loaded via Google Fonts CDN for consistent typography.

**Icon Library**: Lucide React - provides a comprehensive set of SVG icons used throughout the UI.

**Asset Management**: Generated images stored in `attached_assets/generated_images/` for hero sections, emergency service badges, and brand-specific imagery.

**Build Tools**: 
- Vite for frontend bundling and development
- esbuild for backend TypeScript compilation
- PostCSS with Tailwind CSS and Autoprefixer
- TSX for TypeScript execution in development

**Replit-Specific Integrations**: Development-only plugins for runtime error overlay, cartographer (code mapping), and dev banner when running in Replit environment.