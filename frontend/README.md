# Preto.ai Frontend

This is the React frontend for Preto.ai, a safety companion app designed specifically for solo female adventure travelers.

## Overview

The frontend provides an intuitive and responsive user interface for accessing location-based safety insights, recommendations, and real-time alerts. It's built with React, TypeScript, and leverages modern UI libraries for a polished user experience.

## Features

- **Location Search & Exploration**: Search and browse destinations with safety information
- **Safety Visualization**: Interactive displays of safety data and sentiment analysis
- **Recommendation Discovery**: Browse curated female-friendly accommodations and activities
- **Real-Time Alerts**: Receive and manage location-based safety notifications
- **User Profiles**: Manage personal preferences and safety settings

## Technology Stack

- **Framework**: React 18 with TypeScript
- **Routing**: Wouter
- **Styling**: TailwindCSS with Shadcn UI components
- **State Management**: React Context and Hooks
- **API Communication**: Axios, React Query
- **Build Tool**: Vite

## Project Structure

```
frontend/
├── public/            # Static assets
├── src/
│   ├── components/    # Reusable UI components
│   ├── context/       # React context providers
│   ├── hooks/         # Custom React hooks
│   ├── lib/           # Utility functions and API clients
│   ├── pages/         # Page components
│   ├── types/         # TypeScript type definitions
│   ├── App.tsx        # Main application component
│   └── main.tsx       # Application entry point
├── index.html         # HTML template
├── vite.config.ts     # Vite configuration
├── tailwind.config.ts # Tailwind configuration
└── tsconfig.json      # TypeScript configuration
```

## Setup Instructions

### Prerequisites

- Node.js (v18+)
- Yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd safetravel/frontend
   ```

2. Install dependencies:
   ```bash
   yarn install
   ```

3. Set up environment variables:
   Create or update the `.env` file with:
   ```
   VITE_API_URL=http://localhost:8000/api
   VITE_WS_URL=ws://localhost:8000/ws
   ```

4. Start the development server:
   ```bash
   yarn dev
   ```

5. Open your browser to:
   ```
   http://localhost:5173
   ```

## Development Guidelines

### Component Structure

- Use functional components with hooks
- Keep components focused on a single responsibility
- Separate UI components from data fetching logic

### Styling

- Use Tailwind utility classes for styling
- For complex components, use composition with Shadcn UI components
- Follow the existing color scheme and design language

### State Management

- Use React Query for server state
- Use React Context for global application state
- Use component state for UI-specific state

### API Calls

- Use the API clients in `src/lib/api` for all backend communication
- Handle loading and error states appropriately
- Use React Query for caching and state management

### TypeScript

- Define interfaces and types in dedicated files under `src/types`
- Use proper typing for all components and functions
- Avoid using `any` type unless absolutely necessary

### Testing

- Write unit tests for critical components and utilities
- Test UI components in isolation
- Ensure responsive design works on different screen sizes

## Available Scripts

- `yarn dev` - Start the development server
- `yarn build` - Build the production-ready application
- `yarn preview` - Preview the built application
- `yarn check` - Run TypeScript type checking

## Contributing

1. Create a feature branch from `main`
2. Make your changes
3. Run type checking with `yarn check`
4. Test your changes thoroughly
5. Submit a pull request

## Resources

- [React Documentation](https://reactjs.org/docs/getting-started.html)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/guide/)
# safetravel