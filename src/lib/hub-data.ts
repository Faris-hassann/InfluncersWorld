/**
 * Hub pages and their cards (courses, research, consultations…), edited in the dashboard.
 *
 * vite.config.ts replaces hub-data.json with the current API records at build
 * time, so the prerendered pages and the bundle hold the same copy. The browser
 * then asks the API once more, so an edit shows before the next build.
 */
import { useSyncExternalStore } from 'react';
import bundled from '../content/hub-data.json';
import { cardHubs, hubIds, type CardKind, type HubId, type Text } from '../content/hubs';
import type { ArticleTopicId } from './topics';

type Titled = { title: Text; text: Text };

export type HubContent = {
  tagline: Text;
  description: Text;
  image: string;
  alt: Text;
  /** Both languages may be empty: the page then uses the hub name / tagline. */
  headline: Text;
  intro: Text;
  form: { button: Text; title: Text; intro: Text };
  seo: { title: Text; description: Text };
  /** Section headings and notes, keyed by the name used in the hub components. */
  texts: Record<string, Text>;
  services: (Titled & { number: string })[];
  links: (Titled & { icon: string; href: string })[];
  steps: Text[];
  criteria: Titled[];
  benefits: Titled[];
};

export type Hub = HubContent & {
  id: HubId;
  href: string;
  title: Text;
  roman: string;
  arabicOrder: string;
  fallbackImage: string;
};

export type ProgramImage = { src: string; width: number | null; height: number | null; alt: Text; /** Part kept visible when a card crops the photo. */ focus: string };

export type Program = {
  kind: CardKind;
  slug: string;
  title: Text;
  /** Label and date may be empty. */
  badge: Text;
  seoTitle: Text;
  summary: Text;
  date: Text;
  facts: { label: Text; value: Text }[];
  overview: Text[];
  outlineTitle: Text;
  outline: Titled[];
  pointsTitle: Text;
  points: Text[];
  /** Publisher's page of a study. */
  paper: { href: string; doi: string; journal: string; published: string; volume: string; issue: string; pages: string; issn: string } | null;
  images: ProgramImage[];
  /** `href` is an external page, `newsId` a news record on this site. */
  coverage: { title: Text; source: Text; href: string; newsId: number | null }[];
  /** Page the card opens when the website already has one; the card then has no page of its own. */
  link?: string;
  /** Category and date of a report in the Knowledge Hub archive. */
  topic?: ArticleTopicId;
  publishedOn?: string;
};

type HubRecord = { slug: string; titleEn: string; titleAr: string; content: HubContent };
type ProgramRecord = { kind: Program['kind']; slug: string; titleEn: string; titleAr: string; content: Omit<Program, 'kind' | 'slug' | 'title'> };

const romans = ['I', 'II', 'III', 'IV', 'V'];
const arabicOrders = ['أولاً', 'ثانياً', 'ثالثاً', 'رابعاً', 'خامساً'];
/** Shown when an image address set in the dashboard stops working. */
const fallbackImages = ['/assets/hubs/2.jpeg', '/assets/hubs/1.jpeg', '/assets/hubs/4.jpeg', '/assets/about/aboutusMobile1.jpeg', '/assets/hubs/5.jpeg'];
const bundledHubs = bundled.hubs as unknown as HubRecord[];

const toHubs = (records: HubRecord[]): Hub[] =>
  hubIds.map((id, index) => {
    const original = bundledHubs.find((item) => item.slug === id)!;
    const record = records.find((item) => item.slug === id) ?? original;
    return {
      ...record.content,
      texts: { ...original.content.texts, ...record.content.texts },
      id,
      href: `/${id}/`,
      title: { en: record.titleEn, ar: record.titleAr },
      roman: romans[index],
      arabicOrder: arabicOrders[index],
      fallbackImage: fallbackImages[index],
    };
  });

const toPrograms = (records: ProgramRecord[]): Program[] =>
  records.map(({ kind, slug, titleEn, titleAr, content }) => ({ ...content, kind, slug, title: { en: titleEn, ar: titleAr } }));

export type HubData = { hubs: Hub[]; programs: Program[]; /** The browser has asked the API for newer copy. */ checked: boolean };

let state: HubData = {
  hubs: toHubs(bundledHubs),
  programs: toPrograms(bundled.programs as unknown as ProgramRecord[]),
  checked: false,
};
const listeners = new Set<() => void>();

export const getHubData = () => state;
export function onHubData(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}
export const useHubData = () => useSyncExternalStore(onHubData, getHubData, getHubData);

export async function refreshHubData(apiBaseUrl: string) {
  const load = async <T,>(slug: string): Promise<T[]> => {
    const res = await fetch(`${apiBaseUrl}/api/${slug}?pageSize=100&sortBy=position&order=asc`, { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`status ${res.status}`);
    return (await res.json()).data;
  };
  try {
    const [hubs, programs] = await Promise.all([load<HubRecord>('hubs'), load<ProgramRecord>('hub-programs')]);
    state = { hubs: toHubs(hubs), programs: toPrograms(programs), checked: true };
  } catch (error) {
    console.warn('[API] Keeping the built-in hub copy:', error);
    state = { ...state, checked: true };
  }
  listeners.forEach((listener) => listener());
}

export const programPath = (item: Program) => item.link || `/${cardHubs[item.kind]}/${item.kind}/${item.slug}/`;
export function isProgramPath(normalizedPath: string) {
  const [, hub, kind, slug, rest] = normalizedPath.split('/');
  return rest === undefined && cardHubs[kind as CardKind] === hub && /^[a-z0-9-]+$/.test(slug ?? '');
}
export const findProgram = (normalizedPath: string) => state.programs.find((item) => !item.link && programPath(item) === `${normalizedPath}/`);
/** "Seminar · July 2026"; either part may be empty. */
export const programMeta = (item: Program, language: 'en' | 'ar') => [item.badge[language], item.date[language]].filter(Boolean).join(' · ');

const folder = '/assets/educational-hub';
/** Small copy for photo grids; only the Educational Hub folders have one. */
export const smallImage = (src: string) => (src.startsWith(folder) ? src.replace(/\.webp$/, '-640.webp') : src);
