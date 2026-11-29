import '@thorbeck/embla/reset.css';

import {
  embla,
  EmblaLink,
  EmblaRoute,
  EmblaRouter,
} from '@thorbeck/embla';
import { AppCard } from './components/app-card/app-card';
import { HomePage } from './components/page-home/page-home';
import { AboutPage } from './components/page-about/page-about';
import { ArticlesPage } from './components/page-articles/page-articles';
import { ArticlePage } from './components/page-article/page-article';
import { NotFoundPage } from './components/page-notfound/page-notfound';

[EmblaRouter, EmblaRoute, EmblaLink, AppCard, HomePage, AboutPage, ArticlesPage, ArticlePage, NotFoundPage]
  .forEach((component) => embla.register(component));
