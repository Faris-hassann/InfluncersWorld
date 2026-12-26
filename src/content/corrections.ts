/**
 * Editorial corrections applied to every record that arrives from the CMS, so
 * the brand name, book titles and dates read the same on every page even while
 * a record still holds the old wording. Once a record is corrected in the CMS,
 * its entry here simply stops matching.
 */
import staticBooks from './books.json';
import { documents } from './documents';
import { silverMediaNewsAr } from './news-ar';

const textFixes: readonly (readonly [RegExp, string])[] = [
  // Brand name
  [/\bThe Influencers['’]? Planet\b/g, 'Influencer Planet'],
  [/\bInfluencers['’]?\s+Planet\b/g, 'Influencer Planet'],
  [/\bthe influencers['’] planet\b/g, 'Influencer Planet'],
  // Book and series titles
  [/\bTales (?:from|of) the Planet of Influencers\b/g, 'Tales of Influencer Planet'],
  [/“Planet of Influencers”/g, '“Influencer Planet”'],
  [/\bPlanet of Influencers(?= book series)/g, 'Influencer Planet'],
  [/(?<=book series (?:<\w+>)*)Planet of Influencers/g, 'Influencer Planet'],
  [/\bInfluential Power Creator on Influencer Planet\b/g, 'The Architects of Media Influence on Influencer Planet'],
  [/\bCybercrime Theatre\b/g, 'Cyber Crime Theatre'],
  [/صُنّاع النفوذ الإعلام[يى](?: \.\.)? على كوكب المؤثرين/g, 'صناع النفوذ الإعلامي على كوكب المؤثرين'],
  // MTI is the Modern University for Technology and Information
  [/\bMisr University for Science and Technology(?=\s*\(MTI\))/g, 'Modern University for Technology and Information'],
  // Wording of the eighth-book announcement
  [/\bis to signs her Eighth Book\b/g, 'Signs Her Eighth Book'],
  [/\bGermien Amer- writer and communication expert has signed an issuing\s+agreement\b/g, 'Germien Amer, writer and communication expert, has signed a publishing agreement'],
];

export const correctText = (text: string) =>
  // Text pasted into the CMS often has non-breaking spaces between words.
  textFixes.reduce((result, [pattern, replacement]) => result.replace(pattern, replacement), text.replace(/\u00a0|&nbsp;/g, ' '));

type CmsRecord = { id: number } & Record<string, unknown>;

/** The Fifty Forum recognition is for 2018; only the year is confirmed, so only the year is shown. */
const FIFTY_FORUM_AWARD_ID = 5;

/** Arabic text for news records that have none in the CMS. */
const suppliedArabic: Record<number, { titleAr: string; descriptionAr: string }> = {
  2: silverMediaNewsAr,
  3: { titleAr: documents.newsAr[0], descriptionAr: documents.newsAr.slice(6).join('\n\n') },
};

export function correctRecord<T>(collection: string, source: T): T {
  const record = { ...source } as CmsRecord;
  if (collection === 'news' && suppliedArabic[record.id]) {
    const { titleAr, descriptionAr } = suppliedArabic[record.id];
    if (!String(record.titleAr ?? '').trim()) record.titleAr = titleAr;
    if (!String(record.descriptionAr ?? '').trim()) record.descriptionAr = descriptionAr;
  }
  if (collection === 'books') {
    const book = staticBooks.find((item) => item.id === record.id);
    if (book) Object.assign(record, { title: book.title, titleAr: book.titleAr });
  }
  if (collection === 'awards' && record.id === FIFTY_FORUM_AWARD_ID) record.publishedOn = '2018';
  for (const [key, value] of Object.entries(record)) {
    if (typeof value === 'string' && /^(title|description)/.test(key)) record[key] = correctText(value);
  }
  return record as T;
}
