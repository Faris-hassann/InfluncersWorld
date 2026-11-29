import { useId } from 'react';
import { useLanguage } from '../lib/language';

type Props = {
  english: readonly string[];
  arabic: readonly string[];
  englishTitle: string;
  arabicTitle: string;
  skipEnglish?: number;
  skipArabic?: number;
};

const subheadings = new Set([
  'Influencers Communications',
  'Welcome to Influencer Planet',
  'Academic and Educational Background',
  'Professional Memberships',
  'Professional Experience',
  'Writing and Thought Leadership',
  'Books and Publications',
  'Podcasts and Initiatives',
  'Awards and Recognition',
]);

export default function BilingualCopy({
  english,
  arabic,
  englishTitle,
  arabicTitle,
  skipEnglish = 0,
  skipArabic = 0,
}: Props) {
  const { language, isArabic } = useLanguage();
  const id = useId();

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <div
        id={id}
        lang={language}
        dir={isArabic ? 'rtl' : 'ltr'}
        className="editorial-copy flex flex-col gap-4"
      >
        <h2 className="font-display text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
          {isArabic ? arabicTitle : englishTitle}
        </h2>
        {(isArabic ? arabic.slice(skipArabic) : english.slice(skipEnglish)).map((paragraph, i) =>
          subheadings.has(paragraph) ? (
            <h3
              key={i}
              className="pt-4 font-display text-xl font-semibold text-gold-ink"
            >
              {paragraph}
            </h3>
          ) : (
            <p key={i} className="text-base leading-relaxed text-neutral-700">
              {paragraph}
            </p>
          )
        )}
      </div>
    </div>
  );
}
