import { useId, useState } from 'react';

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
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const id = useId();
  const isArabic = language === 'ar';

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <div
        className="inline-flex w-fit rounded-full border border-[#e5decb] bg-[#faf8f3] p-1"
        role="group"
        aria-label={`Reading language: ${englishTitle}`}
      >
        {(['en', 'ar'] as const).map((code) => (
          <button
            key={code}
            type="button"
            aria-pressed={language === code}
            aria-controls={id}
            onClick={() => setLanguage(code)}
            lang={code}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
              language === code
                ? code === 'ar'
                  ? 'bg-gold-metallic text-charcoal'
                  : 'bg-charcoal text-white'
                : 'text-neutral-600 hover:text-charcoal'
            }`}
          >
            {code === 'en' ? 'English' : 'العربية'}
          </button>
        ))}
      </div>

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
