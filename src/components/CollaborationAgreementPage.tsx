import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, FileSignature, Scale, Users } from 'lucide-react';
import { useLanguage } from '../lib/language';

const parties = [
  {
    titleEn: 'First Party: The Advertising Agency',
    titleAr: 'الطرف الأول: الوكالة الإعلانية',
    textEn:
      'Agency Name: (ـــــ), represented by (Name of Legal Representative), Correspondence Address: (ـــــ), hereinafter referred to as the “Agency.”',
    textAr:
      '(اسم الوكالة)، ويمثلها (اسم الممثل القانوني)، عنوان المراسلة: (ـــ)، ويشار إليها لاحقًا بـ "الوكالة".',
  },
  {
    titleEn: 'Second Party: The Influencer',
    titleAr: 'الطرف الثاني: الإنفلونسر',
    textEn:
      'Full Name: (ـــــ), publicly known as: (ـــــ), Social Media Account Name(s): (ـــــ), Residential Address: (ـــــ), hereinafter referred to as the “Influencer.”',
    textAr:
      'الاسم الكامل: (ـــ)، والشهير بـ: (ـــ)، اسم الحساب على منصات التواصل: (ـــ)، عنوان الإقامة: (ـــ)، ويشار إليه لاحقًا بـ "المؤثر".',
  },
  {
    titleEn: 'Third Party (Where Applicable): The Client / Advertiser',
    titleAr: 'الطرف الثالث (عند الحاجة): العميل (الشركة المعلنة)',
    textEn:
      'Company Name: (ـــــ), represented by (Name of Legal Representative), Business Activity: (Brief description of the product or service), hereinafter referred to as the “Client” or the “Company.”',
    textAr:
      'اسم الشركة: (ـــ)، ويمثلها (اسم الممثل القانوني)، نوع النشاط: (وصف مختصر للخدمة أو المنتج)، ويشار إليها لاحقًا بـ "العميل" أو "الشركة".',
  },
] as const;

