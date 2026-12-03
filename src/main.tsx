import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { PAGE_DATA_ELEMENT_ID, readJsonScript, type ContentDetail } from './lib/content';
import './index.css';

const root = document.getElementById('root')!;
const pageData = readJsonScript<ContentDetail>(PAGE_DATA_ELEMENT_ID);
const app = (
  <StrictMode>
    <App pathname={window.location.pathname} pageData={pageData} />
  </StrictMode>
);

// Hydrate only when the static HTML was rendered for this URL. The host serves
// 404.html for URLs that were not prerendered (e.g. an article published after
// the last build); render those from scratch so the client can still show them.
const prerenderedFor = root.dataset.path;
const normalize = (path: string) => path.replace(/\/+$/, '') || '/';
if (root.hasChildNodes() && (!prerenderedFor || normalize(prerenderedFor) === normalize(window.location.pathname))) {
  hydrateRoot(root, app);
} else {
  root.textContent = '';
  createRoot(root).render(app);
}
