# AGENTS.md - Development Guidelines

## Build Commands
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production

## Code Style

### Tech Stack
- React 18 + TypeScript + Vite
- UI: Radix UI + Tailwind CSS
- Routing: React Router DOM

### Components
- Use Radix UI primitives in src/components/ui/
- Page components in src/components/
- Reuse existing UI patterns before creating new ones

### Styling
- Use Tailwind utility classes
- Combine with clsx and tailwind-merge for conditional styles
- Follow existing component patterns

### Naming
- Components: PascalCase (UserProfile.tsx)
- Functions/variables: camelCase (getUserData)
- Use semantic, descriptive names

### Types
- Always use TypeScript with strict mode
- Interfaces for public APIs, types for internal
- Avoid `any` - use proper typing
