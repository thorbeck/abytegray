# Abytegray - GitHub Copilot Instructions

## Project Overview
Personal blog/web app built with vanilla web components. No frameworks, no build complexity—just modern web standards.

**Uses @thorbeck/embla** for JSX, component lifecycle, registration, reset
styles, and routing.

## Core Technology Stack
- **Build Tool:** Vite 7.x (dev server with HMR)
- **Language:** TypeScript + TSX (strict mode, ES2020 target)
- **Components:** Native Web Components with Shadow DOM + TSX syntax
- **JSX Library:** `@thorbeck/embla` custom JSX factory
- **Styling:** CSS Modules (`.module.css`) with CSS custom properties
- **Deployment Target:** Static site (GitHub Pages)
- **Browser Support:** Modern browsers only (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
  - No polyfills or fallbacks for older browsers
  - Use modern Web APIs freely (Constructable Stylesheets, ES2020+ features, etc.)
  - No transpilation beyond TypeScript to JavaScript

## Architecture Decisions

### ✅ Always Use
- Native `HTMLElement` class extensions
- `EmblaComponent` for components that render in a shadow root
- `embla.register(ComponentName)` for one-time application registration
- Open Shadow DOM through `EmblaComponent`
- TSX syntax for HTML rendering (from Embla library)
- `import { EmblaComponent, h, Fragment } from '@thorbeck/embla'` where needed
- CSS custom properties for theming/variables
- Vanilla CSS with CSS Modules for scoping

### ❌ Never Use
- Frameworks (React, Vue, Angular, Svelte, Lit, Stencil, etc.)
- React or other framework-specific JSX factories
- CSS preprocessors (Sass, Less, Stylus)
- Virtual DOM libraries
- Runtime template libraries (other than Embla)
- Polyfills or fallbacks for legacy browsers
- Unnecessary transpilation or compilation

## File Structure
```
src/
  components/
    component-name.tsx         # Component logic with TSX
    component-name.module.css  # Scoped styles
  index.ts                     # Entry point, registers all components
index.html                     # HTML entry for Vite
```

## Component Pattern
```tsx
import { EmblaComponent, h, embla } from '@thorbeck/embla';
import styles from './component-name.module.css?inline';

// Create stylesheet once, shared across all instances
const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

export class ComponentName extends EmblaComponent {
  constructor() {
    super([sheet]);
  }
  
  protected render(): void {
    if (!this.shadowRoot) return;
    
    const value = this.getAttribute('attribute-name') || 'default';
    
    this.shadowRoot.replaceChildren(
      <div className="component-name">
        <p>{value}</p>
        <slot></slot>
      </div>
    );
  }
  
  static get observedAttributes(): readonly string[] {
    return ['attribute-name'];
  }
}

embla.register(ComponentName);
```

## Styling Guidelines
- Import CSS modules with `?inline` suffix and use Constructable Stylesheets
- Create shared `CSSStyleSheet` instances at module level for performance
- Use `adoptedStyleSheets` to attach styles to Shadow DOM
- Use CSS custom properties for all theming values
- Define custom properties in `:root` or `:host` with fallback values
- Use semantic class names
- Leverage cascade and inheritance where appropriate

## Development Commands
- `npm run dev` - Start development server (http://localhost:5173)
- `npm run build` - Type check + production build
- `npm run preview` - Preview production build

## Important Context
- This is a **personal project** embracing web standards
- Priority is learning and control over convenience
- Avoid suggesting framework solutions
- Keep implementation simple and readable
- Shadow DOM provides encapsulation; no need for complex scoping strategies
