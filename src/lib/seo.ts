/**
 * Single source of truth for on-page SEO.
 *
 * Used by:
 *  - scripts/prerender.mjs (via the SSR bundle) to write static <head> tags,
 *    sitemap.xml and robots.txt for every route in both languages.
 *  - App.tsx on the client to keep the <head> in sync during SPA navigation.
 *
 * Keyword targets per page are documented in SEO.md.
 */
import books from '../content/books.json';
import { faqs } from '../content/faqs';
import { excerpt, parseDetailPath, type ContentDetail } from './content';
import { resolveImageUrl } from './images';

export type Lang = 'en' | 'ar';
export const LANGS: Lang[] = ['en', 'ar'];

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://influencersplanet.com').replace(/\/+$/, '');
export const SITE_NAME_EN = 'Influencer Planet';
export const SITE_NAME_AR = 'كوكب المؤثرين';
export const CONTACT_EMAIL = 'info@influencersplanet.com';

// Social previews use the original JPGs (WebP is not rendered by every platform).
const DEFAULT_IMAGE = { url: '/assets/germien-amer-portrait.jpg', width: 780, height: 984 };
const LOGO = '/assets/planet-icon.png';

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
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: number;
};

/** Keyed by normalized path (no trailing slash, no language prefix). */
export const routeSeoMap: Record<string, RouteSeo> = {
  '/': {
    path: '/',
    pageType: 'WebPage',
    titleEn: 'Influencer Planet | Influencer Media Platform by Dr. Germien Amer',
    titleAr: 'كوكب المؤثرين | منصة إعلام المؤثرين — د. جرمين عامر',
    descriptionEn: 'Training, consultations, brand opportunities and a professional community for influencers, brands, researchers and trainers. Founded by Dr. Germien Amer.',
    descriptionAr: 'تدريب واستشارات وفرص مع العلامات التجارية ومجتمع مهني للمؤثرين والعلامات التجارية والباحثين والمدربين. أسسته د. جرمين عامر.',
    crumbEn: 'Home',
    crumbAr: 'الرئيسية',
    changefreq: 'weekly',
    priority: 1,
  },
  '/about': {
    path: '/about/',
    pageType: 'AboutPage',
    titleEn: 'About Influencer Planet | Vision, Mission & Goals',
    titleAr: 'من نحن | كوكب المؤثرين — الرؤية والرسالة والأهداف',
    descriptionEn: 'Influencer Planet is a media and knowledge platform for the influence industry, founded by Dr. Germien Amer in January 2023. Read our vision, mission and goals.',
    descriptionAr: 'كوكب المؤثرين منصة إعلامية ومعرفية متخصصة في صناعة التأثير، أسستها د. جرمين عامر في يناير ٢٠٢٣. تعرّف على رؤيتنا ورسالتنا وأهدافنا.',
    crumbEn: 'About us',
    crumbAr: 'من نحن',
    image: { url: '/assets/aboutusMobile2.jpeg', width: 1280, height: 853 },
    changefreq: 'monthly',
    priority: 0.8,
  },
  '/influencers': {
    path: '/influencers/',
    pageType: 'WebPage',
    titleEn: 'What We Offer | Training, Consultations & Brands | Influencer Planet',
    titleAr: 'ماذا نقدم | التدريب والاستشارات والفرص | كوكب المؤثرين',
    descriptionEn: 'Five hubs for influencers: training, consultations, personal branding and brand opportunities, community and events, and knowledge.',
    descriptionAr: 'خمسة مراكز للمؤثرين: التعليم والاستشارات والنجومية والمجتمع والمعرفة. تعرّف على ما يقدمه كل مركز.',
    crumbEn: 'What we offer',
    crumbAr: 'ماذا نقدم',
    image: { url: '/assets/services/2.jpeg', width: 498, height: 464 },
    changefreq: 'monthly',
    priority: 0.9,
  },
  '/for-brands': {
    path: '/for-brands/',
    pageType: 'WebPage',
    titleEn: 'For Brands & Agencies | Partner with Influencer Planet',
    titleAr: 'للعلامات التجارية والوكالات | شراكات كوكب المؤثرين',
    descriptionEn:
      'Submit a campaign or partnership inquiry for brands and agencies: creator matching, ethical influencer marketing, corporate workshops, and specialized consultancy.',
    descriptionAr:
      'أرسل استفسار حملتك أو شراكتك للعلامات التجارية والوكالات: اختيار المؤثرين وتسويق أخلاقي وورش تدريبية واستشارات متخصصة.',
    crumbEn: 'For Brands',
    crumbAr: 'للعلامات التجارية',
    image: { url: '/assets/services/4.jpeg', width: 498, height: 550 },
    changefreq: 'monthly',
    priority: 0.9,
  },
  '/join': {
    path: '/join/',
    pageType: 'WebPage',
    titleEn: 'Join as an Influencer | Influencer Planet',
    titleAr: 'انضم كمؤثر | كوكب المؤثرين',
    descriptionEn: 'Join Influencer Planet for training, consultations, brand introductions and events. No minimum follower count, and only a short form to fill in.',
    descriptionAr: 'انضم إلى كوكب المؤثرين للحصول على التدريب والاستشارات والتعريف بالعلامات التجارية والفعاليات. لا حد أدنى للمتابعين، والنموذج قصير.',
    crumbEn: 'Join as an Influencer',
    crumbAr: 'انضم كمؤثر',
    image: { url: '/assets/services/3.jpeg', width: 520, height: 550 },
    changefreq: 'monthly',
    priority: 0.9,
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
    image: { url: '/assets/services/1.jpeg', width: 504, height: 504 },
    changefreq: 'monthly',
    priority: 0.7,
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
    image: { url: '/assets/aboutusMobile2.jpeg', width: 1280, height: 853 },
    changefreq: 'monthly',
    priority: 0.8,
  },
  '/join/instructor-consultant': {
    path: '/join/instructor-consultant/',
    pageType: 'WebPage',
    titleEn: 'Join as an Instructor or Consultant | Influencer Planet',
    titleAr: 'انضم كمدرب أو استشاري | كوكب المؤثرين',
    descriptionEn: 'Apply to train content creators or offer consultations through Influencer Planet’s hubs.',
    descriptionAr: 'قدّم طلبك لتدريب صنّاع المحتوى أو تقديم استشارات متخصصة عبر مراكز كوكب المؤثرين.',
    crumbEn: 'Join as an Instructor or Consultant',
    crumbAr: 'انضم كمدرب أو استشاري',
    image: { url: '/assets/aboutusMobile1.jpeg', width: 640, height: 357 },
    changefreq: 'monthly',
    priority: 0.7,
  },
  '/consultation-hub': {
    path: '/consultation-hub/',
    pageType: 'WebPage',
    titleEn: 'Consultation Hub | Advice for Influencers | Influencer Planet',
    titleAr: 'مركز الاستشارات | مشورة مهنية للمؤثرين | كوكب المؤثرين',
    descriptionEn:
      'One-to-one advice for influencers on career direction, personal branding, content strategy, brand partnerships and contracts.',
    descriptionAr:
      'استشارات فردية للمؤثرين حول المسار المهني والعلامة الشخصية واستراتيجية المحتوى والشراكات والعقود.',
    crumbEn: 'Consultation Hub',
    crumbAr: 'مركز الاستشارات',
    image: { url: '/assets/services/4.jpeg', width: 498, height: 550 },
    changefreq: 'monthly',
    priority: 0.8,
  },
  '/books': {
    path: '/books/',
    pageType: 'CollectionPage',
    titleEn: 'Books by Dr. Germien Amer | Influencer Planet',
    titleAr: 'كتب د. جرمين عامر | كوكب المؤثرين',
    descriptionEn:
      'Books by Dr. Germien Amer on influencer media, cybercrime, the metaverse and digital culture, in Arabic and English. Read about each one or request a copy.',
    descriptionAr:
      'كتب د. جرمين عامر عن إعلام المؤثرين والجريمة الإلكترونية والميتافيرس والثقافة الرقمية بالعربية والإنجليزية. اقرأ عن كل كتاب أو اطلب نسخة.',
    crumbEn: 'Books',
    crumbAr: 'الكتب',
    image: { url: '/assets/germien-amer-book-signing.jpg', width: 1268, height: 1241 },
    changefreq: 'monthly',
    priority: 0.8,
  },
  '/contact': {
    path: '/contact/',
    pageType: 'WebPage',
    titleEn: 'Contact Influencer Planet | Speaking, Media & Workshops',
    titleAr: 'تواصل معنا | دعوات التحدث والإعلام وورش العمل | كوكب المؤثرين',
    descriptionEn:
      'Invite Dr. Germien Amer to speak, ask about workshops and consultations, or send a media inquiry to Influencer Planet.',
    descriptionAr: 'ادعُ د. جرمين عامر للتحدث، أو اسأل عن ورش العمل والاستشارات، أو أرسل استفسارًا إعلاميًا إلى كوكب المؤثرين.',
    crumbEn: 'Contact',
    crumbAr: 'تواصل معنا',
    changefreq: 'yearly',
    priority: 0.7,
  },
  '/media-center': {
    path: '/media-center/',
    pageType: 'CollectionPage',
    titleEn: 'Media Center | News, Podcast & Events | Influencer Planet',
    titleAr: 'المركز الإعلامي | الأخبار والبودكاست والفعاليات | كوكب المؤثرين',
    descriptionEn:
      'The Influencer Planet media center: latest news, podcast episodes, event coverage and a direct contact for journalists and media organizations.',
    descriptionAr:
      'المركز الإعلامي لكوكب المؤثرين: أحدث الأخبار وحلقات البودكاست وتغطية الفعاليات وقناة تواصل مباشرة للصحفيين والمؤسسات الإعلامية.',
    crumbEn: 'Media Center',
    crumbAr: 'المركز الإعلامي',
    image: { url: '/assets/germien-amer-book-signing.jpg', width: 1268, height: 1241 },
    changefreq: 'monthly',
    priority: 0.8,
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
    image: { url: '/assets/services/1.jpeg', width: 504, height: 504 },
    changefreq: 'monthly',
    priority: 0.8,
  },
  '/educational-hub': {
    path: '/educational-hub/',
    pageType: 'WebPage',
    titleEn: 'Educational Hub | Influencer Training | Influencer Planet',
    titleAr: 'المركز التعليمي | تدريب المؤثرين | كوكب المؤثرين',
    descriptionEn:
      'Training programs, practical skills and professional guidance for aspiring and emerging influencers at the Influencer Planet Educational Hub.',
    descriptionAr:
      'برامج تدريبية ومهارات عملية وتوجيه مهني للمواهب الطموحة والمؤثرين الناشئين في المركز التعليمي لكوكب المؤثرين.',
    crumbEn: 'Educational Hub',
    crumbAr: 'المركز التعليمي',
    image: { url: '/assets/services/2.jpeg', width: 498, height: 464 },
    changefreq: 'monthly',
    priority: 0.8,
  },
  '/stardom-hub': {
    path: '/stardom-hub/',
    pageType: 'WebPage',
    titleEn: 'Stardom Hub | Personal Branding & Visibility | Influencer Planet',
    titleAr: 'مركز النجومية | العلامة الشخصية والظهور الإعلامي | كوكب المؤثرين',
    descriptionEn:
      'Personal branding, media visibility and career development for promising creators at the Influencer Planet Stardom Hub.',
    descriptionAr:
      'بناء العلامة الشخصية والظهور الإعلامي والتطوير المهني للمواهب الواعدة في مركز النجومية لكوكب المؤثرين.',
    crumbEn: 'Stardom Hub',
    crumbAr: 'مركز النجومية',
    image: { url: '/assets/services/3.jpeg', width: 520, height: 550 },
    changefreq: 'monthly',
    priority: 0.8,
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
    image: { url: '/assets/services/5.jpeg', width: 498, height: 550 },
    changefreq: 'monthly',
    priority: 0.8,
  },
  '/research': {
    path: '/research/',
    pageType: 'CollectionPage',
    titleEn: 'Research, Reports & Policy Frameworks | Influencer Planet',
    titleAr: 'الأبحاث والتقارير والأطر المهنية | كوكب المؤثرين',
    descriptionEn:
      'Scopus-indexed studies, ethical charters, collaboration contract models, books, and analytical reports on the digital influence industry.',
    descriptionAr:
      'دراسات مفهرسة في سكوبس ومواثيق أخلاقية ونماذج عقود تعاون وكتب وتقارير تحليلية حول صناعة التأثير الرقمي.',
    crumbEn: 'Research & Reports',
    crumbAr: 'الأبحاث والتقارير',
    image: { url: '/assets/services/1.jpeg', width: 504, height: 504 },
    changefreq: 'weekly',
    priority: 0.8,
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
    changefreq: 'yearly',
    priority: 0.4,
  },
  '/founder': {
    path: '/founder/',
    pageType: 'ProfilePage',
    titleEn: 'Dr. Germien Amer | Author, Media Leader & Founder',
    titleAr: 'د. جرمين عامر | كاتبة وإعلامية ومؤسِّسة كوكب المؤثرين',
    descriptionEn: 'Dr. Germien Amer: founder of Influencer Planet, Head of Corporate Communication at The United Bank, PhD in Mass Communication and author of seven published books.',
    descriptionAr: 'د. جرمين عامر مؤسِّسة كوكب المؤثرين، رئيس قطاع الاتصال المؤسسي في المصرف المتحد، دكتوراه في الإعلام ومؤلفة سبعة كتب منشورة.',
    crumbEn: 'Founder',
    crumbAr: 'المؤسسة',
    image: DEFAULT_IMAGE,
    changefreq: 'monthly',
    priority: 0.9,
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
    changefreq: 'yearly',
    priority: 0.8,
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
    changefreq: 'yearly',
    priority: 0.4,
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
    changefreq: 'yearly',
    priority: 0.6,
  },
  '/articles': {
    path: '/articles/',
    pageType: 'CollectionPage',
    titleEn: 'Articles on Digital Influence & Media Ethics | Influencer Planet',
    titleAr: 'مقالات التأثير الرقمي وأخلاقيات الإعلام | كوكب المؤثرين',
    descriptionEn:
      'Columns and analysis by Dr. Germien Amer on digital influence, the creator economy, AI literacy, corporate communication and media ethics.',
    descriptionAr:
      'مقالات وتحليلات د. جرمين عامر حول صناعة التأثير الرقمي واقتصاد صناع المحتوى ومحو أمية الذكاء الاصطناعي والاتصال المؤسسي وأخلاقيات الإعلام.',
    crumbEn: 'Articles',
    crumbAr: 'المقالات',
    changefreq: 'weekly',
    priority: 0.8,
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
    image: { url: '/assets/germien-amer-book-signing.jpg', width: 1268, height: 1241 },
    changefreq: 'weekly',
    priority: 0.7,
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
    changefreq: 'weekly',
    priority: 0.7,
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
    image: { url: '/assets/germien-amer-leaders-award.jpg', width: 1280, height: 700 },
    changefreq: 'weekly',
    priority: 0.7,
  },
};

