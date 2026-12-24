import type { Text } from './text';

/**
 * The four ways to join. Each has its own URL, but they share one short form;
 * every application goes to the `join-planet` endpoint, tagged with its role.
 */
export type JoinRoleId = 'influencer' | 'research' | 'brand' | 'instructor';

export type JoinRole = {
  id: JoinRoleId;
  href: string;
  /** First line of the submitted application, so the team can tell requests apart. */
  tag: string;
  analyticsForm: string;
  /** Short name used in the picker. */
  name: Text;
  title: Text;
  forWhom: Text;
  intro: Text;
  image: string;
  imagePosition?: string;
  alt: Text;
  benefits: readonly Text[];
  /** The single role-specific question. */
  link: { label: Text; hint: Text; placeholder: string; required: boolean };
  /** The influencer–agency agreement only concerns influencers and brands. */
  needsCollaborationAgreement: boolean;
};

export const joinRoles: readonly JoinRole[] = [
  {
    id: 'influencer',
    href: '/join/',
    tag: '[Influencer Membership Application]',
    analyticsForm: 'join_as_influencer_page',
    name: { en: 'Influencer', ar: 'مؤثر' },
    title: { en: 'Join as an influencer', ar: 'انضم كمؤثر' },
    forWhom: { en: 'You create content, at any level', ar: 'تصنع محتوى، أيًّا كان مستواك' },
    intro: {
      en: 'Get training, personal advice and introductions to brands. There is no minimum follower count, and basic registration is free during the launch phase.',
      ar: 'احصل على تدريب ومشورة خاصة وتعريف بالعلامات التجارية. لا يوجد حد أدنى لعدد المتابعين، والتسجيل الأساسي مجاني في مرحلة الإطلاق.',
    },
    image: '/assets/mobile2.webp',
    alt: { en: 'A content creator sitting in his studio', ar: 'صانع محتوى يجلس داخل الاستوديو' },
    benefits: [
      { en: 'Training and workshops', ar: 'تدريب وورش عمل' },
      { en: 'Consultations on your career, brand and contracts', ar: 'استشارات حول مسيرتك وعلامتك الشخصية وعقودك' },
      { en: 'Introductions to brands that fit your content', ar: 'تعريف بعلامات تجارية تناسب محتواك' },
      { en: 'Events and a professional community', ar: 'فعاليات ومجتمع مهني' },
    ],
    link: {
      label: { en: 'Link to your main social account', ar: 'رابط حسابك الرئيسي على مواقع التواصل' },
      hint: { en: 'Instagram, TikTok, YouTube or any other platform.', ar: 'إنستجرام أو تيك توك أو يوتيوب أو أي منصة أخرى.' },
      placeholder: 'https://www.instagram.com/yourname',
      required: true,
    },
    needsCollaborationAgreement: true,
  },
  {
    id: 'brand',
    href: '/join/brand-institution/',
    tag: '[Brand / Institution Membership Application]',
    analyticsForm: 'join_as_brand_institution',
    name: { en: 'Brand or institution', ar: 'علامة تجارية أو مؤسسة' },
    title: { en: 'Join as a brand or institution', ar: 'انضم كعلامة تجارية أو مؤسسة' },
    forWhom: { en: 'You want to work with credible creators', ar: 'تريد التعاون مع صنّاع محتوى موثوقين' },
    intro: {
      en: 'Meet creators, experts and media professionals who follow a clear code of conduct.',
      ar: 'تعرّف على صنّاع محتوى وخبراء وإعلاميين يلتزمون بميثاق شرف واضح.',
    },
    image: '/assets/aboutusMobile2.webp',
    alt: { en: 'A team planning a marketing strategy together', ar: 'فريق يخطط معًا لاستراتيجية تسويق' },
    benefits: [
      { en: 'Creators matched to your sector and values', ar: 'صنّاع محتوى يناسبون قطاعك وقيمك' },
      { en: 'Clear rules on disclosure and collaboration', ar: 'قواعد واضحة للإفصاح والتعاون' },
      { en: 'Workshops, events and research partnerships', ar: 'ورش عمل وفعاليات وشراكات بحثية' },
    ],
    link: {
      label: { en: 'Your organisation’s website or page', ar: 'موقع مؤسستك أو صفحتها الرسمية' },
      hint: { en: 'So we know who you represent.', ar: 'لنعرف الجهة التي تمثلها.' },
      placeholder: 'https://www.example.com',
      required: true,
    },
    needsCollaborationAgreement: true,
  },
  {
    id: 'research',
    href: '/join/research-contributor/',
    tag: '[Research Contributor Application]',
    analyticsForm: 'join_as_research_contributor',
    name: { en: 'Researcher', ar: 'باحث' },
    title: { en: 'Join as a research contributor', ar: 'انضم كمساهم بحثي' },
    forWhom: { en: 'You study media, creators or audiences', ar: 'تدرس الإعلام أو صنّاع المحتوى أو الجمهور' },
    intro: {
      en: 'Share studies, reports and analysis that help people understand the influence industry.',
      ar: 'شارك دراساتك وتقاريرك وتحليلاتك لفهم أعمق لصناعة التأثير.',
    },
    image: '/assets/mobile1.webp',
    alt: { en: 'A globe of icons beside a notebook and a microphone', ar: 'كرة أرضية من الأيقونات بجوار دفتر وميكروفون' },
    benefits: [
      { en: 'Propose papers, reports and case studies', ar: 'تقديم أوراق بحثية وتقارير ودراسات حالة' },
      { en: 'Meet experts, journalists and creators', ar: 'التواصل مع خبراء وإعلاميين وصنّاع محتوى' },
      { en: 'Take part in joint projects', ar: 'المشاركة في مشروعات مشتركة' },
    ],
    link: {
      label: { en: 'Link to your research profile (optional)', ar: 'رابط ملفك البحثي (اختياري)' },
      hint: { en: 'Google Scholar, ORCID or LinkedIn.', ar: 'جوجل سكولار أو أوركيد أو لينكدإن.' },
      placeholder: 'https://orcid.org/…',
      required: false,
    },
    needsCollaborationAgreement: false,
  },
  {
    id: 'instructor',
    href: '/join/instructor-consultant/',
    tag: '[Instructor / Consultant Application]',
    analyticsForm: 'join_as_instructor_consultant',
    name: { en: 'Instructor or consultant', ar: 'مدرب أو استشاري' },
    title: { en: 'Join as an instructor or consultant', ar: 'انضم كمدرب أو استشاري' },
    forWhom: { en: 'You can train or advise creators', ar: 'يمكنك تدريب صنّاع المحتوى أو إرشادهم' },
    intro: {
      en: 'Train creators, or advise them in the field you know best.',
      ar: 'درّب صنّاع المحتوى، أو قدّم لهم المشورة في المجال الذي تتقنه.',
    },
    image: '/assets/aboutusMobile1.webp',
    alt: { en: 'A presenter speaking into a studio microphone', ar: 'مقدّم يتحدث في ميكروفون الاستوديو' },
    benefits: [
      { en: 'Teach new and established influencers', ar: 'تدريب المؤثرين الجدد والمحترفين' },
      { en: 'Offer consultations in your own field', ar: 'تقديم استشارات في مجال تخصصك' },
      { en: 'Join a network of experts and journalists', ar: 'الانضمام إلى شبكة من الخبراء والإعلاميين' },
    ],
    link: {
      label: { en: 'Link to your professional profile (optional)', ar: 'رابط ملفك المهني (اختياري)' },
      hint: { en: 'LinkedIn or your own website.', ar: 'لينكدإن أو موقعك الخاص.' },
      placeholder: 'https://www.linkedin.com/in/…',
      required: false,
    },
    needsCollaborationAgreement: false,
  },
];

/** What happens after someone applies. Used on the home and join pages. */
export const joinSteps: readonly { title: Text; text: Text }[] = [
  {
    title: { en: 'Send the short form', ar: 'أرسل النموذج القصير' },
    text: { en: 'Your name, how to reach you and one link.', ar: 'اسمك ووسيلة التواصل معك ورابط واحد.' },
  },
  {
    title: { en: 'We review it', ar: 'نراجع طلبك' },
    text: { en: 'Our team reads your application and checks your link.', ar: 'يقرأ فريقنا طلبك ويتحقق من الرابط.' },
  },
  {
    title: { en: 'We message you on WhatsApp', ar: 'نراسلك على واتساب' },
    text: { en: 'We tell you the next step and answer your questions.', ar: 'نخبرك بالخطوة التالية ونجيب عن أسئلتك.' },
  },
];
