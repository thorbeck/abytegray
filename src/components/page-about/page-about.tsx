import { EmblaComponent, h } from '@thorbeck/embla';

export class AboutPage extends EmblaComponent {
  protected render() {
    if (!this.shadowRoot) return;

    this.shadowRoot.replaceChildren(
        <div>
          <h1>About</h1>
          <p>This is a demonstration of the Embla router with web components.</p>
          
          <nav style={{ margin: '2rem 0' }}>
            <embla-link href="/">Home</embla-link>
            {' | '}
            <embla-link href="/articles">Articles</embla-link>
          </nav>
        </div>
    );
  }
}
