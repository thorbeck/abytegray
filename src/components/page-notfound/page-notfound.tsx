import { EmblaComponent, h } from '@thorbeck/embla';

export class NotFoundPage extends EmblaComponent {
  protected render() {
    if (!this.shadowRoot) return;

    this.shadowRoot.replaceChildren(
        <div>
          <h1>404 - Page Not Found</h1>
          <p>The page you're looking for doesn't exist.</p>
          
          <nav style={{ margin: '2rem 0' }}>
            <embla-link href="/">Go Home</embla-link>
          </nav>
        </div>
    );
  }
}
