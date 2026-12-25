/**
 * Membership application options (/join/ and its three sibling routes).
 * Each role has its own URL, form fields and copy; every application is sent to
 * the same `join-planet` endpoint with the answers listed in `description`.
 */
export type JoinRoleId = 'influencer' | 'research' | 'brand' | 'instructor';

export type Option = { en: string; ar: string };

export type JoinField = {
  name: string;
  /** Label used in the submitted application (always English). */
  summary: string;
  en: string;
  ar: string;
  type?: 'text' | 'url' | 'textarea' | 'select';
  options?: readonly Option[];
  placeholderEn?: string;
  placeholderAr?: string;
  required?: boolean;
  maxLength?: number;
  wide?: boolean;
};

export type JoinRole = {
  id: JoinRoleId;
  href: string;
  /** First line of the submitted application, so the team can tell requests apart. */
  tag: string;
  analyticsForm: string;
  titleEn: string;
  titleAr: string;
  shortEn: string;
  shortAr: string;
  introEn: string;
  introAr: string;
  image: string;
  imageAltEn: string;
  imageAltAr: string;
  benefits: readonly Option[];
  checklist: readonly Option[];
  sectionEn: string;
  sectionAr: string;
  fields: readonly JoinField[];
  /** The influencer–agency agreement only concerns influencers and brands. */
  needsCollaborationAgreement: boolean;
};

const contentCategories: readonly Option[] = [
  { en: 'Lifestyle & Culture', ar: 'أسلوب الحياة والثقافة' },
  { en: 'Business, Finance & Economy', ar: 'الأعمال والمال والاقتصاد' },
  { en: 'Technology, AI & Cybersecurity', ar: 'التكنولوجيا والذكاء الاصطناعي والأمن السيبراني' },
  { en: 'Education & Knowledge', ar: 'التعليم والمعرفة' },
  { en: 'Media, Journalism & Podcasting', ar: 'الإعلام والصحافة والبودكاست' },
  { en: 'Fashion, Beauty & Design', ar: 'الموضة والجمال والتصميم' },
  { en: 'Health, Wellness & Sports', ar: 'الصحة واللياقة والرياضة' },
  { en: 'Social Impact & Sustainability', ar: 'الأثر الاجتماعي والاستدامة' },
  { en: 'Entertainment & Creative Arts', ar: 'الترفيه والفنون الإبداعية' },
  { en: 'Other Specialization', ar: 'تخصص آخر' },
];

const followerTiers: readonly Option[] = [
  { en: 'Emerging Creator (Under 10K)', ar: 'صانع محتوى ناشئ (أقل من ١٠ آلاف)' },
  { en: 'Nano / Micro Influencer (10K – 100K)', ar: 'مؤثر نانو / مايكرو (١٠ آلاف – ١٠٠ ألف)' },
  { en: 'Mid-Tier Influencer (100K – 500K)', ar: 'مؤثر متوسط (١٠٠ ألف – ٥٠٠ ألف)' },
  { en: 'Macro Influencer (500K – 1M)', ar: 'مؤثر كبير (٥٠٠ ألف – مليون)' },
  { en: 'Mega Influencer (1M+)', ar: 'مؤثر ضخم (أكثر من مليون)' },
];

/** Types of consultation an applicant can request (or, for consultants, offer). */
export const consultationTypes: readonly Option[] = [
  { en: 'Career & Professional Development', ar: 'التطوير والمسار المهني' },
  { en: 'Personal Branding & Visibility', ar: 'بناء العلامة الشخصية والظهور الإعلامي' },
  { en: 'Content Strategy & Development', ar: 'استراتيجية المحتوى وتطويره' },
  { en: 'Brand Partnerships & Commercial Collaborations', ar: 'الشراكات والتعاون التجاري مع العلامات التجارية' },
  { en: 'Legal & Contract Guidance', ar: 'الجوانب القانونية والتعاقدية' },
  { en: 'Professional Ethics & Code of Conduct', ar: 'أخلاقيات المهنة وميثاق الشرف' },
  { en: 'Corporate & Media Communication', ar: 'الاتصال المؤسسي والإعلامي' },
  { en: 'Research & Academic Consultation', ar: 'استشارات بحثية وأكاديمية' },
  { en: 'Other Consultation', ar: 'استشارة أخرى' },
];

export const noConsultation: Option = {
  en: 'No consultation needed right now',
  ar: 'لا أحتاج إلى استشارة حالياً',
};
export const trainingOnly: Option = {
  en: 'Training only — no consultancy',
  ar: 'تدريب فقط — دون تقديم استشارات',
};