const notFoundSeo: RouteSeo = {
  path: '/404/',
  pageType: 'WebPage',
  titleEn: 'Page not found | Influencer Planet',
  titleAr: 'الصفحة غير موجودة | كوكب المؤثرين',
  descriptionEn: 'The page you are looking for does not exist or has moved.',
  descriptionAr: 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها.',
  crumbEn: 'Not found',
  crumbAr: 'غير موجودة',
  changefreq: 'yearly',
  priority: 0,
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
    titleEn: `${detail.title} | Influencer Planet`,
    titleAr: `${detail.titleAr || detail.title} | كوكب المؤثرين`,
    descriptionEn: excerpt(detail.description),
    descriptionAr: excerpt(detail.descriptionAr || detail.description),
    crumbEn: detail.title,
    crumbAr: detail.titleAr || detail.title,
    image: image ? { url: image } : collection.image,
    changefreq: 'monthly',
    priority: 0.6,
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

export function buildHead(normalizedPath: string, lang: Lang, pageDetail?: ContentDetail | null): HeadTag[] {
  const { known, seo, detail } = resolveRoute(normalizedPath, pageDetail);
  const ar = lang === 'ar';
  const title = ar ? seo.titleAr : seo.titleEn;
  const description = ar ? seo.descriptionAr : seo.descriptionEn;
  const image = seo.image ?? DEFAULT_IMAGE;
  const url = pageUrl(seo, lang);

  const tags: HeadTag[] = [
    { tag: 'title', attrs: {}, content: title },
    { tag: 'meta', attrs: { name: 'description', content: description } },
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
      { tag: 'link', attrs: { rel: 'alternate', hreflang: 'ar', href: pageUrl(seo, 'ar') } },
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
      alternateName: SITE_NAME_AR,
      inLanguage: ['en', 'ar'],
      publisher: { '@id': ids.org },
    },
    {
      '@type': 'Organization',
      '@id': ids.org,
      name: SITE_NAME_EN,
      alternateName: SITE_NAME_AR,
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
      name: 'Dr. Germien Amer',
      alternateName: 'د. جرمين عامر',
      url: abs('/founder/'),
      image: abs(DEFAULT_IMAGE.url),
      jobTitle: 'Head of Corporate & Internal Communications',
      description:
        'Egyptian media and corporate communication leader, author of seven published books and researcher in influencer media; founder of Influencer Planet.',
      nationality: { '@type': 'Country', name: 'Egypt' },
      worksFor: { '@type': 'Organization', name: 'The United Bank' },
      hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'PhD in Mass Communication' },
      knowsAbout: [
        'Influencer media',
        'Creator economy',
        'Corporate communication',
        'Media ethics',
        'Digital literacy',
        'Artificial intelligence literacy',
      ],
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'The American University in Cairo' },
        { '@type': 'CollegeOrUniversity', name: 'Liverpool John Moores University' },
        { '@type': 'CollegeOrUniversity', name: 'Lincoln University College' },
      ],
      memberOf: [
        { '@type': 'Organization', name: 'General Union of Egyptian Writers' },
        { '@type': 'Organization', name: 'Arab Media Professionals Union' },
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

  if (normalizedPath === '/books') {
    for (const book of books) {
      graph.push({
        '@type': 'Book',
        name: ar ? book.titleAr : book.title,
        alternateName: ar ? book.title : book.titleAr,
        author: { '@id': ids.person },
        image: abs(book.imageUrl),
        inLanguage: ['ar', 'en'],
        datePublished: book.publishedOn.slice(0, 4),
        url,
      });
    }
  }

  if (normalizedPath === '/podcasts') {
    graph.push({
      '@type': 'PodcastSeries',
      name: '#Influencer_Planet',
      url,
      author: { '@id': ids.person },
      publisher: { '@type': 'Organization', name: 'Cairo Business Radio' },
    });
  }

  if (normalizedPath === '/') {
    graph.push({
      '@type': 'FAQPage',
      '@id': url + '#faq',
      inLanguage,
      mainEntity: faqs.map((faq) => ({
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

export function buildSitemap(lastmod: string, details: ContentDetail[] = []): string {
  const routes = [
    ...indexablePaths.map((path) => ({ seo: routeSeoMap[path], lastmod })),
    ...details.map((detail) => ({ seo: detailRouteSeo(detail), lastmod: detail.date.slice(0, 10) })),
  ];
  const entries = routes.flatMap(({ seo, lastmod }) => {
    const alternates = LANGS.map(
      (lang) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${pageUrl(seo, lang)}" />`,
    )
      .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl(seo, 'en')}" />`)
      .join('\n');
    return LANGS.map(
      (lang) => `  <url>
    <loc>${pageUrl(seo, lang)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${seo.changefreq}</changefreq>
    <priority>${seo.priority.toFixed(1)}</priority>
${alternates}
  </url>`,
    );
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
}

export function buildRobots(): string {
  return `# Influencer Planet — crawl rules
User-agent: *
Allow: /

# AI / answer-engine crawlers are welcome (see /llms.txt)
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
}
