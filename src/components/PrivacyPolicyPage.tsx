import { Lock } from 'lucide-react';
import { applicationPrivacy, PRIVACY_UPDATED } from '../content/privacy';
import { dateLabel } from '../lib/editions';
import { useLanguage } from '../lib/language';

const sections = [
  {
    titleEn: '1. Information We Collect',
    titleAr: '١. المعلومات التي نجمعها',
    bodyEn:
      'When you submit an influencer membership application, brand inquiry, or contact form on Influencer Planet, we collect only the details you voluntarily provide—such as your name, email address, phone number, social media profile links, content category, and inquiry notes. With each application we also record that you accepted this policy, and the date.',
    bodyAr:
      'عند تقديم طلب عضوية مؤثر أو استفسار للعلامات التجارية أو نموذج تواصل على كوكب المؤثرين، نجمع فقط البيانات التي تقدمها طوعاً مثل الاسم، البريد الإلكتروني، رقم الهاتف، روابط الحسابات، مجال المحتوى، وتفاصيل الاستفسار. ونسجل مع كل طلب موافقتك على هذه السياسة وتاريخها.',
  },
  {
    titleEn: '2. How We Use Your Information',
    titleAr: '٢. كيف نستخدم بياناتك',
    bodyEn:
      'We use your information strictly to review membership applications, respond to brand and media inquiries, coordinate training or consultancy programs, and share platform updates you have opted into. We never sell or rent your personal data to third parties.',
    bodyAr:
      'نستخدم بياناتك حصرياً لمراجعة طلبات العضوية، والرد على استفسارات العلامات التجارية والإعلام، وتنسيق برامج التدريب أو الاستشارات، وإرسال التحديثات التي اشتركت بها. نحن لا نبيع أو نؤجر بياناتك الشخصية لأي طرف ثالث.',
  },
  {
    titleEn: '3. Your Consent',
    titleAr: '٣. موافقتك',
    bodyEn:
      'Membership and hub applications are sent only after you tick a box to accept this policy and consent to the processing of your data. The box is never ticked for you. A parent or legal guardian must apply and consent for anyone under 18.',
    bodyAr:
      'لا تُرسل طلبات العضوية والمراكز إلا بعد أن تضع بنفسك علامة الموافقة على هذه السياسة وعلى معالجة بياناتك، ولا نحدد هذا الخيار نيابةً عنك. ويجب أن يتولى ولي الأمر أو الممثل القانوني التقديم والموافقة لمن هم دون ١٨ عاماً.',
  },
  {
    titleEn: '4. Who Can Access Applications and Introduction Videos',
    titleAr: '٤. من يطّلع على الطلبات والفيديوهات التعريفية',
    bodyEn: applicationPrivacy.access.en,
    bodyAr: applicationPrivacy.access.ar,
  },
  {
    titleEn: '5. Introduction Videos and Promotion',
    titleAr: '٥. الفيديوهات التعريفية والترويج',
    bodyEn: applicationPrivacy.video.en,
    bodyAr: applicationPrivacy.video.ar,
  },
  {
    titleEn: '6. How Long We Keep Your Data',
    titleAr: '٦. مدة الاحتفاظ ببياناتك',
    bodyEn: `${applicationPrivacy.rejected.en} ${applicationPrivacy.members.en}`,
    bodyAr: `${applicationPrivacy.rejected.ar} ${applicationPrivacy.members.ar}`,
  },
  {
    titleEn: '7. Data Protection',
    titleAr: '٧. حماية البيانات',
    bodyEn: 'All form submissions are transmitted over HTTPS encryption and stored securely with restricted administrative access.',
    bodyAr: 'تُرسل جميع النماذج عبر اتصال مشفر HTTPS وتُحفظ بشكل آمن مع صلاحيات وصول إدارية مقيدة.',
  },
  {
    titleEn: '8. Visit Statistics',
    titleAr: '٨. إحصاءات الزيارات',
    bodyEn:
      'We use Vercel Web Analytics to understand how the website is used: which pages are opened, the site a visit came from, the country, the type of device and browser, and actions such as sending a form. These statistics are anonymous and do not use cookies, and never include your name, contact details or message. When a form is sent, only the type of request is counted.',
    bodyAr:
      'نستخدم خدمة Vercel Web Analytics لفهم كيفية استخدام الموقع: الصفحات التي تُفتح، والموقع الذي جاءت منه الزيارة، والدولة، ونوع الجهاز والمتصفح، وإجراءات مثل إرسال نموذج. هذه الإحصاءات مجهولة الهوية ولا تستخدم ملفات تعريف الارتباط (الكوكيز)، ولا تتضمن اسمك أو بيانات التواصل معك أو رسالتك. وعند إرسال نموذج، لا يُحتسب سوى نوع الطلب.',
  },
  {
    titleEn: '9. Your Rights & Contact',
    titleAr: '٩. حقوقك والتواصل معنا',
    bodyEn: applicationPrivacy.rights.en,
    bodyAr: applicationPrivacy.rights.ar,
  },
];

export function PrivacyPolicyPage() {
  const { isArabic, t } = useLanguage();

  return (
    <div className="bg-white">
      <section className="relative -mt-20 overflow-hidden bg-white">
        <div className="marqo-hero-surface relative pt-28 sm:pt-36 pb-20 sm:pb-24">
          <div className="relative z-10 mx-auto max-w-[840px] px-4 sm:px-6 text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-light/30 bg-charcoal/75 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-light backdrop-blur-md">
              <Lock size={13} />
              {t('Privacy & Data Protection', 'الخصوصية وحماية البيانات')}
            </p>
            <h1 className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              {t('Privacy Policy', 'سياسة الخصوصية')}
            </h1>
            <p className="mx-auto mt-4 max-w-[56ch] text-base leading-relaxed text-neutral-200">
              {t(
                'Clear, straightforward information on how Influencer Planet handles and protects your data.',
                'معلومات واضحة ومباشرة حول كيفية تعامل منصة كوكب المؤثرين مع بياناتك وحمايتها.'
              )}
            </p>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[96px]"
            style={{
              backgroundImage: 'linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #ffffff 100%)',
            }}
          />
        </div>
      </section>

      <section className="mx-auto max-w-[860px] px-4 py-12 sm:px-6 sm:py-16">
        <div className="space-y-6 rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-7 sm:p-10 shadow-bento">
          {sections.map((sec) => (
            <div key={sec.titleEn} className="border-b border-[#eae4d7] pb-6 last:border-b-0 last:pb-0">
              <h2 className="font-display text-xl font-semibold text-charcoal">
                {t(sec.titleEn, sec.titleAr)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-700 sm:text-base">
                {t(sec.bodyEn, sec.bodyAr)}
              </p>
            </div>
          ))}
          <div className="pt-2 text-xs text-neutral-600">
            <p className="mb-2">
              {t('Last updated: ', 'آخر تحديث: ')}
              <time dateTime={PRIVACY_UPDATED}>{dateLabel(PRIVACY_UPDATED, isArabic)}</time>
            </p>
            {t('Questions? Email ', 'لأي استفسار تواصل عبر ')}
            <a href="mailto:info@influencer-planet.com" className="font-bold text-gold-ink underline">
              info@influencer-planet.com
            </a>
            .
          </div>
        </div>
      </section>
    </div>
  );
}