export const joinRoles: readonly JoinRole[] = [
  {
    id: 'influencer',
    href: '/join/',
    tag: '[Influencer Membership Application]',
    analyticsForm: 'join_as_influencer_page',
    titleEn: 'Join as an Influencer',
    titleAr: 'انضم كمؤثر',
    shortEn: 'For content creators at every level',
    shortAr: 'لصناع المحتوى والمؤثرين بمختلف مستوياتهم',
    introEn:
      'Apply directly in minutes to join our verified network of content creators, access professional training, consultancy, and ethical brand collaboration opportunities.',
    introAr:
      'قدّم طلبك مباشرة خلال دقائق للانضمام إلى شبكتنا المهنية من المؤثرين وصناع المحتوى، والاستفادة من التدريب والاستشارات وفرص التعاون الاحترافي.',
    image: '/assets/services/2.webp',
    imageAltEn: 'Learn to Influence — Training and Talent Discovery',
    imageAltAr: 'تعلّم التأثير — التدريب واكتشاف المواهب',
    benefits: [
      { en: 'Specialized training & talent development programs', ar: 'برامج تدريب وتطوير مواهب متخصصة' },
      { en: 'Personal branding, consultancy & media visibility', ar: 'بناء العلامة الشخصية والاستشارات والظهور الإعلامي' },
      { en: 'Ethical brand partnerships & industry events', ar: 'شراكات أخلاقية مع العلامات التجارية وفعاليات الصناعة' },
    ],
    checklist: [
      { en: 'Active social media account(s) that can be verified.', ar: 'حساب نشط واحد على الأقل يمكن التحقق منه.' },
      { en: 'Your main content category and audience overview.', ar: 'تحديد مجال المحتوى والجمهور المستهدف.' },
      { en: 'Optional 60–90 second introduction video link or file.', ar: 'رابط أو ملف اختياري لفيديو تعريفي (٦٠–٩٠ ثانية).' },
    ],
    sectionEn: 'Social Profiles & Audience',
    sectionAr: 'حسابات التواصل والجمهور',
    fields: [
      {
        name: 'creatorName',
        summary: 'Public / Creator Name',
        en: 'Public / Creator handle or name (optional)',
        ar: 'الاسم الإعلامي أو اسم الشهرة (اختياري)',
        placeholderEn: 'e.g. @sarahcreates',
        placeholderAr: 'مثال: @sarahcreates',
        maxLength: 120,
        wide: true,
      },
      {
        name: 'primarySocial',
        summary: 'Primary Social Profile',
        en: 'Primary social profile link',
        ar: 'رابط الحساب الرئيسي على مواقع التواصل',
        type: 'url',
        placeholderEn: 'https://www.instagram.com/yourhandle',
        placeholderAr: 'https://www.instagram.com/yourhandle',
        required: true,
        maxLength: 500,
        wide: true,
      },
      {
        name: 'additionalSocials',
        summary: 'Additional Profiles',
        en: 'Additional social profile links (TikTok, YouTube, LinkedIn, X)',
        ar: 'روابط حسابات إضافية (تيك توك، يوتيوب، لينكدإن، إكس)',
        type: 'textarea',
        placeholderEn: 'Paste one link per line…',
        placeholderAr: 'أضف رابطاً في كل سطر…',
        maxLength: 1500,
        wide: true,
      },
      { name: 'contentCategory', summary: 'Content Category', en: 'Content category', ar: 'مجال المحتوى', type: 'select', options: contentCategories, required: true },
      { name: 'followerTier', summary: 'Audience Tier', en: 'Audience size / tier', ar: 'حجم الجمهور / الفئة', type: 'select', options: followerTiers, required: true },
      {
        name: 'audienceInfo',
        summary: 'Audience Region & Demographics',
        en: 'Relevant audience information (region, age group, language)',
        ar: 'معلومات الجمهور (الدول، الفئة العمرية، اللغة)',
        placeholderEn: 'e.g. Egypt & GCC, ages 18–34, Arabic & English speaking',
        placeholderAr: 'مثال: مصر والخليج، الفئة العمرية ١٨–٣٤، محتوى عربي وإنجليزي',
        required: true,
        maxLength: 300,
        wide: true,
      },
    ],
    needsCollaborationAgreement: true,
  },
  {
    id: 'research',
    href: '/join/research-contributor/',
    tag: '[Research Contributor Application]',
    analyticsForm: 'join_as_research_contributor',
    titleEn: 'Join as a Research Contributor',
    titleAr: 'انضم كمساهم بحثي',
    shortEn: 'For researchers, academics & analysts',
    shortAr: 'للباحثين والأكاديميين والمحللين',
    introEn:
      'Contribute studies, reports, and analysis that advance knowledge of the digital influence industry and the creator economy.',
    introAr:
      'شارك بدراساتك وتقاريرك وتحليلاتك في إثراء المعرفة بصناعة التأثير الرقمي واقتصاد صناع المحتوى.',
    image: '/assets/services/1.webp',
    imageAltEn: 'Influencers Planet panel discussion with an audience',
    imageAltAr: 'جلسة نقاشية لكوكب المؤثرين بحضور جمهور',
    benefits: [
      { en: 'Propose research papers, reports & case studies', ar: 'تقديم أوراق بحثية وتقارير ودراسات حالة' },
      { en: 'Connect with experts, media professionals & creators', ar: 'التواصل مع الخبراء والإعلاميين وصناع المحتوى' },
      { en: 'Take part in knowledge exchange & collaborative initiatives', ar: 'المشاركة في تبادل المعرفة والمبادرات المشتركة' },
    ],
    checklist: [
      { en: 'Your affiliation and current academic or professional position.', ar: 'جهة الانتماء والصفة الأكاديمية أو المهنية الحالية.' },
      { en: 'Your research field and the type of contribution.', ar: 'مجال البحث ونوع المساهمة.' },
      { en: 'A short summary of the topic you would like to contribute.', ar: 'ملخص قصير للموضوع الذي ترغب في المساهمة به.' },
    ],
    sectionEn: 'Research Background & Contribution',
    sectionAr: 'الخلفية البحثية والمساهمة',
    fields: [
      { name: 'affiliation', summary: 'University / Institution', en: 'University / institution (or independent)', ar: 'الجامعة / المؤسسة (أو باحث مستقل)', placeholderEn: 'e.g. Cairo University', placeholderAr: 'مثال: جامعة القاهرة', required: true, maxLength: 200 },
      { name: 'position', summary: 'Degree / Position', en: 'Academic degree or position', ar: 'الدرجة العلمية أو الصفة الوظيفية', placeholderEn: 'e.g. PhD candidate, Lecturer', placeholderAr: 'مثال: باحث دكتوراه، مدرس جامعي', required: true, maxLength: 200 },
      {
        name: 'researchField',
        summary: 'Research Field',
        en: 'Research field',
        ar: 'مجال البحث',
        type: 'select',
        options: [
          { en: 'Media & Mass Communication', ar: 'الإعلام والاتصال الجماهيري' },
          { en: 'Influencer Marketing & Creator Economy', ar: 'تسويق المؤثرين واقتصاد صناع المحتوى' },
          { en: 'Media Ethics & Regulation', ar: 'أخلاقيات الإعلام والتشريعات' },
          { en: 'AI, Technology & Digital Literacy', ar: 'الذكاء الاصطناعي والتكنولوجيا ومحو الأمية الرقمية' },
          { en: 'Psychology, Sociology & Child Safety', ar: 'علم النفس والاجتماع وحماية الطفل' },
          { en: 'Other Field', ar: 'مجال آخر' },
        ],
        required: true,
      },
      {
        name: 'contributionType',
        summary: 'Contribution Type',
        en: 'Type of contribution',
        ar: 'نوع المساهمة',
        type: 'select',
        options: [
          { en: 'Research Paper', ar: 'ورقة بحثية' },
          { en: 'Report or Data Analysis', ar: 'تقرير أو تحليل بيانات' },
          { en: 'Case Study', ar: 'دراسة حالة' },
          { en: 'Analytical Article', ar: 'مقال تحليلي' },
          { en: 'Joint Research Project', ar: 'مشروع بحثي مشترك' },
        ],
        required: true,
      },
      { name: 'researchProfile', summary: 'Research Profile', en: 'Research profile link (Google Scholar, ORCID, LinkedIn — optional)', ar: 'رابط الملف البحثي (جوجل سكولار، أوركيد، لينكدإن — اختياري)', type: 'url', placeholderEn: 'https://...', placeholderAr: 'https://...', maxLength: 500, wide: true },
      { name: 'proposal', summary: 'Proposed Contribution', en: 'Summary of your proposed contribution', ar: 'ملخص المساهمة المقترحة', type: 'textarea', placeholderEn: 'Topic, main question, and current stage of the work…', placeholderAr: 'الموضوع والسؤال الرئيسي والمرحلة الحالية للعمل…', required: true, maxLength: 3000, wide: true },
    ],
    needsCollaborationAgreement: false,
  },
  {
    id: 'brand',
    href: '/join/brand-institution/',
    tag: '[Brand / Institution Membership Application]',
    analyticsForm: 'join_as_brand_institution',
    titleEn: 'Join as a Brand or Institution',
    titleAr: 'انضم كعلامة تجارية أو مؤسسة',
    shortEn: 'For companies, agencies & organizations',
    shortAr: 'للشركات والوكالات والمؤسسات',
    introEn:
      'Join a professional community that connects brands and institutions with credible creators, experts, and media professionals.',
    introAr:
      'انضم إلى مجتمع مهني يربط العلامات التجارية والمؤسسات بصناع محتوى موثوقين وخبراء وإعلاميين.',
    image: '/assets/aboutusMobile2.webp',
    imageAltEn: 'A team of men and women reviewing a marketing strategy together',
    imageAltAr: 'فريق من الرجال والسيدات يناقشون استراتيجية تسويق',
    benefits: [
      { en: 'Creator matching aligned with your sector and values', ar: 'ترشيح مؤثرين يتوافقون مع قطاعك وقيمك' },
      { en: 'Ethical disclosure & professional collaboration frameworks', ar: 'أطر تعاون مهنية وإفصاح أخلاقي' },
      { en: 'Workshops, events & knowledge partnerships', ar: 'ورش عمل وفعاليات وشراكات معرفية' },
    ],
    checklist: [
      { en: 'Accurate information about your organization.', ar: 'بيانات صحيحة ودقيقة عن المؤسسة.' },
      { en: 'The area of partnership you are interested in.', ar: 'مجال الشراكة الذي يهمك.' },
      { en: 'A short description of your objectives.', ar: 'وصف مختصر لأهدافك.' },
    ],
    sectionEn: 'Organization Details',
    sectionAr: 'بيانات المؤسسة',
    fields: [
      { name: 'organization', summary: 'Organization', en: 'Brand / institution name', ar: 'اسم العلامة التجارية / المؤسسة', placeholderEn: 'e.g. Horizon Media Agency', placeholderAr: 'مثال: وكالة هورايزون للإعلام', required: true, maxLength: 200 },
      { name: 'jobTitle', summary: 'Contact Job Title', en: 'Your job title', ar: 'المسمى الوظيفي', placeholderEn: 'e.g. Marketing Manager', placeholderAr: 'مثال: مدير التسويق', required: true, maxLength: 150 },
      {
        name: 'organizationType',
        summary: 'Organization Type',
        en: 'Type of organization',
        ar: 'نوع المؤسسة',
        type: 'select',
        options: [
          { en: 'Company or Brand', ar: 'شركة أو علامة تجارية' },
          { en: 'Advertising or Marketing Agency', ar: 'وكالة إعلانية أو تسويقية' },
          { en: 'Media Organization', ar: 'مؤسسة إعلامية' },
          { en: 'University or Educational Institution', ar: 'جامعة أو مؤسسة تعليمية' },
          { en: 'Government Entity', ar: 'جهة حكومية' },
          { en: 'Non-Profit Organization', ar: 'مؤسسة غير هادفة للربح' },
          { en: 'Other Organization', ar: 'جهة أخرى' },
        ],
        required: true,
      },
      {
        name: 'partnershipArea',
        summary: 'Partnership Area',
        en: 'Area of partnership',
        ar: 'مجال الشراكة',
        type: 'select',
        options: [
          { en: 'Influencer Campaigns', ar: 'حملات مع المؤثرين' },
          { en: 'Training & Workshops', ar: 'تدريب وورش عمل' },
          { en: 'Events & Sponsorship', ar: 'فعاليات ورعاية' },
          { en: 'Research & Knowledge Partnership', ar: 'شراكة بحثية ومعرفية' },
          { en: 'Media Partnership', ar: 'شراكة إعلامية' },
          { en: 'Other Partnership', ar: 'شراكة أخرى' },
        ],
        required: true,
      },
      { name: 'website', summary: 'Website / Official Page', en: 'Website or official page (optional)', ar: 'الموقع الإلكتروني أو الصفحة الرسمية (اختياري)', type: 'url', placeholderEn: 'https://...', placeholderAr: 'https://...', maxLength: 500, wide: true },
      { name: 'objectives', summary: 'Objectives', en: 'What would you like to achieve?', ar: 'ما الذي ترغبون في تحقيقه؟', type: 'textarea', placeholderEn: 'Your objectives, target audience, and expected timing…', placeholderAr: 'الأهداف والجمهور المستهدف والتوقيت المتوقع…', required: true, maxLength: 3000, wide: true },
    ],
    needsCollaborationAgreement: true,
  },
  {
    id: 'instructor',
    href: '/join/instructor-consultant/',
    tag: '[Instructor / Consultant Application]',
    analyticsForm: 'join_as_instructor_consultant',
    titleEn: 'Join as an Instructor or Consultant',
    titleAr: 'انضم كمدرب أو استشاري',
    shortEn: 'For trainers, mentors & experts',
    shortAr: 'للمدربين والموجهين والخبراء',
    introEn:
      'Share your expertise by training creators or offering specialized consultations across our hubs.',
    introAr:
      'شارك خبراتك من خلال تدريب صناع المحتوى أو تقديم استشارات متخصصة عبر مراكزنا.',
    image: '/assets/aboutusMobile1.webp',
    imageAltEn: 'A male presenter speaking to camera in a studio',
    imageAltAr: 'مقدم محتوى يتحدث أمام الكاميرا داخل استوديو',
    benefits: [
      { en: 'Train aspiring and established influencers', ar: 'تدريب المؤثرين الطموحين والمحترفين' },
      { en: 'Offer consultations in your area of expertise', ar: 'تقديم استشارات في مجال تخصصك' },
      { en: 'Join a network of experts & media professionals', ar: 'الانضمام إلى شبكة من الخبراء والإعلاميين' },
    ],
    checklist: [
      { en: 'Your specialization and years of experience.', ar: 'التخصص وعدد سنوات الخبرة.' },
      { en: 'A link to your professional profile.', ar: 'رابط الملف المهني.' },
      { en: 'The topics you can teach or advise on.', ar: 'الموضوعات التي يمكنك التدريب أو الاستشارة فيها.' },
    ],
    sectionEn: 'Experience & Expertise',
    sectionAr: 'الخبرات والتخصص',
    fields: [
      {
        name: 'engagement',
        summary: 'Applying As',
        en: 'I am applying as',
        ar: 'أتقدم بصفتي',
        type: 'select',
        options: [
          { en: 'Instructor', ar: 'مدرب' },
          { en: 'Consultant', ar: 'استشاري' },
          { en: 'Both Instructor and Consultant', ar: 'مدرب واستشاري معاً' },
        ],
        required: true,
      },
      {
        name: 'experience',
        summary: 'Years of Experience',
        en: 'Years of experience',
        ar: 'سنوات الخبرة',
        type: 'select',
        options: [
          { en: 'Under 3 years', ar: 'أقل من ٣ سنوات' },
          { en: '3 – 7 years', ar: '٣ – ٧ سنوات' },
          { en: '8 – 15 years', ar: '٨ – ١٥ سنة' },
          { en: 'Over 15 years', ar: 'أكثر من ١٥ سنة' },
        ],
        required: true,
      },
      { name: 'specialization', summary: 'Specialization', en: 'Specialization', ar: 'التخصص', placeholderEn: 'e.g. Content strategy', placeholderAr: 'مثال: استراتيجية المحتوى', required: true, maxLength: 200 },
      { name: 'languages', summary: 'Languages', en: 'Languages you work in', ar: 'لغات العمل', placeholderEn: 'e.g. Arabic, English', placeholderAr: 'مثال: العربية والإنجليزية', required: true, maxLength: 150 },
      { name: 'professionalProfile', summary: 'Professional Profile', en: 'Professional profile link (LinkedIn or website)', ar: 'رابط الملف المهني (لينكدإن أو موقع إلكتروني)', type: 'url', placeholderEn: 'https://...', placeholderAr: 'https://...', required: true, maxLength: 500, wide: true },
      { name: 'topics', summary: 'Topics & Background', en: 'Topics you can cover and a short background', ar: 'الموضوعات التي يمكنك تقديمها ونبذة عن خبراتك', type: 'textarea', placeholderEn: 'Courses, workshops, certifications, previous clients…', placeholderAr: 'الدورات وورش العمل والشهادات والخبرات السابقة…', required: true, maxLength: 3000, wide: true },
    ],
    needsCollaborationAgreement: false,
  },
];
