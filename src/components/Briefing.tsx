import { CalendarDays, ExternalLink, MapPin, Newspaper } from 'lucide-react';
import { briefingDate, briefingEvents, briefingNews, briefingTrends, type BriefingNews } from '../content/briefing';
import { dateLabel } from '../lib/editions';
import { useLanguage } from '../lib/language';
import { ARTICLE_TOPICS } from '../lib/topics';
import { PageHero, PillLink, type Navigate } from './PageParts';
import { NewsletterForm, ShareLinks } from './Shared';

const h2 = 'font-display text-2xl font-semibold text-charcoal sm:text-3xl';

function NewsCard({ item, full = false }: { item: BriefingNews; full?: boolean }) {
  const { isArabic, t } = useLanguage();
  const topic = ARTICLE_TOPICS.find((entry) => entry.id === item.topicId)!;
  return (
    <article className="flex h-full flex-col rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6">
      <p className="flex flex-wrap gap-x-2 text-xs font-semibold text-neutral-600">
        <time dateTime={item.date}>{dateLabel(item.date, isArabic)}</time>
        <span aria-hidden="true">·</span>
        <span>{t(item.placeEn, item.placeAr)}</span>
        <span aria-hidden="true">·</span>
        <span className="text-gold-ink">{t(topic.nameEn, topic.nameAr)}</span>
      </p>
      <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-charcoal">{t(item.titleEn, item.titleAr)}</h3>
      <p className="mt-3 text-sm leading-relaxed text-neutral-700">{t(item.textEn, item.textAr)}</p>
      {full && (
        <p className="mt-4 border-t border-[#eae4d7] pt-4 text-sm leading-relaxed text-neutral-700">
          <strong className="text-charcoal">{t('Why it matters: ', 'لماذا يهمنا: ')}</strong>
          {t(item.angleEn, item.angleAr)}
        </p>
      )}
      <div className="mt-auto pt-5"><SourceLink href={item.url} label={t(item.sourceEn, item.sourceAr)} /></div>
    </article>
  );
}

function SourceLink({ href, label }: { href: string; label: string }) {
  const { t } = useLanguage();
  return (
    <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-ink underline underline-offset-4 hover:text-charcoal">
      {t('Original source: ', 'المصدر الأصلي: ')}{label}
      <ExternalLink size={12} />
    </a>
  );
}

const latest = [...briefingNews].sort((a, b) => b.date.localeCompare(a.date));

/** Preview on the Knowledge Hub page. */
export function BriefingPreview({ onNavigate }: { onNavigate: Navigate }) {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="briefing-heading">
      <h2 id="briefing-heading" className={h2}>{t('Influencer industry news, trends and events', 'أخبار صناعة التأثير واتجاهاتها وفعالياتها')}</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {latest.slice(0, 3).map((item) => <NewsCard key={item.id} item={item} />)}
      </div>
      <div className="mt-6"><PillLink href="/knowledge-hub/industry-briefing/" onNavigate={onNavigate} variant="dark">{t('Read the full briefing', 'اقرأ الملف كاملاً')}</PillLink></div>
    </section>
  );
}

export function BriefingPage({ onNavigate }: { onNavigate: Navigate }) {
  const { isArabic, t } = useLanguage();
  const events = briefingEvents.filter((event) => !event.ends || new Date(`${event.ends}T23:59:59Z`).getTime() > Date.now());
  return (
    <div className="bg-white">
      <PageHero
        icon={Newspaper}
        badge={`${t('Knowledge Hub', 'مركز المعرفة')} · ${dateLabel(briefingDate, isArabic)}`}
        title={t('Influencer Industry News, Trends & Events', 'أخبار صناعة التأثير واتجاهاتها وفعالياتها')}
        intro={t(
          'The business, technology, ethics and regulation of the creator economy, not celebrity gossip.',
          'اقتصاد صناعة المحتوى والتكنولوجيا والأخلاقيات والتنظيم المهني، بعيدًا عن أخبار المشاهير العابرة.'
        )}
      >
        <PillLink href="/knowledge-hub/" onNavigate={onNavigate}>{t('Knowledge Hub', 'مركز المعرفة')}</PillLink>
      </PageHero>
      <div className="mx-auto max-w-[1240px] space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        {([
          ['egypt', t('Egypt and the Arab region', 'مصر والمنطقة العربية'), briefingNews.slice(0, 2)],
          ['world', t('International industry news', 'أخبار الصناعة عالميًا'), briefingNews.slice(2)],
        ] as const).map(([id, title, items]) => (
          <section key={id} aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`} className={h2}>{title}</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">{items.map((item) => <NewsCard key={item.id} item={item} full />)}</div>
          </section>
        ))}

        <section aria-labelledby="trends-heading">
          <h2 id="trends-heading" className={h2}>{t('Trends to watch in 2027', 'اتجاهات تستحق المتابعة في ٢٠٢٧')}</h2>
          <dl className="mt-6 divide-y divide-[#eae4d7] border-y border-[#eae4d7]">
            {briefingTrends.map((trend) => (
              <div key={trend.titleEn} className="grid gap-1 py-4 sm:grid-cols-2 sm:gap-8">
                <dt className="font-semibold text-charcoal">{t(trend.titleEn, trend.titleAr)}</dt>
                <dd className="text-sm leading-relaxed text-neutral-700">{t(trend.textEn, trend.textAr)}</dd>
              </div>
            ))}
          </dl>
        </section>

        {events.length > 0 && (
          <section aria-labelledby="industry-events-heading">
            <h2 id="industry-events-heading" className={h2}>{t('Upcoming industry events', 'فعاليات الصناعة القادمة')}</h2>
            <p className="mt-2 text-sm text-neutral-600">{t('These events are run by other organizations. Check the official page before you plan to attend.', 'تنظم هذه الفعاليات جهات أخرى. يُرجى مراجعة الصفحة الرسمية قبل التخطيط للحضور.')}</p>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {events.map((event) => (
                <article key={event.titleEn} className="flex flex-col rounded-3xl border border-[#eae4d7] bg-white p-6 shadow-bento">
                  <h3 className="font-display text-lg font-semibold text-charcoal">{t(event.titleEn, event.titleAr)}</h3>
                  <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-gold-ink">
                    <span className="inline-flex items-center gap-1.5"><CalendarDays size={14} />{t(event.whenEn, event.whenAr)}</span>
                    <span className="inline-flex items-center gap-1.5"><MapPin size={14} />{t(event.placeEn, event.placeAr)}</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-700">{t(event.textEn, event.textAr)}</p>
                  <div className="mt-auto pt-5"><SourceLink href={event.url} label={t(event.sourceEn, event.sourceAr)} /></div>
                </article>
              ))}
            </div>
          </section>
        )}

        <p className="text-xs leading-relaxed text-neutral-600">
          {t(
            'Prepared on 25 December 2026. The summaries are our own wording and are not quotations or official translations. Event details can change.',
            'أُعد هذا الملف في ٢٥ ديسمبر ٢٠٢٦. الملخصات من صياغتنا وليست اقتباسات أو ترجمات رسمية، وقد تتغير تفاصيل الفعاليات.'
          )}
        </p>
        <NewsletterForm />
        <ShareLinks path="/knowledge-hub/industry-briefing/" title={t('Influencer Industry News, Trends & Events', 'أخبار صناعة التأثير واتجاهاتها وفعالياتها')} />
      </div>
    </div>
  );
}
