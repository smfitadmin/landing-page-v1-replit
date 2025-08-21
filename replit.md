# Overview

This is a Supply Chain Finance platform called "Selfmade Finance" built as a full-stack web application. The platform enables SMEs to convert their credit terms into immediate cash by selling invoices to investors through a digital marketplace. The application features a Thai-language landing page with contact form functionality and is designed to facilitate three-way transactions between suppliers, buyers, and investors.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Development Server**: Custom Vite integration for hot module replacement
- **API Design**: RESTful endpoints with structured error handling
- **Request Processing**: JSON body parsing with custom logging middleware
- **Storage Interface**: Abstract storage interface with in-memory implementation (IStorage pattern)

## Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect configuration
- **Database**: Configured for PostgreSQL via Neon serverless connection
- **Schema Management**: Shared schema definitions using Drizzle and Zod
- **Current Implementation**: In-memory storage for development with interface ready for PostgreSQL migration

## Component Architecture
- **UI Structure**: Modular section-based components (Hero, Benefits, Trust, etc.)
- **Design System**: Consistent color scheme with brand colors (blue, green, teal)
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Typography**: Custom font stack with Sarabun for Thai text and Inter for English

## Authentication & Session Management
- **Session Storage**: Connect-pg-simple for PostgreSQL session store
- **Security**: PDPA compliance mentioned in trust section
- **User Management**: Basic user schema with username/password authentication

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting (@neondatabase/serverless)
- **Connection**: Environment variable-based DATABASE_URL configuration

## UI Framework Dependencies
- **Radix UI**: Complete set of accessible UI primitives (@radix-ui/react-*)
- **Styling**: Tailwind CSS with PostCSS for processing
- **Icons**: Lucide React for consistent iconography
- **Date Handling**: date-fns for date manipulation utilities

## Development Tools
- **Build System**: Vite with React plugin and TypeScript support
- **Code Quality**: ESBuild for production bundling
- **Development**: Replit-specific plugins for development environment integration
- **Hot Reload**: Custom Vite middleware integration with Express server

## Form & Validation
- **Form Management**: React Hook Form for performant form handling
- **Schema Validation**: Zod for runtime type validation and schema definition
- **Form Validation**: @hookform/resolvers for Zod integration

## Additional Libraries
- **Carousel**: Embla Carousel React for image/content carousels
- **Utility**: clsx and tailwind-merge for conditional styling
- **Command Interface**: cmdk for command palette functionality (though not currently implemented in UI)