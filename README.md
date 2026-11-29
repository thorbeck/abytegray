# Abytegray

Personal blog/web app built with native web components and the `@thorbeck/embla` package.

## Tech Stack

- Vite 7 for development and production builds
- TypeScript and TSX with Embla's `h` JSX factory
- Native `HTMLElement` components with open Shadow DOM
- Embla for component lifecycle, registration, JSX types, and routing
- CSS Modules imported as constructable stylesheets
- GitHub Pages for static deployment

## Development

```bash
npm install
npm run dev      # Start dev server at http://localhost:5173
npm run build    # Type check and production build
npm run preview  # Preview production build
```

## Architecture

- Application components extend `EmblaComponent`.
- Component classes are registered once with `embla.register(...)` in `src/index.ts`.
- Shadow trees are rendered from current attributes with `replaceChildren(...)`.
- CSS Modules use the `?inline` import suffix and shared `CSSStyleSheet` instances.
- The router uses Embla's `embla-router`, `embla-route`, and `embla-link` elements.
- Project-specific component conventions follow `node_modules/@thorbeck/embla/COMPONENT_AUTHORING.md`.