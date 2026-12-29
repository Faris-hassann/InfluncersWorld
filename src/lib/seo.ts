/**
 * Single source of truth for on-page SEO.
 *
 * Used by:
 *  - scripts/prerender.mjs (via the SSR bundle) to write static <head> tags,
 *    sitemap.xml and robots.txt for every route in both languages.
 *  - App.tsx on the client to keep the <head> in sync during SPA navigation.
 */
import books from '../content/books.json';
import { courseFaqs, courseHero, courseTopics } from '../content/course';
import { faqs, type Faq } from '../content/faqs';
import { founderBio, founderFaqs } from '../content/founder';
import { findTerm, glossary, glossaryIntro, glossaryPath } from '../content/glossary';
import { membershipFaqs } from '../content/membership';
import { excerpt, hasArabic, parseDetailPath, type ContentDetail } from './content';
import { cardHubs, type CardKind } from '../content/hubs';
import { findProgram, getHubData, isProgramPath, onHubData, programPath, type Program } from './hub-data';
import { resolveImageUrl } from './images';

export type Lang = 'en' | 'ar';
export const LANGS: Lang[] = ['en', 'ar'];

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://www.influencer-planet.com').replace(/\/+$/, '');
export const SITE_NAME_EN = 'Influencer Planet';
export const SITE_NAME_AR = 'كوكب المؤثرين';
/**
 * Other ways people type the name in a search. Published on every page as the
 * site's alternate names and keywords; visible text always says "Influencer Planet".
 */
const NAME_VARIANTS_EN = [
  'Influencers Planet',
  'Influencer Planets',
  'Influencers Planets',
  'Planet of Influencers',
  'Planet of Influencer',
  'Planet of the Influencers',
  'InfluencerPlanet',
];
const NAME_VARIANTS_AR = ['كوكب المؤثر', 'كوكب صناع التأثير', 'كوكب الإنفلونسرز', 'كوكب الانفلونسرز', 'كوكب الإنفلونسر'];
const NAME_VARIANTS = [...NAME_VARIANTS_EN, ...NAME_VARIANTS_AR];
export const CONTACT_EMAIL = 'info@influencer-planet.com';

// Social previews use the original JPGs (WebP is not rendered by every platform).
const DEFAULT_IMAGE = { url: '/assets/founder/germien-amer-portrait.jpg', width: 780, height: 984 };
const LOGO = '/assets/brand/icon-512.png';

// Canonical profile URLs (tracking parameters stripped) used for entity `sameAs`.
const FOUNDER_PROFILES = [
  'https://www.linkedin.com/in/germien-amer-459259109',
  'https://x.com/germienamer',
  'https://www.threads.com/@germienamer',
  'https://www.tiktok.com/@germien.amer',
  'https://www.youtube.com/@GermienAmer',
];
const PLATFORM_PROFILES = ['https://www.instagram.com/influencers_planet', 'https://www.youtube.com/@GermienAmer'];

type PageType = 'WebPage' | 'AboutPage' | 'ProfilePage' | 'CollectionPage';

export type RouteSeo = {
  /** Canonical, trailing-slash path without language prefix. */
  path: string;
  pageType: PageType;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  crumbEn: string;
  crumbAr: string;
  image?: { url: string; width?: number; height?: number };
  /** Set while an article or news item has no Arabic text: its /ar/ page points search engines to the English one. */
  englishOnly?: boolean;
};

