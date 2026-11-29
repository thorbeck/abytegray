import { EmblaComponent, h } from '@thorbeck/embla';
import styleComponent from '../components.module.css?inline';
import styles from './app-card.module.css?inline';

// Create stylesheet once, shared across all instances
const styleComponentSheet = new CSSStyleSheet();
styleComponentSheet.replaceSync(styleComponent);

const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

export class AppCard extends EmblaComponent {
  constructor() {
    super([styleComponentSheet, sheet]);
  }

  static get observedAttributes(): readonly string[] {
    return ['title', 'content'];
  }

  protected render() {
    if (!this.shadowRoot) return;

    const title = this.getAttribute('title') || 'Card Title';
    const content = this.getAttribute('content') || 'Card content goes here.';

    this.shadowRoot.replaceChildren(
      <div className="app-card">
        <h2 className="title">{title}</h2>
        <p className="content">{content}</p>
        <slot></slot>
      </div>
    );
  }
}
