import { EmblaComponent, h } from '@thorbeck/embla';

export class PageHome extends EmblaComponent {
  protected render() {
    if (!this.shadowRoot) return;

    this.shadowRoot.replaceChildren(
        <div>
          <h1>Home Page</h1>
          <p>Welcome to Abytegray - A modern web component blog</p>
          
          <nav style={{ margin: '2rem 0' }}>
            <embla-link href="/about">About</embla-link>
            {' | '}
            <embla-link href="/articles">Articles</embla-link>
            {' | '}
            <embla-link href="/article/123">Sample Article</embla-link>
          </nav>
        </div>
    );
  }
}