/** Keyed by normalized path (no trailing slash, no language prefix). */
export const routeSeoMap: Record<string, RouteSeo> = {
  '/': {
    path: '/',
    pageType: 'WebPage',
    titleEn: 'Influencer Planet | The Planet of Middle East Influencers',
    titleAr: 'كوكب المؤثرين | منصة المؤثرين في الشرق الأوسط',
    descriptionEn:
      'Influencer Planet (كوكب المؤثرين) is the planet of influencers in the Middle East: influencer training, articles, books and community, founded by Dr. Germien Amer.',
    descriptionAr:
      'كوكب المؤثرين منصة عربية وإنجليزية للمؤثرين وصناع المحتوى في الشرق الأوسط: تدريب ومقالات وكتب وبودكاست ومجتمع مهني، أسستها د. جرمين عامر.',
    crumbEn: 'Home',
    crumbAr: 'الرئيسية',
  },
  '/about': {
    path: '/about/',
    pageType: 'AboutPage',
    titleEn: 'About Influencer Planet | Vision, Mission & Objectives',
    titleAr: 'من نحن | كوكب المؤثرين — الرؤية والرسالة والأهداف',
    descriptionEn:
      'Influencer Planet is an independent bilingual media, knowledge and professional development platform for digital influence. Read our vision, mission and objectives.',
    descriptionAr:
      'كوكب المؤثرين منصة إعلامية ومعرفية ومهنية مستقلة متخصصة في تطوير صناعة التأثير الرقمي واقتصاد صناع المحتوى. تعرّف على رؤيتنا ورسالتنا وأهدافنا.',
    crumbEn: 'About us',
    crumbAr: 'من نحن',
    image: { url: '/assets/about/aboutusMobile2.jpeg', width: 1280, height: 853 },
  },
  '/influencers': {
    path: '/influencers/',
    pageType: 'WebPage',
    titleEn: 'Middle East Influencers | Join Influencer Planet',
    titleAr: 'المؤثرون في الشرق الأوسط | عضوية كوكب المؤثرين',
    descriptionEn:
      'A professional home for influencers in the Middle East and beyond. Join with no minimum follower count, see member benefits and learn what is free or paid.',
    descriptionAr:
      'مجتمع مهني للمؤثرين في الشرق الأوسط والعالم العربي. انضم دون حد أدنى لعدد المتابعين، وتعرّف على مزايا العضوية وما هو مجاني أو مدفوع.',
    crumbEn: 'Influencers',
    crumbAr: 'المؤثرون',
    image: { url: '/assets/hubs/2.jpeg', width: 498, height: 464 },
  },
  '/for-brands': {
    path: '/for-brands/',
    pageType: 'WebPage',
    titleEn: 'For Brands & Agencies | Partner with Influencer Planet',
    titleAr: 'للعلامات التجارية والوكالات | شراكات كوكب المؤثرين',
    descriptionEn:
      'Influencer Planet helps brands and institutions build credible influencer partnerships through strategic creator selection, campaign consultancy and professional standards.',
    descriptionAr:
      'يساعد كوكب المؤثرين المؤسسات والعلامات التجارية على بناء شراكات موثوقة مع صناع المحتوى من خلال الاختيار الاستراتيجي للمؤثرين واستشارات الحملات والمعايير المهنية.',
    crumbEn: 'For Brands',
    crumbAr: 'للعلامات التجارية',
    image: { url: '/assets/hubs/4.jpeg', width: 498, height: 550 },
  },
  '/join': {
    path: '/join/',
    pageType: 'WebPage',
    titleEn: 'Join as an Influencer | Influencer Planet Membership',
    titleAr: 'انضم كمؤثر | طلب عضوية صناع المحتوى | كوكب المؤثرين',
    descriptionEn:
      'Apply to join Influencer Planet’s verified creator community. Access training, personal branding, consultancy, and ethical brand partnerships.',
    descriptionAr:
      'قدّم طلبك للانضمام إلى مجتمع كوكب المؤثرين واستفد من التدريب وبناء العلامة الشخصية والاستشارات وفرص الشراكات المهنية.',
    crumbEn: 'Join as an Influencer',
    crumbAr: 'انضم كمؤثر',
    image: { url: '/assets/hubs/3.jpeg', width: 520, height: 550 },
  },
  '/join/research-contributor': {
    path: '/join/research-contributor/',
    pageType: 'WebPage',
    titleEn: 'Join as a Research Contributor | Influencer Planet',
    titleAr: 'انضم كمساهم بحثي | كوكب المؤثرين',
    descriptionEn:
      'Apply to contribute research papers, reports, case studies and analysis on the digital influence industry and the creator economy to Influencer Planet.',
    descriptionAr:
      'قدّم طلبك للمساهمة بأوراق بحثية وتقارير ودراسات حالة وتحليلات حول صناعة التأثير الرقمي واقتصاد صناع المحتوى في كوكب المؤثرين.',
    crumbEn: 'Join as a Research Contributor',
    crumbAr: 'انضم كمساهم بحثي',
    image: { url: '/assets/hubs/1.jpeg', width: 504, height: 504 },
  },
  '/join/brand-institution': {
    path: '/join/brand-institution/',
    pageType: 'WebPage',
    titleEn: 'Join as a Brand or Institution | Influencer Planet',
    titleAr: 'انضم كعلامة تجارية أو مؤسسة | كوكب المؤثرين',
    descriptionEn:
      'Membership application for brands, agencies, universities and institutions that want to work with credible creators, experts and media professionals.',
    descriptionAr:
      'طلب عضوية للعلامات التجارية والوكالات والجامعات والمؤسسات الراغبة في التعاون مع صناع محتوى موثوقين وخبراء وإعلاميين.',
    crumbEn: 'Join as a Brand or Institution',
    crumbAr: 'انضم كعلامة تجارية أو مؤسسة',
    image: { url: '/assets/about/aboutusMobile2.jpeg', width: 1280, height: 853 },
  },
  '/join/instructor-consultant': {
    path: '/join/instructor-consultant/',
    pageType: 'WebPage',
    titleEn: 'Join as an Instructor or Consultant | Influencer Planet',
    titleAr: 'انضم كمدرب أو استشاري | كوكب المؤثرين',
    descriptionEn:
      'Apply to train content creators or offer specialized consultations through Influencer Planet’s hubs. Share your specialization, experience and topics.',
    descriptionAr:
      'قدّم طلبك لتدريب صناع المحتوى أو تقديم استشارات متخصصة عبر مراكز كوكب المؤثرين، وشاركنا تخصصك وخبراتك وموضوعاتك.',
    crumbEn: 'Join as an Instructor or Consultant',
    crumbAr: 'انضم كمدرب أو استشاري',
    image: { url: '/assets/about/aboutusMobile1.jpeg', width: 640, height: 357 },
  },
  '/why-influencer-planet': {
    path: '/why-influencer-planet/',
    pageType: 'AboutPage',
    titleEn: 'Why Influencer Planet? | Influence as a Profession',
    titleAr: 'لماذا كوكب المؤثرين؟ | التأثير مهنة احترافية',
    descriptionEn:
      'Because influence deserves more than followers: Influencer Planet brings together knowledge, professional development, ethical standards and industry connections.',
    descriptionAr:
      'لأن التأثير أكبر من مجرد عدد المتابعين: يجمع كوكب المؤثرين المعرفة والتطوير المهني والمعايير الأخلاقية وفرص التعاون لبناء صناعة تأثير أكثر مصداقية.',
    crumbEn: 'Why Influencer Planet',
    crumbAr: 'لماذا كوكب المؤثرين',
    image: { url: '/assets/about/aboutusMobile2.jpeg', width: 1280, height: 853 },
  },
  '/media-center': {
    path: '/media-center/',
    pageType: 'CollectionPage',
    titleEn: 'Media Center | News, Interviews & Events | Influencer Planet',
    titleAr: 'المركز الإعلامي | الأخبار والفعاليات | كوكب المؤثرين',
    descriptionEn:
      'The Influencer Planet media center: news and press releases, podcast and interviews, events, articles, a press kit and a direct contact for journalists.',
    descriptionAr:
      'المركز الإعلامي لكوكب المؤثرين: الأخبار والبيانات الصحفية والبودكاست واللقاءات والفعاليات والمقالات والملف الصحفي وقناة تواصل مباشرة للصحفيين.',
    crumbEn: 'Media Center',
    crumbAr: 'المركز الإعلامي',
    image: { url: '/assets/founder/germien-amer-book-signing.jpg', width: 1268, height: 1241 },
  },
  '/knowledge-hub': {
    path: '/knowledge-hub/',
    pageType: 'CollectionPage',
    titleEn: 'Knowledge Hub | Articles, Research & Books | Influencer Planet',
    titleAr: 'مركز المعرفة | مقالات وأبحاث وكتب | كوكب المؤثرين',
    descriptionEn:
      'Industry insights and continuous learning for influencers: articles, research, books and podcast episodes from the Influencer Planet Knowledge Hub.',
    descriptionAr:
      'رؤى متخصصة وتعلم مستمر للمؤثرين: مقالات وأبحاث وكتب وحلقات بودكاست من مركز المعرفة لكوكب المؤثرين.',
    crumbEn: 'Knowledge Hub',
    crumbAr: 'مركز المعرفة',
    image: { url: '/assets/hubs/1.jpeg', width: 504, height: 504 },
  },
  '/knowledge-hub/industry-briefing': {
    path: '/knowledge-hub/industry-briefing/',
    pageType: 'WebPage',
    titleEn: 'Influencer Industry News, Trends & Events 2027',
    titleAr: 'أخبار صناعة التأثير واتجاهاتها ٢٠٢٧ | كوكب المؤثرين',
    descriptionEn:
      'Influencer industry news from Egypt, the Arab region and the world, seven trends to watch in 2027 and upcoming creator economy conferences, with sources.',
    descriptionAr:
      'أخبار صناعة التأثير من مصر والمنطقة العربية والعالم، وسبعة اتجاهات تستحق المتابعة في ٢٠٢٧، وأبرز مؤتمرات اقتصاد صناع المحتوى مع المصادر.',
    crumbEn: 'Industry briefing',
    crumbAr: 'ملف الصناعة',
    image: { url: '/assets/hubs/1.jpeg', width: 504, height: 504 },
  },
  '/educational-hub': {
    path: '/educational-hub/',
    pageType: 'WebPage',
    titleEn: 'Influencer Training, Courses & Research | Influencer Planet',
    titleAr: 'تدريب المؤثرين ودورات وأبحاث | المركز التعليمي لكوكب المؤثرين',
    descriptionEn:
      'Apply for influencer training, then explore courses on podcasting, digital marketing and digital trust, and Dr. Germien Amer’s research on Generation Alpha.',
    descriptionAr:
      'قدّم لتدريب المؤثرين وصناع المحتوى، وتعرّف على دورات البودكاست والتسويق الرقمي وهندسة الثقة، وأبحاث د. جرمين عامر حول جيل ألفا والذكاء الاصطناعي.',
    crumbEn: 'Educational Hub',
    crumbAr: 'المركز التعليمي',
    image: { url: '/assets/hubs/2.jpeg', width: 498, height: 464 },
  },
  '/how-to-become-an-influencer': {
    path: '/how-to-become-an-influencer/',
    pageType: 'WebPage',
    titleEn: 'How to Become an Influencer | Influencer Course',
    titleAr: 'كيف تصبح مؤثرًا؟ | دورة إعداد المؤثرين — كوكب المؤثرين',
    descriptionEn:
      'How to become an influencer in seven steps, and what the Influencer Planet course covers. Start with no followers and apply for influencer training.',
    descriptionAr:
      'كيف تصبح مؤثرًا على السوشيال ميديا في سبع خطوات، وما تتناوله دورة إعداد المؤثرين في كوكب المؤثرين. ابدأ دون متابعين وقدّم للتدريب.',
    crumbEn: 'How to Become an Influencer',
    crumbAr: 'كيف تصبح مؤثرًا',
    image: { url: '/assets/hubs/2.jpeg', width: 498, height: 464 },
  },
  '/consultation-hub': {
    path: '/consultation-hub/',
    pageType: 'WebPage',
    titleEn: 'Influencer Consultation Services | Influencer Planet',
    titleAr: 'استشارات المؤثرين وصناع المحتوى | كوكب المؤثرين',
    descriptionEn:
      'Five consultation services for influencers: personal branding, content strategy, career development, brand negotiation, and ethics and digital reputation.',
    descriptionAr:
      'خمس خدمات استشارية للمؤثرين: العلامة الشخصية، واستراتيجية المحتوى، والمسار المهني، والتفاوض مع العلامات التجارية، والأخلاقيات والسمعة الرقمية.',
    crumbEn: 'Consultation Hub',
    crumbAr: 'مركز الاستشارات',
    image: { url: '/assets/hubs/4.jpeg', width: 498, height: 550 },
  },
  '/stardom-hub': {
    path: '/stardom-hub/',
    pageType: 'WebPage',
    titleEn: 'Stardom Hub | Apply as a Talent | Influencer Planet',
    titleAr: 'مركز النجومية | تقديم المواهب والعلامة الشخصية | كوكب المؤثرين',
    descriptionEn:
      'See how Influencer Planet selects talents, what the Stardom Hub offers in branding, media visibility and development, and apply as a talent.',
    descriptionAr:
      'تعرّف على معايير اختيار المواهب في كوكب المؤثرين وخدمات مركز النجومية في العلامة الشخصية والظهور الإعلامي والتطوير، وقدّم طلبك كموهبة.',
    crumbEn: 'Stardom Hub',
    crumbAr: 'مركز النجومية',
    image: { url: '/assets/hubs/3.jpeg', width: 520, height: 550 },
  },
  '/community-hub': {
    path: '/community-hub/',
    pageType: 'WebPage',
    titleEn: 'Community Hub | Events & Networking | Influencer Planet',
    titleAr: 'مركز المجتمع | الفعاليات والتشبيك المهني | كوكب المؤثرين',
    descriptionEn:
      'A professional community connecting influencers with experts, media professionals and brands through events, networking and shared initiatives.',
    descriptionAr:
      'مجتمع مهني يجمع المؤثرين بالخبراء والإعلاميين والعلامات التجارية من خلال الفعاليات والتشبيك المهني والمبادرات المشتركة.',
    crumbEn: 'Community Hub',
    crumbAr: 'مركز المجتمع',
    image: { url: '/assets/hubs/5.jpeg', width: 498, height: 550 },
  },
  '/research': {
    path: '/research/',
    pageType: 'CollectionPage',
    titleEn: 'Research, Reports & Policy Frameworks | Influencer Planet',
    titleAr: 'الأبحاث والتقارير والأطر المهنية | كوكب المؤثرين',
    descriptionEn:
      'Studies on AI influencers, Generation Alpha and cybersecurity, with ethical charters, collaboration contract models and reports on the digital influence industry.',
    descriptionAr:
      'دراسات حول المؤثرين الرقميين وجيل ألفا والأمن السيبراني، مع مواثيق أخلاقية ونماذج عقود تعاون وتقارير تحليلية حول صناعة التأثير الرقمي.',
    crumbEn: 'Research & Reports',
    crumbAr: 'الأبحاث والتقارير',
    image: { url: '/assets/hubs/1.jpeg', width: 504, height: 504 },
  },
  '/privacy-policy': {
    path: '/privacy-policy/',
    pageType: 'WebPage',
    titleEn: 'Privacy Policy | Influencer Planet',
    titleAr: 'سياسة الخصوصية | كوكب المؤثرين',
    descriptionEn:
      'Learn how Influencer Planet collects, protects, and uses personal information submitted through membership, brand inquiry, and contact forms.',
    descriptionAr:
      'تعرّف على كيفية جمع وحماية واستخدام البيانات الشخصية المقدمة عبر نماذج العضوية واستفسارات العلامات التجارية والتواصل في كوكب المؤثرين.',
    crumbEn: 'Privacy Policy',
    crumbAr: 'سياسة الخصوصية',
  },
  '/founder': {
    path: '/founder/',
    pageType: 'ProfilePage',
    titleEn: 'Germien Amer | Founder of Influencer Planet, Author',
    titleAr: 'جرمين عامر (چرمين عامر) | مؤسِّسة كوكب المؤثرين',
    descriptionEn:
      'Dr. Germien Amer (جرمين عامر) is the founder of Influencer Planet, a media professional, researcher and author of seven books. Biography, books and awards.',
    descriptionAr:
      'د. جرمين عامر (Germien Amer) مؤسِّسة كوكب المؤثرين، كاتبة وباحثة وإعلامية مصرية صدر لها سبعة كتب. السيرة الذاتية والإصدارات والجوائز والعضويات.',
    crumbEn: 'Founder',
    crumbAr: 'المؤسسة',
    image: DEFAULT_IMAGE,
  },
  '/code-of-conduct': {
    path: '/code-of-conduct/',
    pageType: 'WebPage',
    titleEn: 'Influencer Code of Conduct | Ethics Charter for Creators',
    titleAr: 'ميثاق الشرف المهني والأخلاقي للمؤثرين | كوكب المؤثرين',
    descriptionEn:
      'The Influencer Planet professional and ethical code of conduct for influencers and content creators: principles, transparency, paid-content disclosure and accountability.',
    descriptionAr:
      'ميثاق الشرف المهني والأخلاقي للمؤثرين وصناع المحتوى من كوكب المؤثرين: المبادئ العامة والشفافية والإفصاح عن المحتوى المدفوع والمساءلة.',
    crumbEn: 'Code of Conduct',
    crumbAr: 'ميثاق الشرف',
  },
  '/terms': {
    path: '/terms/',
    pageType: 'WebPage',
    titleEn: 'Terms & Conditions of Membership | Influencer Planet',
    titleAr: 'شروط وقواعد الانضمام والاستخدام | كوكب المؤثرين',
    descriptionEn:
      'Terms and conditions of membership and use of Influencer Planet for influencers, content creators and brands: requirements, conduct, privacy and governance.',
    descriptionAr:
      'شروط وقواعد الانضمام والاستخدام لمنصة كوكب المؤثرين للمؤثرين وصناع المحتوى والعلامات التجارية: المتطلبات والسلوك والخصوصية والحوكمة.',
    crumbEn: 'Terms & Conditions',
    crumbAr: 'الشروط والأحكام',
  },
  '/collaboration-agreement': {
    path: '/collaboration-agreement/',
    pageType: 'WebPage',
    titleEn: 'Influencer–Agency Collaboration Agreement | Influencer Planet',
    titleAr: 'عقد التعاون بين الإنفلونسر والوكالة الإعلانية | كوكب المؤثرين',
    descriptionEn:
      'A proposed influencer and advertising agency contract covering scope of work, compensation, intellectual property, confidentiality, disclosure and governance.',
    descriptionAr:
      'مقترح عقد تعاون بين الإنفلونسر والوكالة الإعلانية يشمل نطاق العمل والمقابل المالي وحقوق الملكية الفكرية والسرية والإفصاح والحوكمة.',
    crumbEn: 'Collaboration Agreement',
    crumbAr: 'عقد التعاون',
  },
  '/articles': {
    path: '/articles/',
    pageType: 'CollectionPage',
    titleEn: 'Articles on Digital Influence & Ethics | Influencer Planet',
    titleAr: 'مقالات التأثير الرقمي وأخلاقيات الإعلام | كوكب المؤثرين',
    descriptionEn:
      'Columns and analysis by Dr. Germien Amer on digital influence, the creator economy, AI literacy, corporate communication and media ethics.',
    descriptionAr:
      'مقالات وتحليلات د. جرمين عامر حول صناعة التأثير الرقمي واقتصاد صناع المحتوى ومحو أمية الذكاء الاصطناعي والاتصال المؤسسي وأخلاقيات الإعلام.',
    crumbEn: 'Articles',
    crumbAr: 'المقالات',
  },
  '/news': {
    path: '/news/',
    pageType: 'CollectionPage',
    titleEn: 'News & Press Releases | Influencer Planet',
    titleAr: 'الأخبار والبيانات الصحفية | كوكب المؤثرين',
    descriptionEn:
      'Latest news from Influencer Planet and Dr. Germien Amer: book releases, Cairo International Book Fair updates, awards and press releases.',
    descriptionAr:
      'أحدث أخبار كوكب المؤثرين ود. جرمين عامر: إصدارات الكتب وتغطيات معرض القاهرة الدولي للكتاب والتكريمات والبيانات الصحفية.',
    crumbEn: 'News',
    crumbAr: 'الأخبار',
    image: { url: '/assets/founder/germien-amer-book-signing.jpg', width: 1268, height: 1241 },
  },
  '/podcasts': {
    path: '/podcasts/',
    pageType: 'CollectionPage',
    titleEn: '#Influencer_Planet Podcast | Cairo Business Radio',
    titleAr: 'بودكاست #كوكب_المؤثرين | راديو بيزنس القاهرة',
    descriptionEn:
      'Listen to the #Influencer_Planet podcast hosted by Dr. Germien Amer on Cairo Business Radio: episodes on digital trust, influencer marketing and the creator economy.',
    descriptionAr:
      'استمع إلى بودكاست #كوكب_المؤثرين من تقديم د. جرمين عامر على راديو بيزنس القاهرة: حلقات عن الثقة الرقمية وتسويق المؤثرين واقتصاد صناع المحتوى.',
    crumbEn: 'Podcasts',
    crumbAr: 'البودكاست',
  },
  '/events': {
    path: '/events/',
    pageType: 'CollectionPage',
    titleEn: 'Events, Talks & Book Signings | Dr. Germien Amer',
    titleAr: 'الفعاليات والندوات وحفلات التوقيع | د. جرمين عامر',
    descriptionEn:
      'Keynotes, panels, media ethics forums and Cairo International Book Fair signings featuring Dr. Germien Amer. Invite her to speak at your event.',
    descriptionAr:
      'الكلمات الرئيسية والندوات ومنتديات أخلاقيات الإعلام وحفلات التوقيع في معرض القاهرة الدولي للكتاب بمشاركة د. جرمين عامر. ادعُها للتحدث في فعاليتك.',
    crumbEn: 'Events',
    crumbAr: 'الفعاليات',
    image: { url: '/assets/founder/germien-amer-leaders-award.jpg', width: 1280, height: 700 },
  },
};

