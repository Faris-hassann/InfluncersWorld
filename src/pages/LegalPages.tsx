import { DocumentLayout } from '../components/blocks';
import { ButtonLink, Container, PageHeader } from '../components/ui';
import { articles, parties, signatureParties } from '../content/agreement';
import { charterSections } from '../content/charter';
import { privacySections } from '../content/privacy';
import { termsSections } from '../content/terms';
import { useLanguage } from '../lib/language';
import { Link } from '../lib/navigation';

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="list-disc space-y-2 ps-6 marker:text-gold">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function TermsPage() {
  const { isArabic, t } = useLanguage();
  const pick = <T,>(en: T, ar: T) => (isArabic ? ar : en);

  return (
    <>
      <PageHeader
        title={t('Terms and conditions of membership and use', 'شروط وقواعد الانضمام والاستخدام')}
        intro={t('Influence is a responsibility, not just fame.', 'التأثير مسؤولية، وليس مجرد شهرة.')}
      />
      <DocumentLayout
        contents={[
          { id: 'welcome', label: t('Welcome', 'مرحبًا بك') },
          // "Section One: Eligibility" -> keep the part that says what it is about.
          ...termsSections.map((section) => ({ id: section.id, label: t(section.titleEn, section.titleAr).replace(/^[^:]+:\s*/, '') })),
          { id: 'declaration', label: t('Membership declaration', 'إقرار الموافقة') },
        ]}
      >
        <section id="welcome" className="space-y-5">
          <h2 className="title-md">{t('Welcome to Influencer Planet', 'مرحبًا بك في كوكب المؤثرين')}</h2>
          <p>
            {t(
              'Joining Influencer Planet is more than simply creating a new account. It means becoming part of a professional community committed to responsible influence, meaningful content, credibility, audience respect, and strengthening professional connections between influencers, content creators, brands, and institutions.',
              'الانضمام إلى كوكب المؤثرين ليس مجرد تسجيل حساب جديد، بل هو انضمام إلى مجتمع مهني متخصص يؤمن بالتأثير المسؤول، والمحتوى الهادف، والمصداقية، واحترام الجمهور، وتعزيز التواصل المهني بين المؤثرين وصناع المحتوى والعلامات التجارية والمؤسسات.'
            )}
          </p>
          <p>
            {t(
              'This document establishes the membership requirements and platform usage rules, defining the rights and responsibilities of all parties to protect the credibility, integrity, and sustainability of the Influencer Planet community.',
              'تهدف هذه الوثيقة إلى تنظيم شروط العضوية وقواعد استخدام المنصة، وتحديد حقوق والتزامات جميع الأطراف، بما يحافظ على مصداقية مجتمع كوكب المؤثرين واستدامته.'
            )}
          </p>
        </section>

        {termsSections.map((section) => (
          <section key={section.id} id={section.id} className="space-y-6">
            <h2 className="title-md">{t(section.titleEn, section.titleAr)}</h2>
            {section.introEn && <p>{t(section.introEn, section.introAr ?? section.introEn)}</p>}
            {section.blocks.map((block, index) => {
              const bullets = pick(block.bulletsEn, block.bulletsAr);
              const outro = pick(block.outroEn, block.outroAr);
              return (
                <div key={index} className="space-y-3">
                  {block.headingEn && <h3 className="pt-2 text-lg">{t(block.headingEn, block.headingAr ?? block.headingEn)}</h3>}
                  {(block.introEn || block.introAr) && <p>{t(block.introEn ?? '', block.introAr ?? '')}</p>}
                  {bullets && <Bullets items={bullets} />}
                  {outro?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              );
            })}
            {section.table && (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] border-collapse text-start">
                  <thead>
                    <tr>
                      {pick(section.table.headersEn, section.table.headersAr).map((header) => (
                        <th key={header} scope="col" className="border-b-2 border-ink py-3 pe-6 text-start font-semibold">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {pick(section.table.rowsEn, section.table.rowsAr).map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell) => (
                          <td key={cell} className="border-b border-line py-3 pe-6 align-top">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {pick(section.closingEn, section.closingAr)?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}

        <section id="declaration" className="space-y-5 rounded-3xl border border-line bg-mist p-6 sm:p-9">
          <h2 className="title-md">{t('Membership declaration and electronic consent', 'إقرار الموافقة على شروط الاشتراك والاستخدام')}</h2>
          <p>
            {t(
              'I confirm that I have read and understood Influencer Planet’s Membership and Usage Terms and agree to comply with them and with the platform’s Professional and Ethical Code of Conduct.',
              'أقر بأنني اطلعت على شروط وقواعد الانضمام إلى كوكب المؤثرين، وأوافق على الالتزام بها وبميثاق السلوك المهني والأخلاقي، وأتعهد بصحة البيانات والمعلومات التي أقدمها.'
            )}
          </p>
          <p>
            {t(
              'I undertake that all information and details I provide are accurate and truthful. I acknowledge that membership does not constitute professional accreditation, a guarantee of commercial or marketing results, or authorization to officially represent Influencer Planet without written permission.',
              'وأقر بأن قبولي عضواً في المنصة لا يمثل شهادة اعتماد مهني أو ضماناً لنتائج تجارية أو تسويقية، ولا يمنحني حق تمثيل المنصة دون تفويض رسمي.'
            )}
          </p>
          <Bullets
            items={pick(
              [
                'I agree to the Membership and Usage Terms & Conditions.',
                'I agree to comply with the Professional and Ethical Code of Conduct.',
                'I acknowledge the Privacy Policy and consent to the processing of my personal data for the purposes described therein.',
              ],
              [
                'أوافق على شروط وقواعد الاشتراك والاستخدام.',
                'أتعهد بالالتزام بميثاق السلوك المهني والأخلاقي.',
                'أقر بالاطلاع على سياسة الخصوصية والموافقة على معالجة بياناتي للأغراض الموضحة بها.',
              ]
            )}
          />
        </section>

        <section className="space-y-5">
          <h2 className="title-md">{t('The Influencer Planet commitment', 'رسالة كوكب المؤثرين')}</h2>
          <p>
            {t(
              'At Influencer Planet, we believe that the power of influence is measured not merely by the number of followers, but by credibility, content quality, the value of the message, and the positive impact we create in society. Together, we create a more conscious, credible, and responsible influence.',
              'نؤمن في كوكب المؤثرين بأن قوة التأثير لا تُقاس فقط بعدد المتابعين، وإنما بمدى المصداقية، وجودة المحتوى، وقيمة الرسالة، والأثر الذي نتركه في المجتمع. معاً.. نصنع تأثيراً أكثر وعياً ومصداقية ومسؤولية.'
            )}
          </p>
          <ButtonLink href="/join/">{t('Join the planet', 'انضم إلى الكوكب')}</ButtonLink>
        </section>
      </DocumentLayout>
    </>
  );
}

export function CodeOfConductPage() {
  const { isArabic, t } = useLanguage();
  return (
    <>
      <PageHeader
        title={t('Code of conduct for influencers and content creators', 'ميثاق الشرف المهني والأخلاقي للمؤثرين وصُنّاع المحتوى')}
        intro={t(
          'For responsible influence, professional integrity and ethical digital communication.',
          'نحو تعزيز التأثير المسؤول، والنزاهة المهنية، والتواصل الرقمي الأخلاقي.'
        )}
      />
      <DocumentLayout
        contents={[
          { id: 'preamble', label: t('Preamble', 'تمهيد') },
          ...charterSections.map((section) => ({ id: section.id, label: t(section.labelEn, section.labelAr).replace(/^[^:]+:\s*/, '') })),
        ]}
      >
        <section id="preamble" className="space-y-5">
          <h2 className="title-md">{t('Preamble', 'تمهيد')}</h2>
          <p>
            {t(
              'This code recognizes the influential role of influencers and content creators in shaping digital public opinion and promoting digital literacy among millions of followers. It pursues the highest standards of integrity, credibility, and transparency in their collaborations with brands.',
              'انطلاقا من الدور المؤثر للإنفلونسر وصُنّاع المحتوى في صناعة وتشكيل الرأي العام الديجيتال وتعزيز الثقافة الرقمية لملايين المتابعين، وحرصًا على ضمان أعلى معايير النزاهة والمصداقية والشفافية في التعاون مع العلامات التجارية،'
            )}
          </p>
          <p>
            {t(
              'Influencer Planet presents a proposed Professional and Ethical Code of Conduct for influencers and content creators, following an in-depth review of several international media codes of ethics and professional conduct.',
              'يُقدّم كوكب المؤثرين مقترحًا لميثاق شرف مهني وأخلاقي للإنفلونسر وصُنّاع المحتوى، وذلك عقب دراسة دقيقة لنماذج عدة من مواثيق الشرف الإعلامية الدولية.'
            )}
          </p>
          <p>
            {t(
              'This proposed Code has been designed to serve as a professional and ethical reference framework to be adopted by influencers, content creators, and media organizations in all their media-related activities.',
              'صُمّم الميثاق المقترح هذا ليكون مرجعًا مهنيًا وأخلاقيًا يلتزم به الإنفلونسر وصُنّاع المحتوى والمؤسسات الإعلامية في جميع أنشطتهم الإعلامية.'
            )}
          </p>
        </section>
        {charterSections.map((section) => (
          <section key={section.id} id={section.id}>
            <h2 className="title-md">{t(section.labelEn, section.labelAr)}</h2>
            <p className="mt-4">{t(section.descEn, section.descAr)}</p>
            <dl className="mt-6">
              {section.items.map((item) => (
                <div key={item.titleEn} className="border-t border-line py-5">
                  <dt className="text-lg font-semibold">{t(item.titleEn, item.titleAr)}</dt>
                  <dd className="mt-1.5">{t(item.textEn, item.textAr)}</dd>
                </div>
              ))}
            </dl>
            {'signatureEn' in section && <p className="mt-4 font-semibold">{t(section.signatureEn, section.signatureAr)}</p>}
            {isArabic && 'noteAr' in section && <p className="mt-4 text-ink-soft">{section.noteAr}</p>}
          </section>
        ))}
        <p>
          <Link href="/terms/" className="text-link">
            {t('Read the membership terms', 'اقرأ شروط العضوية')}
          </Link>
        </p>
      </DocumentLayout>
    </>
  );
}

export function AgreementPage() {
  const { isArabic, t } = useLanguage();
  return (
    <>
      <PageHeader
        title={t('Influencer and agency collaboration agreement', 'مقترح لعقد تعاون بين الإنفلونسر والوكالة الإعلانية')}
        intro={t(
          'A proposed contract that sets out rights, deliverables, intellectual property, confidentiality and ethical standards.',
          'إطار تعاقدي مهني يحدد الحقوق ونطاق العمل وحقوق الملكية الفكرية والسرية والالتزامات الأخلاقية.'
        )}
      />
      <DocumentLayout
        contents={[
          { id: 'parties', label: t('Parties', 'أطراف التعاقد') },
          ...articles.map((article, index) => ({ id: `article-${index + 1}`, label: t(article.titleEn, article.titleAr).replace(/^[^:]+:\s*/, '') })),
          { id: 'signatures', label: t('Signatures', 'التوقيع') },
        ]}
      >
        <p className="rounded-3xl border border-line bg-gold-pale p-6">
          {t(
            'Note: This is a proposed contractual template for professional collaboration. It should be reviewed by a qualified Egyptian legal professional before execution, particularly regarding intellectual property licensing, exclusivity, advertising disclosure, liability, termination, and payment obligations.',
            'ملحوظة: يُعد هذا النموذج مقترحًا استرشاديًا لعقد تعاون مهني، ويُنصح بمراجعته من قِبل متخصص قانوني مؤهل في القانون المصري قبل التوقيع عليه، لا سيما فيما يتعلق بترخيص حقوق الملكية الفكرية، والحصرية، والإفصاح عن الإعلانات المدفوعة، والمسؤولية القانونية، وإنهاء التعاقد، والالتزامات المالية وسداد المستحقات.'
          )}
        </p>
        <section id="parties" className="space-y-6">
          <h2 className="title-md">{t('Parties', 'أطراف التعاقد')}</h2>
          {parties.map((party) => (
            <div key={party.titleEn}>
              <h3 className="text-lg">{t(party.titleEn, party.titleAr)}</h3>
              <p className="mt-2">{t(party.textEn, party.textAr)}</p>
            </div>
          ))}
        </section>
        {articles.map((article, index) => (
          <section key={article.titleEn} id={`article-${index + 1}`} className="space-y-4">
            <h2 className="title-md">{t(article.titleEn, article.titleAr)}</h2>
            {'introEn' in article && !isArabic && <p>{article.introEn}</p>}
            <Bullets items={isArabic ? article.bulletsAr : article.bulletsEn} />
          </section>
        ))}
        <section id="signatures">
          <h2 className="title-md">{t('Signatures', 'التوقيع')}</h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-3">
            {signatureParties.map((party) => (
              <div key={party.en}>
                <h3 className="leading-snug">{t(party.en, party.ar)}</h3>
                {[t('Name', 'الاسم'), t('Signature', 'التوقيع'), t('Date', 'التاريخ')].map((label) => (
                  <p key={label} className="mt-9 border-t border-ink pt-1 text-sm">
                    {label}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>
      </DocumentLayout>
    </>
  );
}

export function PrivacyPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageHeader
        title={t('Privacy policy', 'سياسة الخصوصية')}
        intro={t('How Influencer Planet handles and protects your data.', 'كيف يتعامل كوكب المؤثرين مع بياناتك ويحميها.')}
      />
      <Container className="pb-24 pt-14">
        <div className="max-w-prose space-y-10 leading-[1.85]">
          {privacySections.map((section) => (
            <section key={section.titleEn}>
              <h2 className="title-md">{t(section.titleEn, section.titleAr)}</h2>
              <p className="mt-3">{t(section.bodyEn, section.bodyAr)}</p>
            </section>
          ))}
          <p>
            {t('Questions? Email ', 'لأي استفسار راسلنا على ')}
            <a href="mailto:info@influencersplanet.com" className="text-link">
              info@influencersplanet.com
            </a>
          </p>
        </div>
      </Container>
    </>
  );
}

export function NotFoundPage() {
  const { t } = useLanguage();
  return (
    <div className="pb-28">
      <PageHeader
        title={t('We could not find this page', 'لم نجد هذه الصفحة')}
        intro={t('The link may be old, or the page may have moved.', 'ربما يكون الرابط قديمًا أو نُقلت الصفحة.')}
      >
        <ButtonLink href="/">{t('Go to the home page', 'الصفحة الرئيسية')}</ButtonLink>
        <Link href="/articles/" className="text-link">
          {t('Browse the articles', 'تصفّح المقالات')}
        </Link>
      </PageHeader>
    </div>
  );
}
