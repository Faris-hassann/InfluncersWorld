import { hubs } from '../content/platform';
import { joinRoles } from '../content/join';
import type { Text } from '../content/text';
import { useLanguage } from '../lib/language';
import { Link } from '../lib/navigation';
import { Logo } from './Header';
import { founderSocials, platformSocials } from './icons';
import { Container } from './ui';

const columns: { title: Text; links: { href: string; label: Text }[] }[] = [
  {
    title: { en: 'Join', ar: 'انضم إلينا' },
    links: joinRoles.map((role) => ({ href: role.href, label: role.name })),
  },
  {
    title: { en: 'What we offer', ar: 'ماذا نقدم' },
    links: hubs.map((hub) => ({ href: hub.href, label: hub.name })),
  },
  {
    title: { en: 'Read and watch', ar: 'اقرأ وشاهد' },
    links: [
      { href: '/articles/', label: { en: 'Articles', ar: 'المقالات' } },
      { href: '/news/', label: { en: 'News', ar: 'الأخبار' } },
      { href: '/books/', label: { en: 'Books', ar: 'الكتب' } },
      { href: '/research/', label: { en: 'Research', ar: 'الأبحاث' } },
      { href: '/podcasts/', label: { en: 'Podcast', ar: 'البودكاست' } },
      { href: '/events/', label: { en: 'Events', ar: 'الفعاليات' } },
      { href: '/media-center/', label: { en: 'Media center', ar: 'المركز الإعلامي' } },
    ],
  },
  {
    title: { en: 'About', ar: 'عن المنصة' },
    links: [
      { href: '/about/', label: { en: 'About us', ar: 'من نحن' } },
      { href: '/founder/', label: { en: 'Dr. Germien Amer', ar: 'د. جرمين عامر' } },
      { href: '/for-brands/', label: { en: 'For brands', ar: 'للعلامات التجارية' } },
      { href: '/contact/', label: { en: 'Contact', ar: 'تواصل معنا' } },
      { href: '/code-of-conduct/', label: { en: 'Code of conduct', ar: 'ميثاق الشرف' } },
      { href: '/collaboration-agreement/', label: { en: 'Contract template', ar: 'نموذج عقد التعاون' } },
      { href: '/terms/', label: { en: 'Terms', ar: 'الشروط والأحكام' } },
      { href: '/privacy-policy/', label: { en: 'Privacy', ar: 'سياسة الخصوصية' } },
    ],
  },
];

export function SocialLinks({ owner }: { owner: 'platform' | 'founder' }) {
  const { t } = useLanguage();
  const name = owner === 'platform' ? t('Influencer Planet', 'كوكب المؤثرين') : t('Dr. Germien Amer', 'د. جرمين عامر');
  return (
    <ul className="flex flex-wrap gap-2">
      {(owner === 'platform' ? platformSocials : founderSocials).map(({ name: network, href, icon: Icon }) => (
        <li key={network}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={t(`${name} on ${network}`, `${name} على ${network}`)}
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-ink transition-colors duration-300 hover:border-gold hover:bg-ink hover:text-gold-light"
          >
            <Icon className="h-4 w-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  const { t, tx } = useLanguage();
  return (
    <footer className="border-t border-line bg-mist pb-10 pt-16">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_3fr]">
          <div>
            <Link href="/" className="inline-block" aria-label={t('Influencer Planet, home page', 'كوكب المؤثرين، الصفحة الرئيسية')}>
              <Logo withName />
            </Link>
            <p className="mt-5">
              <a href="mailto:info@influencersplanet.com" className="text-link">
                info@influencersplanet.com
              </a>
            </p>
            <div className="mt-4">
              <SocialLinks owner="platform" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {columns.map((column) => (
              <nav key={column.title.en} aria-label={tx(column.title)}>
                <p className="font-display font-semibold text-gold-ink">{tx(column.title)}</p>
                <ul className="mt-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="inline-block py-1.5 text-[15px] text-ink-soft transition-colors duration-300 hover:text-gold-ink">
                        {tx(link.label)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <p className="mt-14 border-t border-line pt-6 text-sm text-ink-soft">
          {t('© 2026 Influencer Planet, Dr. Germien Amer. All rights reserved.', '© ٢٠٢٦ كوكب المؤثرين، د. جرمين عامر. جميع الحقوق محفوظة.')}
        </p>
      </Container>
    </footer>
  );
}