/** Adds the brand only when the whole title still fits in a search result. */
const withBrand = (title: string, brand: string) => (title.length + brand.length + 3 <= 65 ? `${title} | ${brand}` : title);

routeSeoMap['/glossary'] = {
  path: '/glossary/',
  pageType: 'CollectionPage',
  titleEn: 'Influencer Glossary: Key Terms Explained | Influencer Planet',
  titleAr: 'قاموس مصطلحات التأثير وصناعة المحتوى | كوكب المؤثرين',
  descriptionEn: `${glossaryIntro.en} From engagement rate to paid content disclosure.`,
  descriptionAr: `${glossaryIntro.ar} من معدل التفاعل إلى الإفصاح عن المحتوى المدفوع.`,
  crumbEn: 'Glossary',
  crumbAr: 'المصطلحات',
  image: { url: '/assets/hubs/1.jpeg', width: 504, height: 504 },
};
for (const term of glossary) {
  routeSeoMap[`/glossary/${term.slug}`] = {
    ...routeSeoMap['/glossary'],
    path: glossaryPath(term.slug),
    pageType: 'WebPage',
    titleEn: withBrand(term.question.en, SITE_NAME_EN),
    titleAr: withBrand(term.question.ar, SITE_NAME_AR),
    descriptionEn: excerpt(term.definition.en),
    descriptionAr: excerpt(term.definition.ar),
    crumbEn: term.name.en,
    crumbAr: term.name.ar,
  };
}

