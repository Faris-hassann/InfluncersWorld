import { renderToString } from 'react-dom/server';
import App from './App';
import './index.css';

export function render(pathname: string) {
  return renderToString(<App pathname={pathname} />);
}