const articles = [
  {
    titleEn: 'Article 1: Purpose of the Agreement',
    titleAr: 'أولًا: الغرض من التعاقد',
    bulletsEn: [
      "The Parties agree that the Influencer shall promote the Client's product(s) or service(s) through content published on the Influencer's official social media accounts, in accordance with a campaign plan agreed upon with the Agency and designed to achieve the objectives of the advertising campaign.",
    ],
    bulletsAr: [
      'يتفق الأطراف على أن يقوم المؤثر بالترويج لمنتج/خدمة الشركة المعلنة من خلال محتوى يُنشر عبر حساباته الرسمية، وذلك وفق خطة يتم الاتفاق عليها مع الوكالة، وبما يخدم أهداف الحملة الإعلانية.',
    ],
  },
  {
    titleEn: 'Article 2: Contract Duration',
    titleAr: 'ثانيًا: مدة التعاقد',
    bulletsEn: [
      'This Agreement shall commence on the date of signature and remain in effect for a period of (to be specified). It may be renewed subject to the written approval of all relevant Parties.',
    ],
    bulletsAr: [
      'تبدأ مدة التعاقد من تاريخ توقيع العقد ولمدة (يتم تحديدها)، قابلة للتجديد بموافقة الأطراف كتابة.',
    ],
  },
  {
    titleEn: 'Article 3: Scope of Work',
    titleAr: 'ثالثًا: نطاق العمل',
    introEn: 'The Influencer shall undertake the following responsibilities:',
    bulletsEn: [
      'Create and publish (ـــــ) posts, stories, videos, and/or reels on (ـــــ), with the relevant social media platforms to be specified.',
      'Comply with the content scripts, messaging, and creative concepts approved by the Agency and the Client.',
      'Refrain from promoting competing products or services during the campaign period and for a period of (ـــــ) following its completion.',
      'Provide the Agency with campaign performance analytics and statistical reports, including Reach, Engagement, and Views.',
    ],
    bulletsAr: [
      'إنشاء ونشر عدد (ـــ) من المنشورات/الـ ستوري/الفيديوهات/الريل على (ـــ) تُحدد المنصات.',
      'الالتزام بنصوص وسيناريوهات المحتوى التي تعتمدها الوكالة والشركة.',
      'عدم الترويج لأي منتجات أو خدمات منافسة خلال فترة الحملة ولمدة (ـــ) من انتهائها.',
      'تزويد الوكالة بالتقارير الإحصائية (Reach - Engagement - Views).',
    ],
  },
  {
    titleEn: 'Article 4: Financial Compensation',
    titleAr: 'رابعًا: التعويضات المالية',
    bulletsEn: [
      'The Influencer shall receive a fee of (ـــــ) Egyptian Pounds / US Dollars in consideration of the full performance of the agreed contractual obligations.',
      'A (percentage/amount) advance payment shall be made upon signing this Agreement, with the remaining (percentage/amount) payable upon delivery of all agreed content or completion of the campaign.',
      'The agreed fee shall not include additional expenses, such as travel, accommodation, or production costs, unless expressly agreed upon in advance.',
    ],
    bulletsAr: [
      'يتقاضى المؤثر أجرًا قدره (ـــ) جنيه مصري/ دولار أمريكي مقابل تنفيذ كامل مهامه.',
      'يتم دفع (نسبة/دفعة) مقدمة عند التوقيع، و(نسبة/دفعة نهائية) بعد تسليم كامل المحتوى أو انتهاء الحملة.',
      'لا يشمل هذا المبلغ أي نفقات إضافية مثل (سفر – إقامة – إنتاج) إلا إذا تم الاتفاق عليها مسبقًا.',
    ],
  },
  {
    titleEn: 'Article 5: Intellectual Property Rights',
    titleAr: 'خامسًا: حقوق الملكية الفكرية',
    bulletsEn: [
      'The Agency and the Client shall retain the right to use the content produced by the Influencer for marketing purposes and republication for a period of (ـــــ).',
      'The Influencer shall not reuse the same content to promote competing brands.',
    ],
    bulletsAr: [
      'تحتفظ الوكالة والشركة بحق استخدام المحتوى المُنتج من قبل المؤثر لأغراض التسويق وإعادة النشر لمدة (ـــ).',
      'لا يجوز للمؤثر إعادة استخدام نفس المحتوى للترويج لعلامات تجارية منافسة.',
    ],
  },
  {
    titleEn: 'Article 6: Confidentiality and Non-Disclosure',
    titleAr: 'سادسًا: السرية وعدم الإفشاء',
    bulletsEn: [
      'The Influencer shall maintain the confidentiality of all campaign-related information, including strategies, data, budgets, and product details.',
      'This confidentiality obligation shall remain in effect for a period of (ـــــ) following the termination or expiration of this Agreement.',
    ],
    bulletsAr: [
      'يلتزم المؤثر بالحفاظ على سرية المعلومات المتعلقة بالحملة، بما في ذلك الاستراتيجية، والبيانات، والميزانية، وتفاصيل المنتج.',
      'يسري هذا الالتزام لمدة (ـــ) بعد انتهاء التعاقد.',
    ],
  },
  {
    titleEn: 'Article 7: Ethics and Professional Conduct',
    titleAr: 'سابعًا: الأخلاقيات والسلوك المهني',
    bulletsEn: [
      'The Influencer shall refrain from publishing any content that violates applicable laws, promotes hate speech, or negatively affects the reputation of the Company or the Agency.',
      'In the event of a breach of this provision, the Agency shall have the right to terminate the Agreement without compensation, subject to applicable contractual and legal provisions.',
    ],
    bulletsAr: [
      'يلتزم المؤثر بعدم نشر أي محتوى ينتهك القوانين، أو يتضمن خطاب كراهية، أو يؤثر سلبًا على سمعة الشركة أو الوكالة.',
      'في حال الإخلال، يحق للوكالة إلغاء التعاقد دون تعويض.',
    ],
  },
  {
    titleEn: 'Article 8: Approvals and Amendments',
    titleAr: 'ثامنًا: الموافقات والتعديلات',
    bulletsEn: [
      'The Influencer shall not publish any campaign-related content without obtaining prior written approval from the Agency.',
      'The Agency shall have the right to request one or more amendments to the content to ensure consistency with the agreed marketing strategy and campaign objectives.',
    ],
    bulletsAr: [
      'لا يجوز للمؤثر نشر أي محتوى متعلق بالحملة قبل الحصول على موافقة كتابية من الوكالة.',
      'يحق للوكالة طلب التعديل مرة أو أكثر بما يتوافق مع التوجه التسويقي.',
    ],
  },
  {
    titleEn: 'Article 9: Contract Termination',
    titleAr: 'تاسعًا: إنهاء العقد',
    bulletsEn: [
      'Either Party shall have the right to terminate this Agreement by providing prior written notice of [ـــــ] days, subject to the settlement of all outstanding financial dues and applicable compensation.',
      'In the event of a material breach of any contractual provision, the Agreement may be terminated immediately without prior notice, subject to applicable law.',
    ],
    bulletsAr: [
      'يحق لأي طرف إنهاء التعاقد بموجب إخطار كتابي مسبق بـ [ـــ] يومًا، مع تسوية المستحقات والتعويضات.',
      'في حال الإخلال الجسيم بأحد البنود، يُفسخ العقد فورًا دون حاجة لإخطار مسبق.',
    ],
  },
  {
    titleEn: 'Article 10: Dispute Resolution and Governing Law',
    titleAr: 'عاشرًا: النزاعات والقانون الواجب التطبيق',
    bulletsEn: [
      'This Agreement shall be governed by and construed in accordance with the laws of the Arab Republic of Egypt.',
      'In the event of any dispute, the Parties shall first seek to resolve the matter amicably. If an amicable settlement cannot be reached, the dispute shall be referred to the competent court of [to be specified].',
    ],
    bulletsAr: [
      'يخضع هذا العقد لقوانين جمهورية مصر العربية.',
      'في حال النزاع، تُحل الخلافات وديًا، وإن تعذر، تُحال لمحكمة [يُحدد].',
    ],
  },
] as const;

