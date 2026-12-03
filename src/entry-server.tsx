import { renderToString } from 'react-dom/server';
import App from './App';
import type { ContentDetail } from './lib/content';
import './index.css';

export function render(pathname: string, pageData?: ContentDetail | null) {
  return renderToString(<App pathname={pathname} pageData={pageData} />);
}

export { LANGS, SITE_URL, buildHead, buildRobots, buildSitemap, headToHtml, indexablePaths, localizeHref, routeSeoMap } from './lib/seo';
export {
  PAGE_DATA_ELEMENT_ID,
  articleToDetail,
  editionsScript,
  jsonScript,
  newsToDetail,
  setEditionsSnapshot,
  trimSnapshot,
} from './lib/content';
export { api } from './lib/api';
