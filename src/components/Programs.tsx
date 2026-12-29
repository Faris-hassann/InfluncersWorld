import { ArrowRight, Check, ExternalLink, FileSpreadsheet, GraduationCap, Newspaper } from 'lucide-react';
import type { Editions } from '../lib/editions';
import { programPath, smallImage, useHubData, type Hub, type Program } from '../lib/hub-data';
import { useLanguage } from '../lib/language';
import { PageHero, PillLink, type Navigate } from './PageParts';

const h2 = 'font-display text-2xl font-semibold text-charcoal sm:text-3xl';

function ProgramCard({ item, onNavigate }: { item: Program; onNavigate: Navigate }) {
  const { t, lh } = useLanguage();
  const href = programPath(item);
  const image = item.images[0];
  return (
    <a
      href={lh(href)}
      onClick={(e) => onNavigate(href, e)}
      className="group flex flex-col overflow-hidden rounded-3xl border border-[#eae4d7] bg-[#faf9f6] transition-colors hover:border-gold hover:bg-white"
    >
      <img
        src={smallImage(image.src)}
        alt={t(image.alt.en, image.alt.ar)}
        width={image.width ?? undefined}
        height={image.height ?? undefined}
        loading="lazy"
        decoding="async"
        className="aspect-[16/10] w-full bg-charcoal object-cover"
        style={{ objectPosition: image.focus || '50% 30%' }}
      />
      <span className="flex flex-1 flex-col p-6">
        <span className="text-xs font-bold text-gold-ink">
          {t(item.badge.en, item.badge.ar)} · {t(item.date.en, item.date.ar)}
        </span>
        <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-charcoal group-hover:text-gold-dark">{t(item.title.en, item.title.ar)}</h3>
        <span className="mt-3 text-sm leading-relaxed text-neutral-600">{t(item.summary.en, item.summary.ar)}</span>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-gold-ink">
          {t('See the details', 'اعرف التفاصيل')}
          <ArrowRight size={14} className="rtl:rotate-180" />
        </span>
      </span>
    </a>
  );
}

/** Courses, then research, on the Educational Hub page. */
export function EducationSections({ hub, onNavigate }: { hub: Hub; onNavigate: Navigate }) {
  const { t } = useLanguage();
  const { programs } = useHubData();
  const text = (key: string) => t(hub.texts[key].en, hub.texts[key].ar);
  return (
    <>
      <section id="courses" aria-labelledby="hub-courses-heading" className="scroll-mt-28">
        <h2 id="hub-courses-heading" className={h2}>{text('coursesTitle')}</h2>
        <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-neutral-600">
          {text('coursesIntro')}
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {programs.filter((item) => item.kind === 'courses').map((item) => <ProgramCard key={item.slug} item={item} onNavigate={onNavigate} />)}
        </div>
      </section>
      <section id="research" aria-labelledby="hub-research-heading" className="scroll-mt-28">
        <h2 id="hub-research-heading" className={h2}>{text('researchTitle')}</h2>
        <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-neutral-600">
          {text('researchIntro')}
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {programs.filter((item) => item.kind === 'research').map((item) => <ProgramCard key={item.slug} item={item} onNavigate={onNavigate} />)}
        </div>
      </section>
    </>
  );
}

