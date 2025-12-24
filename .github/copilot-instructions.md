# Copilot Instructions for WordOmitter

## Project Overview
WordOmitter is a React application built with Vite that processes text input to omit common words (a, the, and, or, but) or display all words based on user toggle.

## Architecture
- **Main App**: `src/App.jsx` renders Header, WordOmitter, and Footer components
- **Header**: `src/components/Header.jsx` includes title and navigation
- **Navigation**: `src/components/Navigation.jsx` placeholder links
- **Footer**: `src/components/Footer.jsx` copyright info
- **Core Component**: `src/components/WordOmitter.jsx` handles text input, processing logic, and UI state
- **Entry Point**: `src/main.jsx` uses React 18's `createRoot` for mounting

## Key Components
- `WordOmitter`: Functional component with props `omitWords` (array, defaults to predefined list). Manages `inputText` and `omitMode` state. Processes text by splitting on spaces, filtering out omitted words, and rejoining.

## Development Workflow
- **Start dev server**: `npm run dev` (Vite with HMR)
- **Build**: `npm run build` (outputs to `dist/`)
- **Lint**: `npm run lint` (ESLint with React hooks and refresh rules)
- **Preview build**: `npm run preview`

## Coding Patterns
- **Components**: PascalCase names, named exports (e.g., `export { WordOmitter }`)
- **State**: camelCase variables (e.g., `inputText`, `omitMode`)
- **Props**: Default props for customization (e.g., `omitWords = OMITTED_WORDS`)
- **Event Handlers**: Inline arrow functions (e.g., `onClick={toggleOmitWords}`)
- **Testing**: Use `data-testid` attributes (e.g., `data-testid="input-area"`)
- **ESLint**: Ignores unused vars starting with uppercase or underscore (for constants)

## Dependencies & Integrations
- **UI Library**: Custom components with Tailwind CSS for styling
- **HTTP**: axios available but not yet integrated
- **Routing**: react-router-dom imported but not used
- **Styling**: Tailwind CSS v3 with PostCSS; directives in `src/index.css`

## Notes
- TypeScript types included in devDependencies but project uses JSX (not TSX)
- Comments may include `[cite: number]` references (possibly from documentation tool)
- Focus on functional components with hooks; avoid class components