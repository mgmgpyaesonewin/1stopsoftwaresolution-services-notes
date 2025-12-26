# AGENTS.md - Development Guidelines

## Build Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint to check code quality
- `npm run typecheck` - Run TypeScript type checking

## Test Commands
- `npm test` - Run all tests
- `npm test -- path/to/test.test.ts` - Run a single test file
- `npm test -- -t "test name"` - Run tests matching a name

## Code Style

### Imports
- Group imports: external libraries → internal modules → type imports
- Use absolute imports for internal modules starting with `@/`

### Formatting
- Use Prettier with default config (2-space indentation)
- Max line length: 100 characters
- Trailing commas in multiline objects/arrays

### Types
- Use TypeScript interfaces for public APIs, types for internal
- Avoid `any` - prefer `unknown` with type guards
- Use strict mode (noImplicitAny, strictNullChecks)

### Naming
- Components: PascalCase (UserProfile.tsx)
- Functions/variables: camelCase (getUserData)
- Constants: UPPER_SNAKE_CASE (API_BASE_URL)
- Types/interfaces: PascalCase (UserData)

### Error Handling
- Always handle async errors with try/catch
- Return Result<T, E> pattern for functions that can fail
- Never suppress errors silently