/** Hub, course and research pages are edited in the dashboard, so their entries follow the hub data. */
function syncHubRoutes() {
  const { hubs, programs } = getHubData();
  for (const hub of hubs) {
    Object.assign(routeSeoMap[`/${hub.id}`], {
      titleEn: hub.seo.title.en,
      titleAr: hub.seo.title.ar,
      descriptionEn: hub.seo.description.en,
      descriptionAr: hub.seo.description.ar,
    });
  }
  for (const path of Object.keys(routeSeoMap)) if (isProgramPath(path)) delete routeSeoMap[path];
  for (const item of programs) {
    if (item.link) continue;
    const image = item.images[0];
    const path = programPath(item);
    routeSeoMap[path.slice(0, -1)] = {
      path,
      pageType: 'WebPage',
      titleEn: item.seoTitle.en,
      titleAr: item.seoTitle.ar,
      descriptionEn: item.summary.en,
      descriptionAr: item.summary.ar,
      crumbEn: item.title.en,
      crumbAr: item.title.ar,
      image: {
        // Social previews need the original of a website photo, not the WebP copy.
        url: image.src.startsWith('/') ? image.src.replace(/\.webp$/, image.src.includes('/founder/') ? '.jpg' : '.jpeg') : resolveImageUrl(image.src),
        width: image.width ?? undefined,
        height: image.height ?? undefined,
      },
    };
  }
}
syncHubRoutes();
onHubData(syncHubRoutes);

