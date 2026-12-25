import { useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FileSignature,
  Gavel,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../lib/language';

export const charterTabs = [
  {
    id: 'principles',
    labelEn: 'First: General Principles',
    labelAr: 'أولًا: المبادئ العامة',
    shortEn: '1. General Principles',
    shortAr: '١. المبادئ العامة',
    icon: ShieldCheck,
    descEn: 'The proposed Professional and Ethical Code of Conduct is based on five fundamental principles:',
    descAr: 'يقوم ميثاق الشرف المهني والأخلاقي المقترح على خمسة مبادئ عامة، وهي:',
    items: [
      {
        titleEn: 'Credibility',
        titleAr: 'المصداقية',
        textEn: 'A firm commitment to refraining from publishing or promoting misleading or false information, or rumors from unverified sources.',
        textAr: 'الالتزام التام بعدم النشر أو الترويج لمعلومات مضللة أو زائفة أو شائعات غير مؤكدة المصدر.',
      },
      {
        titleEn: 'Transparency',
        titleAr: 'الشفافية',
        textEn: 'Clearly disclosing any sponsored content, paid promotions, or commercial partnerships with brands.',
        textAr: 'الإفصاح بوضوح عن أي محتوى ترويجي أو شراكة مدفوعة الأجر مع العلامات التجارية.',
      },
      {
        titleEn: 'Respect',
        titleAr: 'الاحترام',
        textEn: 'Treating audiences with respect and refraining from using offensive language or content that involves any form of discrimination.',
        textAr: 'الالتزام باحترام الجمهور، وعدم استخدام لغة أو محتوى مسيء أو يتضمن أي نوع من التمييز.',
      },
      {
        titleEn: 'Responsibility',
        titleAr: 'المسؤولية',
        textEn: 'Recognizing the impact of media messages directed at audiences, particularly younger age groups.',
        textAr: 'الوعي بتأثير الرسائل الإعلامية الموجّهة للجمهور، وخاصةً الفئات العمرية الأصغر سنًا.',
      },
      {
        titleEn: 'Legal Compliance',
        titleAr: 'التوافق مع القوانين',
        textEn: 'Complying with all Egyptian laws and regulations governing advertising and digital marketing, consumer protection, and intellectual property rights.',
        textAr: 'الالتزام بجميع القوانين المصرية المنظمة للإعلان والتسويق الرقمي، وقوانين حماية المستهلك وحقوق الملكية الفكرية.',
      },
    ],
  },
  {
    id: 'professional',
    labelEn: 'Second: Professional Commitments',
    labelAr: 'ثانيًا: الالتزام المهني',
    shortEn: '2. Professional',
    shortAr: '٢. الالتزام المهني',
    icon: CheckCircle2,
    descEn: 'Influencer and content creators shall adhere to four professional standards:',
    descAr: 'يلتزم المؤثرون وصُنّاع المحتوى بأربعة أسس مهنية، وهي:',
    items: [
      {
        titleEn: 'Timely Delivery',
        titleAr: 'الالتزام بالمواعيد',
        textEn: 'Delivering content within the deadlines agreed upon with the advertiser or marketing agency.',
        textAr: 'الالتزام بتسليم المحتوى في المواعيد المتفق عليها مع الجهة المعلِنة أو الوكالة التسويقية.',
      },
      {
        titleEn: 'Creative & Technical Quality',
        titleAr: 'جودة المحتوى',
        textEn: 'Maintaining the agreed-upon content quality in terms of creativity and technical standards.',
        textAr: 'الالتزام بجودة المحتوى المتفق عليها من حيث الإبداع والدقة الفنية.',
      },
      {
        titleEn: 'Lawful & Ethical Collaborations',
        titleAr: 'التوافق القيمي والقانوني',
        textEn: 'Refraining from collaborating with entities or promoting products that violate applicable laws or societal values.',
        textAr: 'الامتناع عن التعاون مع جهات أو منتجات مخالفة للقوانين أو القيم المجتمعية.',
      },
      {
        titleEn: 'Campaign Confidentiality',
        titleAr: 'حفظ أسرار الحملات',
        textEn: 'Maintaining the confidentiality of advertising campaigns and refraining from disclosing campaign-related information before or after publication without prior authorization.',
        textAr: 'الحفاظ على سرية الحملات الإعلانية وعدم إفشاء معلوماتها قبل النشر أو بعده دون إذن مسبق.',
      },
    ],
  },
  {
    id: 'ethical',
    labelEn: 'Third: Ethical Commitments',
    labelAr: 'ثالثًا: الالتزام الأخلاقي',
    shortEn: '3. Ethical',
    shortAr: '٣. الالتزام الأخلاقي',
    icon: Scale,
    descEn: 'Influencer and content creators shall adhere to four ethical standards:',
    descAr: 'يلتزم المؤثرون وصُنّاع المحتوى بأربعة أسس أخلاقية، وهي:',
    items: [
      {
        titleEn: 'Public Safety & Cyber Protection',
        titleAr: 'السلامة العامة والأمن السيبراني',
        textEn: 'Refraining from promoting products or services that may pose a threat to public health, public safety, cybersecurity, or the ethical values of society.',
        textAr: 'عدم الترويج لمنتجات أو خدمات قد تضر بالصحة أو الأمن العام أو الأمن السيبراني أو القيم الأخلاقية للمجتمع.',
      },
      {
        titleEn: 'No Misleading Claims',
        titleAr: 'تجنب التضليل والمبالغة',
        textEn: 'Avoiding misleading audiences through exaggerations or unsubstantiated claims.',
        textAr: 'الامتناع عن تضليل الجمهور من خلال المبالغات أو الادعاءات غير المثبتة.',
      },
      {
        titleEn: 'Neutrality & Objectivity',
        titleAr: 'الحيادية والموضوعية',
        textEn: 'Maintaining neutrality and clearly distinguishing personal opinions from paid content, while ensuring objectivity when presenting media messages and promotional material.',
        textAr: 'الحيادية والفصل بين الرأي الشخصي والمحتوى المدفوع، مع الحفاظ على الموضوعية عند تناول الرسالة الإعلامية والترويجية.',
      },
      {
        titleEn: 'Fair Competition & No Conflicts',
        titleAr: 'عدم الإساءة وتضارب المصالح',
        textEn: 'Refraining from insulting, defaming, or making disparaging statements about competitors or other brands, even after the expiration of a contractual agreement. They must also avoid conflicts of interest with other concurrent marketing campaigns.',
        textAr: 'الالتزام بعدم الإساءة أو التشهير بالمنافسين أو العلامات التجارية الأخرى حتى بعد انتهاء مدة العقد. وتجنّب تضارب المصالح مع حملات تسويقية أخرى متزامنة.',
      },
    ],
  },
  {
    id: 'accountability',
    labelEn: 'Fourth: Accountability Mechanism',
    labelAr: 'رابعًا: آلية المساءلة',
    shortEn: '4. Accountability',
    shortAr: '٤. المساءلة',
    icon: Gavel,
    descEn: 'Accountability and enforcement framework:',
    descAr: 'آلية المساءلة والإجراءات التعاقدية:',
    items: [
      {
        titleEn: 'Legal & Contractual Remedies',
        titleAr: 'الإجراءات القانونية والتعاقدية',
        textEn: 'In the event of a violation of this proposed Code, the advertising agency or brand shall have the right to take the necessary legal or contractual measures, including contract termination or seeking compensation for damages, where applicable.',
        textAr: 'في حال مخالفة هذا الميثاق المقترح، يحق للوكالة الإعلانية أو العلامة التجارية اتخاذ الإجراءات القانونية أو التعاقدية اللازمة، بما في ذلك فسخ العقد أو المطالبة بالتعويضات.',
      },
    ],
  },
  {
    id: 'declaration',
    labelEn: 'Fifth: Declaration and Acknowledgment',
    labelAr: 'خامسًا: الإقرار',
    shortEn: '5. Declaration',
    shortAr: '٥. الإقرار',
    icon: FileSignature,
    descEn: 'Proposed Wording of the Declaration',
    descAr: 'مقترح لشكل وصياغة الإقرار',
    items: [
      {
        titleEn: 'Acknowledgment Statement',
        titleAr: 'نص الإقرار المقترح',
        textEn: 'I/We, the undersigned, (Name of Influencer/Content Creator), hereby acknowledge that I/we have read and understood this Code of Conduct and agree to comply with all its provisions. I/We further acknowledge that any breach of its provisions may result in the appropriate legal or administrative measures.',
        textAr: 'أُقرّ أنا/نحن، (اسم المؤثر/صانع المحتوى)، بالاطلاع على هذا الميثاق وفهمه والالتزام بجميع بنوده، علمًا بأن أي إخلال بأيٍّ منها قد يترتب عليه إجراءات قانونية أو إدارية.',
      },
    ],
    signatureEn: 'Signature: ____________________   |   Name: ____________________   |   Date: _______ / ____ / _____',
    signatureAr: 'التوقيع: ____________________   |   الاسم: ____________________   |   التاريخ: _______ / ____ / _____',
    noteAr: 'ملحوظة: يُعد هذا النموذج مقترحًا استرشاديًا لعقد تعاون مهني، ويُنصح بمراجعته من قِبل متخصص قانوني مؤهل في القانون المصري قبل التوقيع عليه، لا سيما فيما يتعلق بترخيص حقوق الملكية الفكرية، والحصرية، والإفصاح عن الإعلانات المدفوعة، والمسؤولية القانونية، وإنهاء التعاقد، والالتزامات المالية وسداد المستحقات.',
  },
] as const;

export function CodeOfConductSection({
  onNavigate,
}: {
  onNavigate?: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const [activeTab, setActiveTab] = useState<(typeof charterTabs)[number]['id']>('principles');
  const { isArabic, t, lh } = useLanguage();
  const current = charterTabs.find((tab) => tab.id === activeTab) ?? charterTabs[0];
  const Icon = current.icon;

  return (
    <section id="code-of-conduct" className="relative bg-[#faf9f6] py-20 sm:py-24 border-t border-[#eae4d7] overflow-hidden">
      <div aria-hidden="true" className="editorial-dot-pattern pointer-events-none absolute inset-0 opacity-45" />
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-ink">
              <Sparkles size={13} />
              {t('Ethical & Responsible Influence', 'التأثير مسؤولية.. والمصداقية أساس النفوذ')}
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] text-charcoal sm:text-5xl">
              {t(
                'Code of Conduct for Influencer and Content Creators',
                'ميثاق الشرف المهني والأخلاقي للمؤثرين وصُنّاع المحتوى'
              )}{' '}
              <span className="inline-block whitespace-nowrap rounded-full bg-gold-metallic px-3.5 py-1 align-middle text-sm font-bold tracking-normal text-charcoal">
                {t('Proposed', 'مقترح')}
              </span>
            </h2>
            <p className="mt-3 font-display text-base font-medium text-gold-ink sm:text-lg">
              {t(
                'Promoting Responsible Influence, Professional Integrity, and Ethical Digital Communication.',
                'نحو تعزيز التأثير المسؤول، والنزاهة المهنية، والتواصل الرقمي الأخلاقي.'
              )}
            </p>
          </div>

          <div className="lg:col-span-5 space-y-3 text-sm leading-relaxed text-neutral-600">
            <p>
              {t(
                'In recognition of the influential role played by influencers and content creators in shaping digital public opinion and promoting digital literacy among millions of followers, and in pursuit of the highest standards of integrity, credibility, and transparency in their collaborations with brands, Influencer Planet presents a proposed Professional and Ethical Code of Conduct following an in-depth review of several international media codes of ethics and professional conduct.',
                'انطلاقًا من الدور المؤثر للمؤثرين وصُنّاع المحتوى في تشكيل الرأي العام الرقمي وتعزيز الثقافة الرقمية لملايين المتابعين، وحرصًا على ضمان أعلى معايير النزاهة والمصداقية والشفافية في التعاون مع العلامات التجارية، يُقدّم كوكب المؤثرين مقترحًا لميثاق شرف مهني وأخلاقي للمؤثرين وصُنّاع المحتوى، وذلك عقب دراسة دقيقة لعدد من مواثيق الشرف الإعلامية الدولية.'
              )}
            </p>
            <p className="font-medium text-charcoal">
              {t(
                'Designed as a professional and ethical reference framework to be adopted by influencers, content creators, and media organizations in all their media-related activities.',
                'صُمّم هذا الميثاق المقترح ليكون مرجعًا مهنيًا وأخلاقيًا يلتزم به المؤثرون وصُنّاع المحتوى والمؤسسات الإعلامية في جميع أنشطتهم الإعلامية.'
              )}
            </p>
          </div>
        </div>

        {/* Interactive 5-Part Charter Explorer */}
        <div className="mt-10 rounded-[32px] border border-[#eae4d7] bg-white p-6 sm:p-8 shadow-bento">
          <div
            className="flex flex-wrap gap-2 border-b border-[#efe9dc] pb-5"
            role="tablist"
            aria-label={t('Code of Conduct Sections', 'أقسام ميثاق الشرف')}
          >
            {charterTabs.map((tab) => {
              const TabIcon = tab.icon;
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                    selected
                      ? 'bg-charcoal text-white shadow-sm'
                      : 'bg-[#faf8f3] text-neutral-700 hover:bg-[#efe9dc]'
                  }`}
                >
                  <TabIcon size={14} className={selected ? 'text-gold-light' : 'text-gold-dark'} />
                  <span>{t(tab.shortEn, tab.shortAr)}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-charcoal text-gold-light">
                <Icon size={18} />
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-charcoal">
                  {t(current.labelEn, current.labelAr)}
                </h3>
                <p className="text-sm text-neutral-600">{t(current.descEn, current.descAr)}</p>
              </div>
            </div>

            <div className={`mt-6 grid gap-4 ${current.items.length > 1 ? 'md:grid-cols-2' : ''}`}>
              {current.items.map((item, idx) => (
                <div
                  key={item.titleEn}
                  className="rounded-2xl border border-[#eae4d7] bg-[#faf9f6] p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold-metallic font-display text-xs font-bold text-charcoal">
                      {idx + 1}
                    </span>
                    <h4 className="font-display text-base font-semibold text-charcoal">
                      {t(item.titleEn, item.titleAr)}
                    </h4>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-700">
                    {t(item.textEn, item.textAr)}
                  </p>
                </div>
              ))}
            </div>

            {'signatureEn' in current && (
              <div className="mt-5 space-y-3">
                <div className="rounded-2xl border border-dashed border-gold/50 bg-[#faf6eb] p-4 font-mono text-xs text-charcoal">
                  {t(current.signatureEn, current.signatureAr)}
                </div>
                {isArabic && 'noteAr' in current && (
                  <p className="rounded-2xl border border-[#eae4d7] bg-white p-4 text-xs leading-relaxed text-neutral-600">
                    {current.noteAr}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Link to Full Code of Conduct Page */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#eae4d7] bg-white px-6 py-5 shadow-bento">
          <p className="text-sm font-medium text-neutral-700">
            {t(
              'Explore the full Code of Conduct reference framework, accountability mechanism, and declaration wording.',
              'استعرض النص الكامل لميثاق الشرف المهني والأخلاقي وآلية المساءلة وصيغة الإقرار.'
            )}
          </p>
          <a
            href={lh('/code-of-conduct/')}
            onClick={(e) => onNavigate?.('/code-of-conduct/', e)}
            className="btn-hover inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-xs font-bold text-white hover:bg-neutral-800"
          >
            {t('View Full Code of Conduct', 'عرض الميثاق الكامل')}
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
