import { ArrowRight, BookOpenText, ExternalLink } from 'lucide-react';
import { glossary, glossaryIntro, glossaryPath, type GlossaryTerm } from '../content/glossary';
import type { Editions } from '../lib/editions';
import { useLanguage } from '../lib/language';
import { PageHero, PillLink, type Navigate } from './PageParts';
import { ShareLinks } from './Shared';

const h2 = 'font-display text-xl font-semibold text-charcoal sm:text-2xl';

export function GlossaryPage({ onNavigate }: { onNavigate: Navigate }) {
  const { isArabic, t, lh } = useLanguage();
  const lang = isArabic ? 'ar' : 'en';
  const terms = [...glossary].sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang));
  return (
    <div className="bg-white">
      <PageHero icon={BookOpenText} badge={t('Knowledge Hub', 'مركز المعرفة')} title={t('Influencer Glossary', 'قاموس مصطلحات التأثير')} intro={t(glossaryIntro.en, glossaryIntro.ar)} />
      <div className="mx-auto max-w-[920px] px-4 py-12 sm:px-6 sm:py-16">
        <dl className="divide-y divide-[#eae4d7] border-y border-[#eae4d7]">
          {terms.map((term) => (
            <div key={term.slug} className="py-6">
              <dt className="font-display text-lg font-semibold sm:text-xl">
                <a href={lh(glossaryPath(term.slug))} onClick={(e) => onNavigate(glossaryPath(term.slug), e)} className="text-charcoal underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-dark">
                  {term.name[lang]}
                </a>
                {isArabic && <span lang="en" dir="ltr" className="ms-3 text-sm font-medium text-neutral-600">{term.name.en}</span>}
              </dt>
              <dd className="mt-2 text-base leading-relaxed text-neutral-700">{term.definition[lang]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export function GlossaryTermPage({ term, editions, onNavigate }: { term: GlossaryTerm; editions: Editions; onNavigate: Navigate }) {
  const { isArabic, t, lh } = useLanguage();
  const lang = isArabic ? 'ar' : 'en';
  const articles = term.articles.flatMap((id) => editions.articles.find((item) => item.id === id) ?? []);
  const related = term.related.flatMap((slug) => glossary.find((entry) => entry.slug === slug) ?? []);
  const link = (href: string, label: string) => (
    <a href={lh(href)} onClick={(e) => onNavigate(href, e)} className="inline-flex items-start gap-2 font-semibold text-charcoal hover:text-gold-dark">
      <ArrowRight size={16} aria-hidden="true" className="mt-1 shrink-0 text-gold-dark rtl:rotate-180" />
      {label}
    </a>
  );

  return (
    <article className="bg-white">
      <header className="relative -mt-20">
        <div className="marqo-hero-surface pb-16 pt-28 sm:pb-20 sm:pt-36">
          <div className="relative z-10 mx-auto max-w-[820px] px-4 sm:px-6">
            <nav aria-label={t('Breadcrumb', 'مسار التنقل')}>
              <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-neutral-300">
                {([['/', t('Home', 'الرئيسية')], ['/glossary/', t('Glossary', 'المصطلحات')]] as const).map(([href, label]) => (
                  <li key={href} className="flex gap-1.5">
                    <a href={lh(href)} onClick={(e) => onNavigate(href, e)} className="hover:text-white">{label}</a>
                    <span aria-hidden="true">/</span>
                  </li>
                ))}
                <li aria-current="page" className="text-gold-light">{term.name[lang]}</li>
              </ol>
            </nav>
            <h1 className="mt-6 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-5xl rtl:leading-[1.35] rtl:tracking-normal">{term.question[lang]}</h1>
            <p className="mt-5 text-base leading-relaxed text-neutral-100 sm:text-lg">{term.definition[lang]}</p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[820px] space-y-10 px-4 py-12 text-base leading-relaxed text-neutral-700 sm:px-6 sm:py-16">
        {term.table && (
          <section>
            {/* The wrapper scrolls on small screens; tabIndex makes it reachable by keyboard. */}
            <div tabIndex={0} role="region" aria-label={term.table.caption[lang]} className="overflow-x-auto rounded-2xl border border-[#eae4d7]">
              <table className="w-full text-start text-sm sm:text-base">
                <caption className="bg-[#faf6eb] px-3 py-3 sm:px-4 text-start font-display font-semibold text-charcoal">{term.table.caption[lang]}</caption>
                <thead>
                  <tr className="border-b border-[#eae4d7]">
                    {term.table.head.map((cell) => <th key={cell.en} scope="col" className="px-3 py-3 sm:px-4 text-start font-bold text-charcoal">{cell[lang]}</th>)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eae4d7]">
                  {term.table.rows.map((row) => (
                    <tr key={row[0].en}>
                      {row.map((cell, idx) =>
                        idx === 0
                          ? <th key={idx} scope="row" className="px-3 py-3 sm:px-4 text-start font-semibold text-charcoal">{cell[lang]}</th>
                          : <td key={idx} className="px-3 py-3 sm:px-4">{cell[lang]}</td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-neutral-600">{term.table.note[lang]}</p>
          </section>
        )}

        {term.sections.map((section) => (
          <section key={section.title.en}>
            <h2 className={h2}>{section.title[lang]}</h2>
            {section.text && <p className="mt-3">{section.text[lang]}</p>}
            {section.points && (
              <ul className="mt-3 list-disc space-y-2 ps-5 marker:text-gold-dark">
                {section.points.map((point) => <li key={point.en}>{point[lang]}</li>)}
              </ul>
            )}
          </section>
        ))}

        <section className="rounded-3xl border border-gold/30 bg-[#faf6eb] p-6 sm:p-7">
          <h2 className={h2}>{t('Example', 'مثال')}</h2>
          <p className="mt-3 text-neutral-800">{term.example[lang]}</p>
        </section>

        {articles.length > 0 && (
          <section>
            <h2 className={h2}>{t('Articles on this subject by Dr. Germien Amer', 'مقالات د. جرمين عامر حول الموضوع')}</h2>
            <ul className="mt-4 space-y-3">
              {articles.map((item) => <li key={item.id}>{link(item.href!, isArabic && item.titleAr ? item.titleAr : item.title)}</li>)}
            </ul>
          </section>
        )}

        <section>
          <h2 className={h2}>{t('Related terms', 'مصطلحات مرتبطة')}</h2>
          <ul className="mt-4 space-y-3">
            {related.map((entry) => <li key={entry.slug}>{link(glossaryPath(entry.slug), entry.name[lang])}</li>)}
          </ul>
        </section>

        {term.sources && (
          <section className="border-t border-[#eae4d7] pt-6 text-sm">
            <h2 className="font-bold text-charcoal">{t('Sources', 'المصادر')}</h2>
            <ul className="mt-2 space-y-2">
              {term.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener" lang="en" dir="ltr" className="inline-flex items-center gap-1.5 text-gold-ink underline underline-offset-4 hover:text-charcoal">
                    {source.label}
                    <ExternalLink size={12} aria-hidden="true" className="shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="flex flex-wrap gap-3">
          {term.page && <PillLink href={term.page.href} onNavigate={onNavigate}>{term.page[lang]}</PillLink>}
          <PillLink href="/glossary/" onNavigate={onNavigate} variant="dark">{t('All terms', 'كل المصطلحات')}</PillLink>
        </div>
        <ShareLinks path={glossaryPath(term.slug)} title={term.question[lang]} />
      </div>
    </article>
  );
}

/** Shown under an article when the glossary defines what it discusses. */
export function ArticleTerms({ articleId, onNavigate }: { articleId: number; onNavigate: Navigate }) {
  const { isArabic, t, lh } = useLanguage();
  const terms = glossary.filter((term) => term.articles.includes(articleId));
  if (!terms.length) return null;
  return (
    <p className="text-sm leading-relaxed text-neutral-700">
      <strong className="text-charcoal">{t('Terms in this article: ', 'مصطلحات في هذا المقال: ')}</strong>
      {terms.map((term, idx) => (
        <span key={term.slug}>
          {idx > 0 && t(', ', '، ')}
          <a href={lh(glossaryPath(term.slug))} onClick={(e) => onNavigate(glossaryPath(term.slug), e)} className="font-semibold text-gold-ink underline underline-offset-4">
            {term.name[isArabic ? 'ar' : 'en']}
          </a>
        </span>
      ))}
    </p>
  );
}