const notFoundSeo: RouteSeo = {
  path: '/404/',
  pageType: 'WebPage',
  titleEn: 'Page not found | Influencer Planet',
  titleAr: 'الصفحة غير موجودة | كوكب المؤثرين',
  descriptionEn: 'The page you are looking for does not exist or has moved.',
  descriptionAr: 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها.',
  crumbEn: 'Not found',
  crumbAr: 'غير موجودة',
};

export const indexablePaths = Object.keys(routeSeoMap);

export function isKnownPath(normalizedPath: string) {
  return normalizedPath in routeSeoMap;
}

export function getRouteSeo(normalizedPath: string): RouteSeo {
  return routeSeoMap[normalizedPath] ?? notFoundSeo;
}

/** '/ar/about/' -> { lang: 'ar', path: '/about' } ; '/about/' -> { lang: 'en', path: '/about' } */
export function splitLangPath(pathname: string): { lang: Lang; path: string } {
  const match = pathname.match(/^\/ar(?=\/|$)/);
  const rest = match ? pathname.slice(3) : pathname;
  return { lang: match ? 'ar' : 'en', path: rest.replace(/\/+$/, '') || '/' };
}

/** Adds or removes the /ar prefix on an internal href (keeps any #hash or ?query). */
export function localizeHref(href: string, lang: Lang): string {
  if (!href.startsWith('/')) return href;
  const unprefixed = href.replace(/^\/ar(?=[/?#]|$)/, '') || '/';
  const withSlash = unprefixed.startsWith('/') ? unprefixed : '/' + unprefixed;
  return lang === 'ar' ? '/ar' + withSlash : withSlash;
}

const abs = (path: string) => (/^https?:\/\//.test(path) ? path : SITE_URL + path);
const pageUrl = (seo: RouteSeo, lang: Lang) => abs(localizeHref(seo.path, lang));

// ---------------------------------------------------------------------------
// Head tags
// ---------------------------------------------------------------------------

/** SEO entry for an article/news page, built from its record. */
function detailRouteSeo(detail: ContentDetail): RouteSeo {
  const collection = routeSeoMap['/' + detail.kind];
  const image = detail.image ? resolveImageUrl(detail.image, 1200) : '';
  return {
    path: detail.path,
    pageType: 'WebPage',
    titleEn: withBrand(detail.title, SITE_NAME_EN),
    titleAr: withBrand(detail.titleAr || detail.title, SITE_NAME_AR),
    descriptionEn: excerpt(detail.description),
    descriptionAr: excerpt(detail.descriptionAr || detail.description),
    crumbEn: detail.title,
    crumbAr: detail.titleAr || detail.title,
    image: image ? { url: image } : collection.image,
    englishOnly: !hasArabic(detail),
  };
}

/**
 * Article/news URLs are only "known" once their record is available; until
 * then (client-side loading) they get the noindex fallback.
 */
function resolveRoute(normalizedPath: string, detail?: ContentDetail | null) {
  const parsed = parseDetailPath(normalizedPath);
  if (parsed) {
    if (detail && detail.kind === parsed.kind && detail.id === parsed.id) {
      return { known: true, seo: detailRouteSeo(detail), detail };
    }
    return { known: false, seo: notFoundSeo, detail: null };
  }
  return { known: isKnownPath(normalizedPath), seo: getRouteSeo(normalizedPath), detail: null };
}

export type HeadTag = { tag: 'title' | 'meta' | 'link' | 'script'; attrs: Record<string, string>; content?: string };

/** The page's own subject first, then the platform name in the ways people search for it. */
function pageKeywords(seo: RouteSeo, ar: boolean) {
  const separator = ar ? '، ' : ', ';
  const names = ar
    ? [SITE_NAME_AR, ...NAME_VARIANTS_AR, SITE_NAME_EN, 'Planet of Influencers']
    : [SITE_NAME_EN, ...NAME_VARIANTS_EN, SITE_NAME_AR];
  const subject = seo.path === '/' ? [] : [ar ? seo.crumbAr : seo.crumbEn];
  return [...new Set([...subject, ...names])].join(separator);
}

export function buildHead(normalizedPath: string, lang: Lang, pageDetail?: ContentDetail | null): HeadTag[] {
  const { known, seo, detail } = resolveRoute(normalizedPath, pageDetail);
  const ar = lang === 'ar';
  const title = ar ? seo.titleAr : seo.titleEn;
  const description = ar ? seo.descriptionAr : seo.descriptionEn;
  const image = seo.image ?? DEFAULT_IMAGE;
  const url = pageUrl(seo, seo.englishOnly ? 'en' : lang);

  const tags: HeadTag[] = [
    { tag: 'title', attrs: {}, content: title },
    { tag: 'meta', attrs: { name: 'description', content: description } },
    ...(known ? [{ tag: 'meta', attrs: { name: 'keywords', content: pageKeywords(seo, ar) } } as HeadTag] : []),
    {
      tag: 'meta',
      attrs: {
        name: 'robots',
        content: known ? 'index, follow, max-image-preview:large, max-snippet:-1' : 'noindex, follow',
      },
    },
  ];

  if (known) {
    tags.push(
      { tag: 'link', attrs: { rel: 'canonical', href: url } },
      { tag: 'link', attrs: { rel: 'alternate', hreflang: 'en', href: pageUrl(seo, 'en') } },
      ...(seo.englishOnly ? [] : [{ tag: 'link', attrs: { rel: 'alternate', hreflang: 'ar', href: pageUrl(seo, 'ar') } } as HeadTag]),
      { tag: 'link', attrs: { rel: 'alternate', hreflang: 'x-default', href: pageUrl(seo, 'en') } },
    );
  }

  tags.push(
    { tag: 'meta', attrs: { property: 'og:site_name', content: ar ? SITE_NAME_AR : SITE_NAME_EN } },
    {
      tag: 'meta',
      attrs: { property: 'og:type', content: detail ? 'article' : seo.pageType === 'ProfilePage' ? 'profile' : 'website' },
    },
    { tag: 'meta', attrs: { property: 'og:title', content: title } },
    { tag: 'meta', attrs: { property: 'og:description', content: description } },
    { tag: 'meta', attrs: { property: 'og:url', content: url } },
    { tag: 'meta', attrs: { property: 'og:locale', content: ar ? 'ar_EG' : 'en_US' } },
    { tag: 'meta', attrs: { property: 'og:locale:alternate', content: ar ? 'en_US' : 'ar_EG' } },
    { tag: 'meta', attrs: { property: 'og:image', content: abs(image.url) } },
    ...(image.width && image.height
      ? [
          { tag: 'meta', attrs: { property: 'og:image:width', content: String(image.width) } } as HeadTag,
          { tag: 'meta', attrs: { property: 'og:image:height', content: String(image.height) } } as HeadTag,
        ]
      : []),
    {
      tag: 'meta',
      attrs: {
        property: 'og:image:alt',
        content: detail ? (ar && detail.titleAr ? detail.titleAr : detail.title) : ar ? 'د. جرمين عامر، مؤسِّسة كوكب المؤثرين' : 'Dr. Germien Amer, founder of Influencer Planet',
      },
    },
    { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    { tag: 'meta', attrs: { name: 'twitter:creator', content: '@germienamer' } },
    { tag: 'meta', attrs: { name: 'twitter:title', content: title } },
    { tag: 'meta', attrs: { name: 'twitter:description', content: description } },
    { tag: 'meta', attrs: { name: 'twitter:image', content: abs(image.url) } },
  );

  if (detail) {
    tags.push(
      { tag: 'meta', attrs: { property: 'article:published_time', content: new Date(detail.date).toISOString() } },
      { tag: 'meta', attrs: { property: 'article:author', content: abs('/founder/') } },
      ...(detail.category ? [{ tag: 'meta', attrs: { property: 'article:section', content: detail.category } } as HeadTag] : []),
    );
  }

  if (normalizedPath === '/') {
    // The hero background is the largest element on the page; a CSS background is otherwise found late.
    tags.push({ tag: 'link', attrs: { rel: 'preload', as: 'image', href: '/assets/home/editorial-planet.webp', fetchpriority: 'high' } });
  }

  if (known) {
    tags.push({
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      content: JSON.stringify(buildStructuredData(normalizedPath, lang, detail)),
    });
  }
  return tags;
}

// ---------------------------------------------------------------------------
// Structured data (schema.org JSON-LD)
// ---------------------------------------------------------------------------

const ids = {
  website: abs('/#website'),
  org: abs('/#organization'),
  person: abs('/founder/#germien-amer'),
};

/** Pages whose visible questions are also published as FAQPage data. */
const faqsByPath: Record<string, readonly Faq[]> = {
  '/': faqs,
  '/founder': founderFaqs,
  '/influencers': membershipFaqs,
  '/how-to-become-an-influencer': courseFaqs,
};

function buildStructuredData(normalizedPath: string, lang: Lang, detail: ContentDetail | null) {
  const seo = detail ? detailRouteSeo(detail) : getRouteSeo(normalizedPath);
  const ar = lang === 'ar';
  const url = pageUrl(seo, lang);
  const inLanguage = ar ? 'ar' : 'en';

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': ids.website,
      url: abs('/'),
      name: SITE_NAME_EN,
      alternateName: [SITE_NAME_AR, ...NAME_VARIANTS, 'influencer-planet.com'],
      inLanguage: ['en', 'ar'],
      publisher: { '@id': ids.org },
    },
    {
      '@type': 'Organization',
      '@id': ids.org,
      name: SITE_NAME_EN,
      alternateName: [SITE_NAME_AR, ...NAME_VARIANTS],
      description: ar ? routeSeoMap['/'].descriptionAr : routeSeoMap['/'].descriptionEn,
      foundingDate: '2023-01',
      areaServed: { '@type': 'Place', name: 'Middle East' },
      knowsAbout: ['Influencers', 'Influencer training', 'Creator economy', 'Influencer marketing', 'Media ethics'],
      url: abs('/'),
      logo: { '@type': 'ImageObject', url: abs(LOGO) },
      email: CONTACT_EMAIL,
      founder: { '@id': ids.person },
      sameAs: PLATFORM_PROFILES,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: CONTACT_EMAIL,
        availableLanguage: ['English', 'Arabic'],
      },
    },
    {
      '@type': 'Person',
      '@id': ids.person,
      name: 'Germien Amer',
      alternateName: ['Dr. Germien Amer', 'جرمين عامر', 'چرمين عامر', 'د. جرمين عامر', 'د. چرمين عامر'],
      givenName: 'Germien',
      familyName: 'Amer',
      honorificPrefix: 'Dr.',
      url: abs('/founder/'),
      image: abs(DEFAULT_IMAGE.url),
      jobTitle: ar ? 'مؤسسة كوكب المؤثرين' : 'Founder of Influencer Planet',
      description: ar ? founderBio.ar : founderBio.en,
      nationality: { '@type': 'Country', name: 'Egypt' },
      worksFor: { '@id': ids.org },
      hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'PhD in Mass Communication' },
      knowsAbout: [
        'Influencer media',
        'Digital media research',
        'Creator economy',
        'Corporate communication',
        'Media ethics',
        'Green media and sustainability communication',
        'Digital literacy',
        'Artificial intelligence literacy',
      ],
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'The American University in Cairo' },
        { '@type': 'CollegeOrUniversity', name: 'Liverpool John Moores University' },
        { '@type': 'CollegeOrUniversity', name: 'Lincoln University College' },
      ],
      memberOf: [
        { '@type': 'Organization', name: 'Egyptian Writers’ Union' },
        { '@type': 'Organization', name: 'Arab Media Union' },
        { '@type': 'Organization', name: 'G100' },
      ],
      award: [
        'Inspirers of Change Award, Leaders Platform (2024)',
        'Top 50 Most Influential Women, The Fifty Forum (2018)',
        'One of 30 Egyptian Success Stories, Egyptian Women’s Forum (2019)',
        'Top 25 Most Influential Women in Egyptian Banking (2020)',
      ],
      sameAs: FOUNDER_PROFILES,
    },
  ];

  const crumbs = [routeSeoMap['/']];
  if (detail) crumbs.push(routeSeoMap['/' + detail.kind]);
  const term = findTerm(normalizedPath);
  if (term) crumbs.push(routeSeoMap['/glossary']);
  const program = findProgram(normalizedPath);
  if (program) crumbs.push(routeSeoMap[`/${cardHubs[program.kind]}`]);
  if (normalizedPath !== '/') crumbs.push(seo);
  const breadcrumbId = url + '#breadcrumb';
  graph.push({
    '@type': 'BreadcrumbList',
    '@id': breadcrumbId,
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: ar ? crumb.crumbAr : crumb.crumbEn,
      item: pageUrl(crumb, lang),
    })),
  });

  const page: Record<string, unknown> = {
    '@type': seo.pageType,
    '@id': url + '#webpage',
    url,
    name: ar ? seo.titleAr : seo.titleEn,
    description: ar ? seo.descriptionAr : seo.descriptionEn,
    inLanguage,
    isPartOf: { '@id': ids.website },
    about: { '@id': normalizedPath === '/founder' ? ids.person : ids.org },
    breadcrumb: { '@id': breadcrumbId },
    primaryImageOfPage: { '@type': 'ImageObject', url: abs((seo.image ?? DEFAULT_IMAGE).url) },
  };
  if (seo.pageType === 'ProfilePage') page.mainEntity = { '@id': ids.person };
  if (detail) {
    page.about = { '@id': ids.org };
    page.mainEntity = { '@id': url + '#article' };
  }
  graph.push(page);

  if (detail) {
    graph.push({
      '@type': detail.kind === 'news' ? 'NewsArticle' : 'Article',
      '@id': url + '#article',
      mainEntityOfPage: { '@id': url + '#webpage' },
      headline: (ar && detail.titleAr ? detail.titleAr : detail.title).slice(0, 110),
      alternativeHeadline: ar ? detail.title : detail.titleAr || undefined,
      description: ar ? seo.descriptionAr : seo.descriptionEn,
      inLanguage,
      datePublished: new Date(detail.date).toISOString(),
      image: seo.image ? [abs(seo.image.url)] : undefined,
      articleSection: (ar ? detail.categoryAr : detail.category) || undefined,
      author: { '@id': ids.person },
      publisher: { '@id': ids.org },
      isPartOf: { '@id': ids.website },
    });
  }

  if (normalizedPath === '/') {
    for (const book of books) {
      graph.push({
        '@type': 'Book',
        name: ar && book.titleAr ? book.titleAr : book.title.replace(/\s+/g, ' '),
        alternateName: ar ? book.title.replace(/\s+/g, ' ') : book.titleAr,
        author: { '@id': ids.person },
        image: abs(book.imageUrl),
        inLanguage: ['ar', 'en'],
        datePublished: book.publishedOn.slice(0, 4),
        url: abs(localizeHref('/#books', lang)),
      });
    }
    graph.push(
      {
        '@type': 'PodcastSeries',
        name: '#Influencer_Planet',
        url: abs(localizeHref('/podcasts/', lang)),
        author: { '@id': ids.person },
        publisher: { '@type': 'Organization', name: 'Cairo Business Radio' },
      },
    );
  }

  const cards = (kind: CardKind) => getHubData().programs.filter((item) => item.kind === kind);
  const listNames: Record<CardKind, string> = {
    courses: ar ? 'الدورات' : 'Courses',
    research: ar ? 'الأبحاث' : 'Research',
    consultations: ar ? 'الاستشارات' : 'Consultations',
    reports: ar ? 'التقارير' : 'Reports',
    stories: ar ? 'قصص النجاح' : 'Success stories',
    events: ar ? 'الفعاليات' : 'Events',
  };
  const programList = (kind: CardKind, items: Program[]) => ({
    '@type': 'ItemList',
    '@id': `${url}#${kind}-list`,
    name: listNames[kind],
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.title[lang],
      url: abs(localizeHref(programPath(item), lang)),
    })),
  });
  const hubLists = (Object.keys(cardHubs) as CardKind[])
    .filter((kind) => normalizedPath === `/${cardHubs[kind]}` && cards(kind).length > 0)
    .map((kind) => programList(kind, cards(kind)));
  if (hubLists.length) {
    page.hasPart = hubLists.map((list) => ({ '@id': list['@id'] }));
    graph.push(...hubLists);
  }
  if (normalizedPath === '/research') {
    page.hasPart = [{ '@id': url + '#research-list' }];
    graph.push(programList('research', cards('research')));
  }
  if (program?.kind === 'courses') {
    // Sessions already delivered, so no Course offer or Event date is claimed.
    page.mainEntity = { '@id': url + '#course' };
    graph.push({
      '@type': 'LearningResource',
      '@id': url + '#course',
      name: program.title[lang],
      description: program.summary[lang],
      learningResourceType: program.badge[lang],
      url,
      image: program.images.map((image) => abs(resolveImageUrl(image.src))),
      teaches: program.outline.map((entry) => entry.title[lang]),
      author: { '@id': ids.person },
      publisher: { '@id': ids.org },
    });
  }
  if (program?.kind === 'consultations') {
    page.mainEntity = { '@id': url + '#service' };
    graph.push({
      '@type': 'Service',
      '@id': url + '#service',
      name: program.title[lang],
      description: program.summary[lang],
      serviceType: program.badge[lang] || undefined,
      url,
      image: program.images.map((image) => abs(resolveImageUrl(image.src))),
      provider: { '@id': ids.org },
    });
  }
  if (program?.kind === 'research') {
    const { paper } = program;
    page.mainEntity = { '@id': url + '#study' };
    graph.push({
      '@type': 'ScholarlyArticle',
      '@id': url + '#study',
      headline: program.title[lang],
      name: program.title[lang],
      abstract: program.overview.map((text) => text[lang]).join(' '),
      image: program.images.map((image) => abs(resolveImageUrl(image.src))),
      author: { '@id': ids.person },
      ...(paper && {
        inLanguage: 'en',
        url: paper.href,
        sameAs: `https://doi.org/${paper.doi}`,
        identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: paper.doi },
        datePublished: paper.published,
        pagination: paper.pages,
        isPartOf: {
          '@type': 'PublicationIssue',
          issueNumber: paper.issue,
          isPartOf: { '@type': 'PublicationVolume', volumeNumber: paper.volume, isPartOf: { '@type': 'Periodical', name: paper.journal, issn: paper.issn } },
        },
      }),
    });
  }

  const definedTerm = (entry: (typeof glossary)[number]) => ({
    '@type': 'DefinedTerm',
    '@id': abs(localizeHref(glossaryPath(entry.slug), lang)) + '#term',
    name: entry.name[lang],
    alternateName: entry.name[ar ? 'en' : 'ar'],
    description: entry.definition[lang],
    url: abs(localizeHref(glossaryPath(entry.slug), lang)),
  });
  const termSetId = abs(localizeHref('/glossary/', lang)) + '#terms';
  if (term) {
    page.mainEntity = { '@id': url + '#term' };
    if (term.sources) page.citation = term.sources.map((source) => source.url);
    graph.push({ ...definedTerm(term), inDefinedTermSet: { '@id': termSetId } });
  }
  if (normalizedPath === '/glossary') {
    page.mainEntity = { '@id': termSetId };
    graph.push({ '@type': 'DefinedTermSet', '@id': termSetId, name: seo[ar ? 'titleAr' : 'titleEn'], inLanguage, hasDefinedTerm: glossary.map(definedTerm) });
  }

  if (normalizedPath === '/how-to-become-an-influencer') {
    page.mainEntity = { '@id': url + '#course' };
    // Dates, price and certificates are left out until the team publishes them.
    graph.push({
      '@type': 'Course',
      '@id': url + '#course',
      name: ar ? 'دورة إعداد المؤثرين' : 'Influencer Course',
      description: ar ? seo.descriptionAr : seo.descriptionEn,
      url,
      image: seo.image && abs(seo.image.url),
      provider: { '@id': ids.org },
      about: courseHero.title[lang],
      teaches: courseTopics.map((topic) => topic[lang]),
    });
  }

  const pageFaqs = faqsByPath[normalizedPath];
  if (pageFaqs) {
    graph.push({
      '@type': 'FAQPage',
      '@id': url + '#faq',
      inLanguage,
      mainEntity: pageFaqs.map((faq) => ({
        '@type': 'Question',
        name: ar ? faq.qAr : faq.qEn,
        acceptedAnswer: { '@type': 'Answer', text: ar ? faq.aAr : faq.aEn },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

// ---------------------------------------------------------------------------
// Serialisation
// ---------------------------------------------------------------------------

const escapeAttr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeText = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// JSON-LD must not contain a literal "</script".
const escapeJson = (value: string) => value.replace(/</g, '\\u003c');

/** Server: tags as an HTML string. Every tag carries data-seo so the client can replace it. */
export function headToHtml(tags: HeadTag[]): string {
  return tags
    .map(({ tag, attrs, content }) => {
      const attrString = Object.entries({ ...attrs, 'data-seo': '' })
        .map(([key, value]) => (value === '' ? key : `${key}="${escapeAttr(value)}"`))
        .join(' ');
      if (tag === 'meta' || tag === 'link') return `<${tag} ${attrString} />`;
      const body = tag === 'script' ? escapeJson(content ?? '') : escapeText(content ?? '');
      return `<${tag} ${attrString}>${body}</${tag}>`;
    })
    .join('\n    ');
}

/** Client: replace all previously rendered SEO tags with a fresh set. */
export function applyHead(tags: HeadTag[]) {
  const head = document.head;
  head.querySelectorAll('[data-seo]').forEach((node) => node.remove());
  for (const { tag, attrs, content } of tags) {
    if (tag === 'title') {
      document.title = content ?? '';
      continue;
    }
    const element = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
    element.setAttribute('data-seo', '');
    if (content) element.textContent = content;
    head.appendChild(element);
  }
}

// ---------------------------------------------------------------------------
// Sitemap & robots
// ---------------------------------------------------------------------------

/**
 * Static pages carry no lastmod: the build date changes on every deploy, and an
 * inaccurate date teaches search engines to ignore the field.
 */
export function buildSitemap(details: ContentDetail[] = []): string {
  const routes = [
    ...indexablePaths.map((path) => ({ seo: routeSeoMap[path], lastmod: '', images: findProgram(path)?.images ?? [] })),
    ...details.map((detail) => ({ seo: detailRouteSeo(detail), lastmod: detail.date.slice(0, 10), images: [] })),
  ];
  const entries = routes.flatMap(({ seo, lastmod, images }) => {
    const langs = seo.englishOnly ? (['en'] as const) : LANGS;
    const alternates = langs
      .map((lang) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${pageUrl(seo, lang)}" />`)
      .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl(seo, 'en')}" />`)
      .join('\n');
    const photos = images.map((image) => `\n    <image:image><image:loc>${escapeText(abs(resolveImageUrl(image.src)))}</image:loc></image:image>`).join('');
    return langs.map(
      (lang) => `  <url>
    <loc>${pageUrl(seo, lang)}</loc>
${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ''}${alternates}${photos}
  </url>`,
    );
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join('\n')}
</urlset>
`;
}

/** One open rule covers every crawler, including AI search bots. A named group would replace it for that bot. */
export function buildRobots(): string {
  return `# Influencer Planet: all search and AI crawlers are welcome (see also /llms.txt)
User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
}