const signatureParties = [
  { en: 'First Party: The Advertising Agency', ar: 'الطرف الأول (الوكالة)' },
  { en: 'Second Party: The Influencer', ar: 'الطرف الثاني (المؤثر)' },
  { en: 'Third Party: The Client / Company', ar: 'الطرف الثالث (الشركة)' },
] as const;

export function CollaborationAgreementPage({
  onNavigate,
}: {
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { isArabic, t, lh } = useLanguage();

  return (
    <div className="bg-white">
      {/* Hero-Matched Dark-to-White Atmospheric Canvas */}
      <section className="relative -mt-20 overflow-hidden bg-white">
        <div className="marqo-hero-surface relative pt-28 sm:pt-36 pb-20">
          <div
            aria-hidden="true"
            className="editorial-grid-pattern pointer-events-none absolute inset-0 opacity-40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[640px] opacity-25 mix-blend-screen"
            style={{
              backgroundImage: "url('/assets/editorial-planet.webp')",
              backgroundPosition: 'center 70%',
              backgroundSize: 'cover',
              maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.85) 0%, transparent 92%)',
              WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.85) 0%, transparent 92%)',
            }}
          />

          <div className="pointer-events-none mx-auto max-w-[1380px] relative px-4 sm:px-8">
            <div className="hidden lg:block absolute -left-2 top-6 -rotate-6 animate-hero-float rounded-2xl border border-gold-light/25 bg-charcoal/80 p-4 text-white shadow-2xl backdrop-blur-md w-56">
              <div className="flex items-center justify-between text-[11px] font-semibold text-gold-light uppercase tracking-wider">
                <span>{t('Contract Template', 'نموذج التعاقد')}</span>
                <FileSignature size={14} />
              </div>
              <p className="mt-2 font-display text-3xl font-bold tracking-tight">
                {t('10 Articles', '١٠ بنود')}
              </p>
              <p className="mt-1 text-xs text-neutral-300">
                {t('Scope, IP, ethics & governance', 'نطاق العمل والملكية والأخلاقيات')}
              </p>
            </div>

            <div className="hidden lg:block absolute -right-2 top-8 rotate-6 animate-hero-float-delayed rounded-2xl border border-gold-light/25 bg-charcoal/80 p-4 text-white shadow-2xl backdrop-blur-md w-60">
              <div className="flex items-center justify-between text-[11px] font-semibold text-gold-light uppercase tracking-wider">
                <span>{t('Governing Law', 'القانون المطبق')}</span>
                <Scale size={14} />
              </div>
              <p className="mt-2 font-display text-2xl font-bold tracking-tight">
                {t('Egyptian Law', 'القانون المصري')}
              </p>
              <p className="mt-1 text-xs text-neutral-300">
                {t('Agency, Influencer & Client', 'الوكالة والمؤثر والعميل')}
              </p>
            </div>

            <div className="pointer-events-auto relative z-10 mx-auto max-w-[880px] text-center">
              <a
                href={lh('/')}
                onClick={(e) => onNavigate('/', e)}
                className="btn-hover inline-flex items-center gap-2 rounded-full border border-gold-light/30 bg-charcoal/75 px-4 py-1.5 text-xs font-semibold text-neutral-200 shadow-lg backdrop-blur-md hover:border-gold-light hover:text-white"
              >
                <ArrowLeft size={13} />
                {t('Back to Home', 'العودة للرئيسية')}
              </a>

              <h1 className="mt-6 font-display text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                {t(
                  'Proposed Influencer–Advertising Agency Collaboration Agreement',
                  'مقترح لعقد تعاون بين الإنفلونسر والوكالة الإعلانية'
                )}
              </h1>

              <p className="mx-auto mt-5 max-w-[60ch] text-base leading-relaxed text-neutral-200 sm:text-lg">
                {t(
                  'A professional contractual framework defining rights, deliverables, intellectual property, confidentiality, and ethical standards.',
                  'إطار تعاقدي مهني يحدد الحقوق ونطاق العمل وحقوق الملكية الفكرية والسرية والالتزامات الأخلاقية.'
                )}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={lh('/#join')}
                  onClick={(e) => onNavigate('/#join', e)}
                  className="group btn-hover inline-flex h-[51px] items-center gap-2 rounded-full border border-transparent bg-gradient-to-br from-[#e8b948] via-[#d49a2a] to-[#9e6b14] px-7 text-sm font-bold text-charcoal shadow-gold-glow hover:border-gold-light hover:from-[#1a1a1a] hover:via-[#1a1a1a] hover:to-[#1a1a1a] hover:text-gold-light"
                >
                  <span>{t('Join Influencer Hub', 'انضم إلى Influencer Hub')}</span>
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href={lh('/terms/')}
                  onClick={(e) => onNavigate('/terms/', e)}
                  className="btn-hover inline-flex h-[51px] items-center gap-2 rounded-full border border-white/60 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur-md hover:border-white hover:bg-white hover:text-charcoal"
                >
                  {t('Terms & Conditions', 'الشروط والأحكام')}
                </a>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[140px]"
            style={{
              backgroundImage: 'linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #ffffff 100%)',
            }}
          />
        </div>
      </section>

      {/* Contracting Parties */}
      <section className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6">
        <div className="relative overflow-hidden rounded-[32px] border border-[#eae4d7] bg-[#faf9f6] p-8 sm:p-12 shadow-bento">
          <div aria-hidden="true" className="editorial-dot-pattern pointer-events-none absolute inset-0 opacity-45" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-charcoal px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-light">
              <Users size={13} />
              {t('Contracting Parties', 'أطراف التعاقد')}
            </span>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {parties.map((party) => (
                <div
                  key={party.titleEn}
                  className="rounded-2xl border border-[#eae4d7] bg-white p-6 shadow-sm"
                >
                  <h2 className="font-display text-lg font-semibold text-charcoal">
                    {t(party.titleEn, party.titleAr)}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-700">
                    {t(party.textEn, party.textAr)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Articles 1 - 10 */}
      <section className="mx-auto max-w-[1240px] px-4 pt-2 pb-12 sm:px-6 space-y-6">
        {articles.map((article, idx) => (
          <article
            key={article.titleEn}
            className="relative overflow-hidden rounded-[32px] border border-[#eae4d7] bg-white p-7 sm:p-9 shadow-bento"
          >
            <div aria-hidden="true" className="editorial-grid-pattern pointer-events-none absolute inset-0 opacity-25" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold-metallic font-display text-sm font-bold text-charcoal">
                  {idx + 1}
                </span>
                <h2 className="font-display text-xl font-semibold text-charcoal sm:text-2xl">
                  {t(article.titleEn, article.titleAr)}
                </h2>
              </div>
              {'introEn' in article && article.introEn && !isArabic && (
                <p className="mt-3 text-sm font-medium text-gold-ink">{article.introEn}</p>
              )}
              <ul className="mt-4 space-y-2 ps-5 list-disc text-sm leading-relaxed text-neutral-700 sm:text-base">
                {(isArabic ? article.bulletsAr : article.bulletsEn).map((bullet, bIdx) => (
                  <li key={bIdx}>{bullet}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      {/* Signatures & Legal Note */}
      <section className="mx-auto max-w-[1240px] px-4 pt-2 pb-20 sm:px-6 space-y-6">
        <div className="rounded-[32px] border border-[#eae4d7] bg-[#faf9f6] p-8 sm:p-10 shadow-bento">
          <h2 className="font-display text-2xl font-semibold text-charcoal">
            {t('Signatures', 'التوقيع')}
          </h2>
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {signatureParties.map((sig) => (
              <div
                key={sig.en}
                className="min-w-0 rounded-2xl border border-dashed border-gold/50 bg-white p-5 space-y-2.5 text-sm text-charcoal"
              >
                <p className="font-display font-semibold">{t(sig.en, sig.ar)}</p>
                <p className="overflow-hidden whitespace-nowrap font-mono text-xs text-neutral-600">
                  {t('Name: ....................................', 'الاسم: ................')}
                </p>
                <p className="overflow-hidden whitespace-nowrap font-mono text-xs text-neutral-600">
                  {t('Signature: .................................', 'التوقيع: ..............')}
                </p>
                <p className="overflow-hidden whitespace-nowrap font-mono text-xs text-neutral-600">
                  {t('Date: .......................................', 'التاريخ: ..............')}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 rounded-2xl border border-[#eae4d7] bg-white p-4 text-xs leading-relaxed text-neutral-600">
            {t(
              'Note: This is a proposed contractual template for professional collaboration. It should be reviewed by a qualified Egyptian legal professional before execution, particularly regarding intellectual property licensing, exclusivity, advertising disclosure, liability, termination, and payment obligations.',
              'ملحوظة: يُعد هذا النموذج مقترحًا استرشاديًا لعقد تعاون مهني، ويُنصح بمراجعته من قِبل متخصص قانوني مؤهل في القانون المصري قبل التوقيع عليه، لا سيما فيما يتعلق بترخيص حقوق الملكية الفكرية، والحصرية، والإفصاح عن الإعلانات المدفوعة، والمسؤولية القانونية، وإنهاء التعاقد، والالتزامات المالية وسداد المستحقات.'
            )}
          </p>
        </div>
      </section>
    </div>
  );
}
