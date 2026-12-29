/**
 * The parts of the hubs that are fixed website structure. Every text, image and
 * list of a hub is edited in the dashboard and loaded by lib/hub-data.ts;
 * hub-data.json is only the copy used when the API cannot be reached.
 */
export type Text = { en: string; ar: string };

export const hubIds = ['educational-hub', 'knowledge-hub', 'consultation-hub', 'stardom-hub', 'community-hub'] as const;
export type HubId = (typeof hubIds)[number];

/** The cards of each hub. Every card has its own page at /{hub}/{kind}/{slug}/. */
export const cardHubs = {
  courses: 'educational-hub',
  research: 'educational-hub',
  consultations: 'consultation-hub',
  reports: 'knowledge-hub',
  stories: 'stardom-hub',
  events: 'community-hub',
} as const satisfies Record<string, HubId>;
export type CardKind = keyof typeof cardHubs;

/** Stored with each application so the team can tell which hub it came from (dashboard column "Applied through"). */
export const hubFormSource: Record<HubId, string> = {
  'educational-hub': 'Educational Hub',
  'knowledge-hub': 'Knowledge Hub',
  'consultation-hub': 'Consultation Hub',
  'stardom-hub': 'Stardom Hub',
  'community-hub': 'Community Hub',
};

export const consultationFormats: readonly Text[] = [
  { en: 'Video call', ar: 'مكالمة فيديو' },
  { en: 'Phone call', ar: 'مكالمة هاتفية' },
  { en: 'Written advice by email', ar: 'رد مكتوب عبر البريد الإلكتروني' },
];

export const consultationLanguages: readonly Text[] = [
  { en: 'Arabic', ar: 'العربية' },
  { en: 'English', ar: 'الإنجليزية' },
];
