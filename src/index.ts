// Import reset CSS from embla (optional)
import '@thorbeck/embla/reset.css';

// Import router components from embla
import '@thorbeck/embla';

// Import and register all components
import './components/app-card/app-card.tsx';

// Import page components
import './components/page-home/page-home.tsx';
import './components/page-about/page-about.tsx';
import './components/page-articles/page-articles.tsx';
import './components/page-article/page-article.tsx';
import './components/page-notfound/page-notfound.tsx';

// Initialize the application
console.log('Application initialized with router');
