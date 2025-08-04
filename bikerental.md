# Mountain Rides - Bike Rental Website

## Overview

Mountain Rides is a modern single-page bike rental website for a service located in Gangtok, Sikkim. The application allows customers to browse available motorcycles, make booking requests via WhatsApp integration, and provides an admin interface for managing the bike inventory. Built with a React frontend and Node.js/Express backend, the system uses PostgreSQL for data persistence and focuses on providing a seamless rental experience for exploring the Himalayan region.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom mountain-themed color palette and shadcn/ui component library
- **State Management**: TanStack React Query for server state management and caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **UI Components**: Radix UI primitives wrapped in custom components for accessibility and consistency

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Session Management**: Express sessions with PostgreSQL session store for admin authentication
- **API Design**: RESTful endpoints for CRUD operations on bike inventory
- **Security**: bcrypt for password hashing and session-based authentication for admin routes

### Database Design
- **Primary Database**: PostgreSQL with Neon serverless configuration
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Tables**:
  - `bikes`: Stores bike inventory (id, model, image_url, specs, price_per_day, available)
  - `admin_auth`: Simple admin authentication (id, username, password)

### Authentication & Authorization
- **Admin Authentication**: Session-based authentication with bcrypt password hashing
- **Session Storage**: PostgreSQL-backed sessions using connect-pg-simple
- **Route Protection**: Middleware-based protection for admin-only endpoints
- **Security**: Environment-based session secrets and secure cookie configuration

### WhatsApp Integration
- **Booking Flow**: Form submission generates WhatsApp deep links with pre-filled booking details
- **Message Template**: Structured booking information including customer details, bike selection, and rental dates
- **Business Integration**: Configurable business phone number via environment variables

### Development & Build Process
- **Build Tool**: Vite for fast development and optimized production builds
- **TypeScript**: Full TypeScript support across frontend, backend, and shared schemas
- **Code Organization**: Monorepo structure with shared schema definitions
- **Development Server**: Vite dev server with Express backend integration
- **Asset Management**: Static asset serving with CDN-ready configuration

### Responsive Design
- **Mobile-First**: Tailwind CSS responsive design with mobile optimization
- **Component Architecture**: Reusable UI components with consistent spacing and typography
- **Theme System**: Custom CSS variables for mountain-themed color scheme with dark/light mode support
- **Navigation**: Responsive navigation with mobile sheet overlay