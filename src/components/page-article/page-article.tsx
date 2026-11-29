import { EmblaComponent, h } from '@thorbeck/embla';

export class PageArticle extends EmblaComponent {
  static get observedAttributes(): readonly string[] {
    return ['id'];
  }

  protected render() {
    const articleId = this.getAttribute('id') || 'unknown';

    if (!this.shadowRoot) return;

    this.shadowRoot.replaceChildren(
        <div>
          <h1>Article {articleId}</h1>
          <p>This is article number {articleId}. The ID was extracted from the URL route parameter.</p>
          
          <div style={{ margin: '1rem 0', padding: '1rem', background: '#f0f0f0', borderRadius: '4px' }}>
            <strong>Route Parameter Demo:</strong>
            <p>URL pattern: <code>/article/:id</code></p>
            <p>Current ID: <code>{articleId}</code></p>
          </div>
          
          <nav style={{ margin: '2rem 0' }}>
            <embla-link href="/">Home</embla-link>
            {' | '}
            <embla-link href="/articles">All Articles</embla-link>
            {' | '}
            <embla-link href="/about">About</embla-link>
          </nav>
        </div>
    );
  }
}