export function ProgramPage({ item, editions, onNavigate }: { item: Program; editions: Editions; onNavigate: Navigate }) {
  const { isArabic, t, lh } = useLanguage();
  const { programs } = useHubData();
  const isResearch = item.kind === 'research';
  const [lead, ...gallery] = item.images;
  const others = programs.filter((entry) => entry.kind === item.kind && entry.slug !== item.slug);

  return (
    <div className="bg-white">
      <PageHero
        icon={isResearch ? FileSpreadsheet : GraduationCap}
        badge={`${t(item.badge.en, item.badge.ar)} · ${t(item.date.en, item.date.ar)}`}
        title={<span className="block text-3xl leading-tight sm:text-5xl rtl:leading-[1.35]">{t(item.title.en, item.title.ar)}</span>}
        intro={t(item.summary.en, item.summary.ar)}
      >
        {item.paper ? (
          <a href={item.paper.href} target="_blank" rel="noopener noreferrer" className="btn-hover inline-flex items-center gap-2 rounded-full bg-gold-metallic px-6 py-3 text-sm font-bold text-charcoal shadow-gold-glow">
            {t('Read the study', 'اقرأ الدراسة')}
            <ExternalLink size={15} />
          </a>
        ) : (
          !isResearch && <PillLink href="/educational-hub/#apply" onNavigate={onNavigate}>{t('Apply for Training', 'قدّم للتدريب')}</PillLink>
        )}
        <PillLink href={`/educational-hub/#${item.kind}`} onNavigate={onNavigate} variant="glass">
          {isResearch ? t('All research', 'جميع الأبحاث') : t('All courses', 'جميع الدورات')}
        </PillLink>
      </PageHero>

      <div className="mx-auto max-w-[1240px] space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        <section aria-labelledby="overview-heading" className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <img
            src={lead.src}
            srcSet={smallImage(lead.src) === lead.src ? undefined : `${smallImage(lead.src)} 640w, ${lead.src} ${lead.width}w`}
            sizes="(min-width: 1024px) 480px, 100vw"
            alt={t(lead.alt.en, lead.alt.ar)}
            width={lead.width ?? undefined}
            height={lead.height ?? undefined}
            className="h-auto max-h-[640px] w-full rounded-3xl object-cover object-[50%_60%] shadow-bento lg:col-span-5"
          />
          <div className="lg:col-span-7">
            <h2 id="overview-heading" className={h2}>{isResearch ? t('About the research', 'عن البحث') : t('Course details', 'تفاصيل الدورة')}</h2>
            {item.overview.map((text) => (
              <p key={text.en} className="mt-4 max-w-[68ch] text-base leading-relaxed text-neutral-700">{t(text.en, text.ar)}</p>
            ))}
            <dl className="mt-7 divide-y divide-[#eae4d7] border-y border-[#eae4d7] text-sm leading-relaxed">
              {item.facts.map((fact) => (
                <div key={fact.label.en} className="grid gap-x-6 gap-y-0.5 py-3 sm:grid-cols-[170px_1fr]">
                  <dt className="font-bold text-charcoal">{t(fact.label.en, fact.label.ar)}</dt>
                  <dd className="text-neutral-600">{t(fact.value.en, fact.value.ar)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {item.outline.length > 0 && <section aria-labelledby="outline-heading">
          <h2 id="outline-heading" className={h2}>{t(item.outlineTitle.en, item.outlineTitle.ar)}</h2>
          <ol className="mt-6 grid gap-x-10 md:grid-cols-2">
            {item.outline.map((entry, index) => (
              <li key={entry.title.en} className="flex gap-4 border-t border-[#eae4d7] py-5">
                <span className="font-display text-xl font-semibold text-gold-dark">{(index + 1).toLocaleString(isArabic ? 'ar-EG' : 'en')}</span>
                <div>
                  <h3 className="font-display text-base font-semibold text-charcoal">{t(entry.title.en, entry.title.ar)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-600">{t(entry.text.en, entry.text.ar)}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>}

        {item.points.length > 0 && <section aria-labelledby="points-heading" className="rounded-[32px] border border-gold/30 bg-[#faf6eb] p-7 sm:p-10">
          <h2 id="points-heading" className={h2}>{t(item.pointsTitle.en, item.pointsTitle.ar)}</h2>
          <ul className="mt-6 space-y-4">
            {item.points.map((point) => (
              <li key={point.en} className="flex items-start gap-3 text-base leading-relaxed text-charcoal">
                <Check size={18} className="mt-1 shrink-0 text-gold-dark" />
                <span className="max-w-[75ch]">{t(point.en, point.ar)}</span>
              </li>
            ))}
          </ul>
        </section>}

        {gallery.length > 0 && (
          <section aria-labelledby="photos-heading">
            <h2 id="photos-heading" className={h2}>{t('Photos', 'الصور')}</h2>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {gallery.map((image) => (
                <li key={image.src}>
                  <a href={image.src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-2xl bg-charcoal">
                    <img
                      src={smallImage(image.src)}
                      alt={t(image.alt.en, image.alt.ar)}
                      width={image.width ?? undefined}
                      height={image.height ?? undefined}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover transition-opacity hover:opacity-90"
                      style={{ objectPosition: image.focus || '50% 30%' }}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {item.coverage.length > 0 && <section aria-labelledby="coverage-heading">
          <h2 id="coverage-heading" className={h2}>{t('Media coverage', 'التغطية الإعلامية')}</h2>
          <ul className="mt-6 divide-y divide-[#eae4d7] border-y border-[#eae4d7]">
            {item.coverage.map((entry) => {
              const newsHref = entry.newsId ? editions.news.find((news) => news.id === entry.newsId)?.href : undefined;
              const title = t(entry.title.en, entry.title.ar);
              const linkClass = 'font-semibold text-charcoal underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-dark';
              return (
                <li key={entry.source.en + entry.title.en} className="flex items-start gap-4 py-4">
                  <Newspaper size={18} className="mt-1 shrink-0 text-gold-dark" />
                  <div className="leading-relaxed">
                    {newsHref ? (
                      <a href={lh(newsHref)} onClick={(e) => onNavigate(newsHref, e)} className={linkClass}>{title}</a>
                    ) : entry.href ? (
                      <a href={entry.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {title} <ExternalLink size={13} className="inline" />
                      </a>
                    ) : (
                      <span className="font-semibold text-charcoal">{title}</span>
                    )}
                    <p className="mt-1 text-sm text-neutral-600">{t(entry.source.en, entry.source.ar)}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>}

        {others.length > 0 && <section aria-labelledby="more-heading">
          <h2 id="more-heading" className={h2}>{isResearch ? t('More research', 'أبحاث أخرى') : t('More courses', 'دورات أخرى')}</h2>
          <div className={`mt-6 grid gap-6 md:grid-cols-2 ${others.length > 2 ? 'lg:grid-cols-3' : ''}`}>
            {others.map((entry) => <ProgramCard key={entry.slug} item={entry} onNavigate={onNavigate} />)}
          </div>
        </section>}
      </div>
    </div>
  );
}
