import type { MouseEvent } from 'react';
import { ArrowLeft, Lock } from 'lucide-react';
import { useLanguage } from '../lib/language';

const sections = [
  {
    titleEn: '1. Information We Collect',
    titleAr: '١. المعلومات التي نجمعها',
    bodyEn:
      'When you submit an influencer membership application, brand inquiry, or contact form on Influencer Planet, we collect only the details you voluntarily provide—such as your name, email address, phone number, social media profile links, content category, and inquiry notes.',
    bodyAr:
      'عند تقديم طلب عضوية مؤثر أو استفسار للعلامات التجارية أو نموذج تواصل على كوكب المؤثرين، نجمع فقط البيانات التي تقدمها طوعاً مثل الاسم، البريد الإلكتروني، رقم الهاتف، روابط الحسابات، مجال المحتوى، وتفاصيل الاستفسار.',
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
    titleEn: '3. Data Protection & Retention',
    titleAr: '٣. حماية البيانات والاحتفاظ بها',
    bodyEn:
      'All form submissions are transmitted over HTTPS encryption and stored securely with restricted administrative access. We retain submitted data only as long as necessary to fulfill your request or comply with legal obligations.',
    bodyAr:
      'تُرسل جميع النماذج عبر اتصال مشفر HTTPS وتُحفظ بشكل آمن مع صلاحيات وصول إدارية مقيدة. نحتفظ بالبيانات فقط للمدة اللازمة لتنفيذ طلبك أو الامتثال للالتزامات القانونية.',
  },
  {
    titleEn: '4. Your Rights & Contact',
    titleAr: '٤. حقوقك والتواصل معنا',
    bodyEn:
      'You may request access to, correction of, or deletion of your personal information at any time by emailing info@influencersplanet.com or contact@influencersplanet.com.',
    bodyAr:
      'يحق لك في أي وقت طلب الاطلاع على بياناتك الشخصية أو تصحيحها أو حذفها عبر مراسلتنا على info@influencersplanet.com أو contact@influencersplanet.com.',
  },
];

export function PrivacyPolicyPage({
  onNavigate,
}: {
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { t, lh } = useLanguage();

  return (
    <div className="bg-white">
      <section className="relative -mt-20 overflow-hidden bg-white">
        <div className="marqo-hero-surface relative pt-28 sm:pt-36 xl:pt-40 pb-20 sm:pb-24">
          <div className="relative z-10 mx-auto max-w-[840px] px-4 sm:px-6 text-center">
            <div className="flex justify-center">
              <a
                href={lh('/')}
                onClick={(e) => onNavigate('/', e)}
                className="btn-hover inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-md hover:bg-white hover:text-charcoal"
              >
                <ArrowLeft size={13} className="rtl:rotate-180" />
                {t('Back to Home', 'العودة للرئيسية')}
              </a>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold-light/30 bg-charcoal/75 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-light backdrop-blur-md">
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
          <div className="pt-2 text-xs text-neutral-500">
            {t('Questions? Email ', 'لأي استفسار تواصل عبر ')}
            <a href="mailto:info@influencersplanet.com" className="font-bold text-gold-ink underline">
              info@influencersplanet.com
            </a>
            .
          </div>
        </div>
      </section>
    </div>
  );
}
