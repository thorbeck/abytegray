import '@thorbeck/embla/reset.css';

import {
  embla,
  EmblaLink,
  EmblaRoute,
  EmblaRouter,
} from '@thorbeck/embla';
import { AppCard } from './components/app-card/app-card';
import { PageHome } from './components/page-home/page-home';
import { PageAbout } from './components/page-about/page-about';
import { PageArticles } from './components/page-articles/page-articles';
import { PageArticle } from './components/page-article/page-article';
import { PageNotfound } from './components/page-notfound/page-notfound';

// embla.register derives the custom-element tag from the class name
// (for example, PageHome -> <page-home>), so route component names depend on this.
[EmblaRouter, EmblaRoute, EmblaLink, AppCard, PageHome, PageAbout, PageArticles, PageArticle, PageNotfound]
  .forEach((component) => embla.register(component));
