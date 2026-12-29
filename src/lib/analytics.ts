import { track } from '@vercel/analytics';

/**
 * Vercel Web Analytics counts visits and page views through <Analytics /> in App.tsx;
 * trackEvent below also sends it the form and engagement events.
 *
 * Google Analytics 4 (optional). Enabled only when VITE_GA_MEASUREMENT_ID is set,
 * so local/dev builds send nothing. Page views are sent manually because the
 * site navigates client-side.
 */
type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

const MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
let initialized = false;

function init() {
  if (initialized || !MEASUREMENT_ID || typeof window === 'undefined') return;
  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, { send_page_view: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

export function trackPageView(path: string, language: string) {
  init();
  if (!initialized) return;
  window.gtag?.('event', 'page_view', {
    page_location: window.location.origin + path,
    page_path: path,
    page_title: document.title,
    language,
  });
}

/** Conversion / engagement events (mark `generate_lead` as a key event in GA4). */
export function trackEvent(name: string, params: Record<string, string | number | boolean | null | undefined> = {}) {
  track(name, params);
  init();
  if (!initialized) return;
  window.gtag?.('event', name, params);
}
