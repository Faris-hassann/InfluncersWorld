/**
 * Research and courses shown in the Educational Hub. Every fact comes from the
 * press releases supplied for each item; photos live in
 * public/assets/educational-hub/{research,courses}/<folder>/.
 */
export type Text = { en: string; ar: string };

export type ProgramImage = { src: string; width: number; height: number; alt: Text; /** Part kept visible when a card crops the photo. */ focus?: string };

export type Coverage = Text & {
  source: Text;
  /** External page. */
  href?: string;
  /** News record on this site. */
  newsId?: number;
};

export type Program = {
  kind: 'research' | 'courses';
  slug: string;
  badge: Text;
  title: Text;
  seoTitle: Text;
  summary: Text;
  date: Text;
  facts: readonly { label: Text; value: Text }[];
  overview: readonly Text[];
  outlineTitle: Text;
  outline: readonly { title: Text; text: Text }[];
  pointsTitle: Text;
  points: readonly Text[];
  /** Publisher's page of a study. */
  paper?: { href: string; doi: string; journal: string; published: string; volume: string; issue: string; pages: string; issn: string };
  images: readonly ProgramImage[];
  coverage: readonly Coverage[];
};

const folder = '/assets/educational-hub';
const photo = (path: string, width: number, height: number, en: string, ar: string): ProgramImage => ({
  src: `${folder}/${path}`,
  width,
  height,
  alt: { en, ar },
});

/** Small copy for photo grids; only the Educational Hub folders have one. */
export const smallImage = (src: string) => (src.startsWith(folder) ? src.replace(/\.webp$/, '-640.webp') : src);

const cairo = (en: string, ar: string): Text => ({ en: `Press release, Cairo, ${en}`, ar: `بيان صحفي، القاهرة، ${ar}` });
const label = {
  date: { en: 'Date', ar: 'التاريخ' },
  host: { en: 'Organizer', ar: 'الجهة المنظمة' },
  place: { en: 'Place', ar: 'المكان' },
  role: { en: 'Dr. Germien Amer’s role', ar: 'دور د. جرمين عامر' },
  audience: { en: 'Who it was for', ar: 'الجمهور المستهدف' },
} as const;

const mti: Text = {
  en: 'Faculty of Mass Communication, Modern University for Technology and Information (MTI)',
  ar: 'كلية الإعلام، الجامعة الحديثة للتكنولوجيا والمعلومات (MTI)',
};

const c2 = (n: number, en: string, ar: string, width = 1280, height = 960) => photo(`courses/course-2/${n}.webp`, width, height, en, ar);
const audience: [string, string] = ['Students listening during the influence industry seminar at MTI', 'طلاب يتابعون ندوة صناعة التأثير في الجامعة الحديثة'];
const group: [string, string] = ['Dr. Germien Amer with students and faculty after the MTI seminar', 'د. جرمين عامر مع الطلاب وأعضاء هيئة التدريس بعد الندوة'];
const speaking: [string, string] = ['Dr. Germien Amer speaking at the MTI seminar', 'د. جرمين عامر تتحدث خلال الندوة في الجامعة الحديثة'];

export const programs: readonly Program[] = [
  {
    kind: 'research',
    slug: 'ai-influencers-generation-alpha',
    badge: { en: 'Conference paper', ar: 'ورقة بحثية في مؤتمر علمي' },
    title: {
      en: 'The Impact of AI-Powered Digital Influencers on Shaping Generation Alpha’s Awareness',
      ar: 'أثر المؤثرين الرقميين المدعومين بالذكاء الاصطناعي في تشكيل وعي جيل ألفا',
    },
    seoTitle: { en: 'AI Influencers and Generation Alpha | Germien Amer Research', ar: 'أثر المؤثرين الرقميين في وعي جيل ألفا | بحث جرمين عامر' },
    summary: {
      en: 'How virtual influencers powered by artificial intelligence shape what children born from 2012 to 2024 know, believe and do.',
      ar: 'كيف يشكل المؤثرون الافتراضيون المدعومون بالذكاء الاصطناعي وعي مواليد ٢٠١٢ إلى ٢٠٢٤ واتجاهاتهم وسلوكهم.',
    },
    date: { en: 'July 2026', ar: 'يوليو ٢٠٢٦' },
    facts: [
      { label: label.date, value: { en: 'July 2026', ar: 'يوليو ٢٠٢٦' } },
      { label: { en: 'Presented at', ar: 'المؤتمر' }, value: { en: 'Fifth Scientific Conference, Faculty of Mass Communication and Applied Languages, Nahda University', ar: 'المؤتمر العلمي الخامس لكلية الإعلام واللغات التطبيقية بجامعة النهضة' } },
      { label: { en: 'Conference theme', ar: 'شعار المؤتمر' }, value: { en: 'Governance of Artificial Intelligence and Social Media', ar: 'حوكمة الذكاء الاصطناعي ووسائل التواصل الاجتماعي' } },
      { label: { en: 'Session', ar: 'الجلسة' }, value: { en: 'Third research session, chaired by Prof. Hanan Gunaid, Prof. Sara El-Maghraby and Dr. Amany Farouk Abdel Aziz', ar: 'الجلسة البحثية الثالثة برئاسة أ.د. حنان جنيد وأ.د. سارة المغربي ود. أماني فاروق عبد العزيز' } },
      { label: { en: 'Conference patrons', ar: 'رعاية المؤتمر' }, value: { en: 'Prof. Hossam El-Mallahy, President of Nahda University; Prof. Heba Allah El-Samary, Dean of the Faculty; Dr. Maha Fathy, Vice Dean for Graduate Studies and Research', ar: 'أ.د. حسام الملاحي رئيس جامعة النهضة، وأ.د. هبة الله السمري عميد الكلية، ود. مها فتحي وكيل الكلية لشئون الدراسات العليا والبحوث' } },
    ],
    overview: [
      {
        en: 'Artificial intelligence has produced a new generation of virtual influencers who create content and talk to audiences in ways that closely imitate people. This paper asks how much influence they have on awareness, attitudes and behaviour, especially among Generation Alpha, the first generation to grow up with a digital environment supported by artificial intelligence.',
        ar: 'أفرز الذكاء الاصطناعي جيلاً جديداً من المؤثرين الافتراضيين القادرين على إنتاج المحتوى والتفاعل مع الجمهور بأساليب تحاكي السلوك البشري. يتناول البحث حجم تأثيرهم في تشكيل الوعي والاتجاهات والسلوكيات، ولا سيما لدى جيل ألفا، أول جيل ينشأ ويتفاعل منذ طفولته مع بيئة رقمية مدعومة بالذكاء الاصطناعي.',
      },
      {
        en: 'It follows how these figures moved from computer-generated characters to personalities run by generative AI that publish interactive content around the clock and in several languages. Examples in the paper are Lil Miquela, Noonoouri, Aitana López, Shudu and Laila Kenza.',
        ar: 'ويتتبع البحث تطورهم من شخصيات افتراضية معتمدة على الرسوم الحاسوبية إلى شخصيات رقمية مدعومة بالذكاء الاصطناعي التوليدي، قادرة على إنتاج محتوى تفاعلي على مدار الساعة بلغات مختلفة، ومنها ليل ميكويلا ونونوري وأيتانا لوبيز وشودو وليلى كنزا.',
      },
    ],
    outlineTitle: { en: 'What the paper covers', ar: 'محاور البحث' },
    outline: [
      { title: { en: 'AI-powered digital influencers', ar: 'المؤثرون الرقميون المدعومون بالذكاء الاصطناعي' }, text: { en: 'What they are and how they developed.', ar: 'المفهوم ومراحل التطور.' } },
      { title: { en: 'Generation Alpha', ar: 'خصائص جيل ألفا' }, text: { en: 'Reliance on digital platforms, interactive learning and heavy use of social media content.', ar: 'الاعتماد على المنصات الرقمية وأنماط التعلم التفاعلي والاستهلاك المكثف لمحتوى وسائل التواصل.' } },
      { title: { en: 'Areas of influence', ar: 'مجالات التأثير' }, text: { en: 'Beyond marketing: educational, environmental, social, consumer and political awareness, health and sustainability.', ar: 'ما يتجاوز التسويق: الوعي التعليمي والبيئي والاجتماعي والاستهلاكي والسياسي، والثقافة الصحية والاستدامة.' } },
      { title: { en: 'Risks', ar: 'المخاطر' }, text: { en: 'Misleading information, algorithmic bias, lack of transparency and children’s privacy.', ar: 'المعلومات المضللة والتحيز الخوارزمي وغياب الشفافية وخصوصية الأطفال.' } },
    ],
    pointsTitle: { en: 'Conclusions and recommendations', ar: 'النتائج والتوصيات' },
    points: [
      { en: 'Digital influencers are one of the most important coming changes in digital communication.', ar: 'المؤثرون الرقميون أحد أهم التحولات المستقبلية في مجال الاتصال الرقمي.' },
      { en: 'Clear laws and ethical rules are needed, in line with international standards for AI ethics.', ar: 'ضرورة وضع أطر تشريعية وأخلاقية واضحة تلتزم بالمعايير الدولية لأخلاقيات الذكاء الاصطناعي.' },
      { en: 'Children and parents both need stronger digital literacy.', ar: 'تعزيز الثقافة الرقمية لدى الأطفال وأولياء الأمور.' },
      { en: 'Dr. Amer calls for a professional code of ethics for influencers and a national body to organize and develop the profession.', ar: 'تدعو د. جرمين عامر إلى إعداد ميثاق شرف مهني وأخلاقي للمؤثرين، وإنشاء كيان وطني ينظم المهنة ويطورها.' },
      { en: 'She adds that Egypt has what it takes to become a regional centre for digital content.', ar: 'وتؤكد أن مصر تمتلك المقومات اللازمة لتصبح مركزاً إقليمياً لصناعة المحتوى الرقمي.' },
    ],
    images: [
      { ...photo('research/research-1/2.webp', 957, 1280, 'Dr. Germien Amer receives a certificate at the Nahda University conference on AI governance', 'د. جرمين عامر تتسلم شهادة في مؤتمر جامعة النهضة حول حوكمة الذكاء الاصطناعي'), focus: '50% 72%' },
      { ...photo('research/research-1/1.webp', 760, 1280, 'Dr. Germien Amer with the session chairs at the Nahda University conference', 'د. جرمين عامر مع رئيسات الجلسة في مؤتمر جامعة النهضة'), focus: '50% 68%' },
    ],
    coverage: [
      { en: 'Germien Amer takes part in the Fifth Scientific Conference of Nahda University with a paper on digital influencers and Generation Alpha', ar: 'جرمين عامر تشارك في المؤتمر العلمي الخامس لجامعة النهضة ببحث حول تأثير المؤثرين الرقميين في تشكيل وعي جيل ألفا', source: cairo('16 July 2026', '١٦ يوليو ٢٠٢٦') },
    ],
  },
  {
    kind: 'research',
    slug: 'social-media-cybersecurity-generation-alpha',
    badge: { en: 'Journal article', ar: 'دراسة في مجلة علمية' },
    title: {
      en: 'The Effect of Social Media on the Rise of Cybersecurity Crimes among Generation Alpha',
      ar: 'تأثير وسائل التواصل الاجتماعي على تصاعد جرائم الأمن السيبراني لدى جيل ألفا',
    },
    seoTitle: { en: 'Social Media & Cybercrime among Generation Alpha | Study', ar: 'السوشيال ميديا وجرائم الأمن السيبراني لدى جيل ألفا | دراسة' },
    summary: {
      en: 'A published study on the link between frequent social media use and the online dangers children face, and what parents, schools and platforms can do.',
      ar: 'دراسة منشورة عن العلاقة بين كثافة استخدام وسائل التواصل والمخاطر الرقمية التي يتعرض لها الأطفال، ودور الأسرة والمدرسة والمنصات.',
    },
    date: { en: 'August 2026', ar: 'أغسطس ٢٠٢٦' },
    facts: [
      { label: { en: 'Published in', ar: 'جهة النشر' }, value: { en: 'Journal of Intelligent Decision Making and Information Science (JIDMIS)', ar: 'دورية صناع القرار الذكي وعلوم تكنولوجيا المعلومات (JIDMIS)' } },
      { label: { en: 'Issue', ar: 'العدد' }, value: { en: 'Volume 3, issue 7s, August 2026, pages 333–358', ar: 'المجلد ٣، العدد 7s، أغسطس ٢٠٢٦، الصفحات ٣٣٣–٣٥٨' } },
      { label: { en: 'Indexing', ar: 'الفهرسة' }, value: { en: 'Scopus', ar: 'سكوبس (Scopus)' } },
      { label: { en: 'Author', ar: 'الباحثة' }, value: { en: 'Dr. Germien Amer', ar: 'د. جرمين عامر' } },
      { label: { en: 'Language', ar: 'اللغة' }, value: { en: 'English', ar: 'الإنجليزية' } },
      { label: { en: 'DOI', ar: 'المعرف الرقمي (DOI)' }, value: { en: '10.59543/jidmis.v3.1690', ar: '10.59543/jidmis.v3.1690' } },
    ],
    overview: [
      {
        en: 'Generation Alpha, born between 2012 and 2024, is the first generation to grow up inside the digital environment. The study looks at the dangers these children meet there when parental supervision, institutional oversight and digital security awareness are missing.',
        ar: 'جيل ألفا، مواليد ٢٠١٢ إلى ٢٠٢٤، هو أول جيل ينشأ داخل البيئة الرقمية. تتناول الدراسة المخاطر التي يتعرض لها هؤلاء الأطفال في ظل غياب الرقابة الأبوية والمؤسسية وثقافة الأمن الرقمي.',
      },
      {
        en: 'It uses a descriptive and analytical design, with a structured questionnaire on social media habits, exposure to cyber threats, digital awareness and parental supervision.',
        ar: 'اعتمدت الدراسة على المنهج الوصفي التحليلي، واستخدمت استبياناً منظماً حول أنماط استخدام وسائل التواصل والتعرض للتهديدات السيبرانية والوعي الرقمي والإشراف الأبوي.',
      },
    ],
    outlineTitle: { en: 'What the study covers', ar: 'محاور الدراسة' },
    outline: [
      { title: { en: 'Digital dangers', ar: 'المخاطر الرقمية' }, text: { en: 'Cyberbullying, online harassment, phishing, identity theft and content unsuitable for children.', ar: 'التنمر الإلكتروني والمضايقات ومحاولات التصيد وسرقة الهوية والمحتوى غير الملائم لأعمار الأطفال.' } },
      { title: { en: 'Skills are not the same as awareness', ar: 'المهارة لا تعني الوعي' }, text: { en: 'A child with stronger technical skills may explore more, and so meet more unsafe content.', ar: 'قد تؤدي زيادة المهارات التقنية إلى مزيد من الاستكشاف، وبالتالي زيادة التعرض لمحتوى غير آمن.' } },
      { title: { en: 'Who protects the child', ar: 'من يحمي الطفل' }, text: { en: 'The roles of parents, schools, regulators and digital platforms.', ar: 'أدوار الأسرة والمؤسسات التعليمية والجهات الرقابية والمنصات الرقمية.' } },
      { title: { en: 'Digital empowerment', ar: 'التمكين الرقمي' }, text: { en: 'Teaching children to notice danger, protect their data, respond to harassment or fraud and report it.', ar: 'تعليم الطفل اكتشاف المخاطر وحماية بياناته والتصرف عند المضايقات أو الاحتيال والإبلاغ عنها.' } },
    ],
    pointsTitle: { en: 'Findings and recommendations', ar: 'النتائج والتوصيات' },
    points: [
      { en: 'Frequent social media use is significantly related to greater exposure to cybersecurity risks.', ar: 'توجد علاقة دالة بين كثافة استخدام وسائل التواصل وزيادة التعرض لمخاطر الأمن السيبراني.' },
      { en: 'Low cybersecurity awareness and limited parental supervision are the main factors that make children vulnerable.', ar: 'ضعف الوعي بالأمن السيبراني ومحدودية الإشراف الأبوي أبرز العوامل التي تزيد تعرض الأطفال للخطر.' },
      { en: 'Digital safety education should begin early.', ar: 'ضرورة البدء المبكر في تعليم السلامة الرقمية.' },
      { en: 'Platforms and policymakers should protect children’s privacy through safe design of software and apps.', ar: 'تشجيع المنصات وصناع القرار على حماية خصوصية الأطفال عبر التصميم الآمن للبرامج والتطبيقات.' },
      { en: 'More research is needed at each stage of childhood and across different platforms.', ar: 'الحاجة إلى مزيد من الأبحاث عبر مراحل نمو الطفل المختلفة وبين المنصات.' },
    ],
    paper: {
      href: 'https://jidmis.org/index.php/jidmis/article/view/1690',
      doi: '10.59543/jidmis.v3.1690',
      journal: 'Journal of Intelligent Decision Making and Information Science',
      published: '2026-08-14',
      volume: '3',
      issue: '7s',
      pages: '333-358',
      issn: '3079-0875',
    },
    images: [
      { src: '/assets/founder/germien-amer-portrait.webp', width: 780, height: 984, focus: '50% 45%', alt: { en: 'Dr. Germien Amer, author of the study', ar: 'د. جرمين عامر، صاحبة الدراسة' } },
      { src: '/assets/founder/germien-amer-book-signing.webp', width: 1268, height: 1241, alt: { en: 'Dr. Germien Amer at her desk', ar: 'د. جرمين عامر على مكتبها' } },
      { src: '/assets/founder/germien-amer-leaders-award.webp', width: 1280, height: 700, alt: { en: 'Dr. Germien Amer receiving an award from the Leaders Platform', ar: 'د. جرمين عامر تتسلم جائزة منصة القادة' } },
    ],
    coverage: [
      { en: 'Scopus platform publishes research by Germien Amer on cybersecurity risks and Generation Alpha', ar: 'منصة سكوبس الدولية تنشر بحثاً علمياً لجرمين عامر عن مخاطر الأمن السيبراني وجيل ألفا', source: { en: 'Influencer Planet news, 24 August 2026', ar: 'أخبار كوكب المؤثرين، ٢٤ أغسطس ٢٠٢٦' }, newsId: 4 },
      { en: 'Read the study on the journal’s website', ar: 'اقرأ الدراسة على موقع المجلة العلمية', source: { en: 'JIDMIS, in English', ar: 'مجلة JIDMIS، بالإنجليزية' }, href: 'https://jidmis.org/index.php/jidmis/article/view/1690' },
    ],
  },
  {
    kind: 'courses',
    slug: 'microphone-star-podcast-workshops',
    badge: { en: 'Workshops', ar: 'ورش عمل' },
    title: { en: 'Microphone Star: Podcast and Content Creation Workshops', ar: 'نجم الميكروفون: ورش البودكاست وصناعة المحتوى' },
    seoTitle: { en: 'Podcast & Content Creation Workshops | Influencer Planet', ar: 'ورش البودكاست وصناعة المحتوى | كوكب المؤثرين' },
    summary: {
      en: 'Training in podcasting, content and influence, held with the third edition of the Microphone Star talent competition.',
      ar: 'تدريب على البودكاست وصناعة المحتوى والتأثير، ضمن النسخة الثالثة من مسابقة «نجم الميكروفون» لاكتشاف المواهب.',
    },
    date: { en: 'May 2025', ar: 'مايو ٢٠٢٥' },
    facts: [
      { label: label.date, value: { en: 'May 2025', ar: 'مايو ٢٠٢٥' } },
      { label: label.place, value: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' } },
      { label: { en: 'Motto', ar: 'الشعار' }, value: { en: 'Your voice has a future', ar: 'صوتك له مستقبل' } },
      { label: label.role, value: { en: 'Took part as writer, media professional and founder of Influencer Planet', ar: 'شاركت بصفتها كاتبة وإعلامية ومؤسسة منصة كوكب المؤثرين' } },
      { label: { en: 'Also taking part', ar: 'شارك أيضاً' }, value: { en: 'Dr. Mohamed Ibrahim, podcast channel director and university professor; Maysa Farouk, senior presenter at Egyptian Radio', ar: 'د. محمد إبراهيم مدير قناة البودكاست وأستاذ جامعي، ومايسة فاروق كبير مذيعين بالإذاعة المصرية' } },
      { label: label.audience, value: { en: 'New content creators, influencers and podcast presenters', ar: 'صناع المحتوى والمؤثرون ومقدمو البودكاست الجدد' } },
    ],
    overview: [
      {
        en: 'A podcast channel held the third edition of the Microphone Star competition to discover new talent and train a generation of content creators, influencers and podcast presenters in modern digital media tools. Workshops held alongside it joined theory with practice.',
        ar: 'نظمت إحدى قنوات البودكاست النسخة الثالثة من مسابقة «نجم الميكروفون» لاكتشاف المواهب الجديدة وتدريب جيل من صناع المحتوى والمؤثرين ومقدمي البودكاست على أدوات الإعلام الرقمي الحديث. وصاحبتها ورش عمل جمعت بين الجوانب النظرية والعملية.',
      },
      {
        en: 'The competition ended with online voting by the public and the jury. The best talents were given the chance to launch their own shows or join professional media projects.',
        ar: 'واختتمت المسابقة بتصويت إلكتروني من الجمهور ولجنة التحكيم لاختيار أفضل المواهب، ومنحها فرصة إطلاق برامجها الخاصة أو الانضمام إلى مشاريع إعلامية احترافية.',
      },
    ],
    outlineTitle: { en: 'Course outline', ar: 'محاور الدورة' },
    outline: [
      { title: { en: 'Preparing audio content', ar: 'إعداد المحتوى الصوتي' }, text: { en: 'Turning an idea into an episode.', ar: 'تحويل الفكرة إلى حلقة.' } },
      { title: { en: 'Voice and delivery', ar: 'تقنيات الإلقاء' }, text: { en: 'Techniques for speaking to a listener.', ar: 'أساليب الإلقاء والتقديم الصوتي.' } },
      { title: { en: 'Vocal and personal identity', ar: 'بناء الهوية الصوتية والشخصية' }, text: { en: 'Building a voice and character people recognize.', ar: 'صوت وشخصية يتعرف عليهما الجمهور.' } },
      { title: { en: 'Influence and purposeful content', ar: 'فن التأثير وصناعة المحتوى الهادف' }, text: { en: 'Raising public taste and encouraging conscious listening.', ar: 'رفع الذوق العام للجمهور وتحفيزه على المتابعة الواعية.' } },
      { title: { en: 'Recording practice', ar: 'تطبيق عملي' }, text: { en: 'Recording short podcast episodes.', ar: 'تسجيل حلقات بودكاست قصيرة.' } },
    ],
    pointsTitle: { en: 'Key messages', ar: 'أبرز الرسائل' },
    points: [
      { en: 'Workshops like these support the creative economy by preparing creators who influence public opinion with words and ideas.', ar: 'تدعم هذه الورش الاقتصاد الإبداعي بإعداد جيل قادر على التأثير بالكلمة والفكر في الرأي العام.' },
      { en: 'Podcasts are an effective way to tell stories, reach a wider audience and stay close to followers.', ar: 'البودكاست وسيلة فعالة لسرد القصص والوصول إلى قاعدة أكبر من الجمهور وتوثيق الصلة بالمتابعين.' },
    ],
    images: [
      photo('courses/course-1/3.webp', 1280, 915, 'Dr. Germien Amer with trainers and participants of the Microphone Star workshops', 'د. جرمين عامر مع المدربين والمشاركين في ورش نجم الميكروفون'),
      photo('courses/course-1/2.webp', 1066, 1280, 'Dr. Germien Amer speaking to participants at the Microphone Star workshops', 'د. جرمين عامر تتحدث إلى المشاركين في ورش نجم الميكروفون'),
      photo('courses/course-1/1.webp', 1066, 1280, 'Group photo at the end of the Microphone Star workshops', 'صورة جماعية في ختام ورش نجم الميكروفون'),
    ],
    coverage: [
      { en: 'Third edition of the Microphone Star competition launched to discover content creators and podcast presenters', ar: 'إطلاق النسخة الثالثة من مسابقة «نجم الميكروفون» لاكتشاف مواهب صناع المحتوى ومقدمي البودكاست', source: cairo('11 May 2025', '١١ مايو ٢٠٢٥') },
    ],
  },
  {
    kind: 'courses',
    slug: 'digital-marketing-influence-seminar',
    badge: { en: 'University seminar', ar: 'ندوة جامعية' },
    title: { en: 'Digital Marketing and the Influence Industry', ar: 'التسويق الرقمي وصناعة التأثير' },
    seoTitle: { en: 'Digital Marketing & Influence Seminar at MTI University', ar: 'ندوة التسويق الرقمي وصناعة التأثير | الجامعة الحديثة MTI' },
    summary: {
      en: 'A seminar for mass communication students on how influence works, how influencers are made and where the profession is going.',
      ar: 'ندوة لطلاب الإعلام عن آليات التأثير وصناعة المؤثر ومستقبل المهنة.',
    },
    date: { en: 'May 2026', ar: 'مايو ٢٠٢٦' },
    facts: [
      { label: label.date, value: { en: 'May 2026', ar: 'مايو ٢٠٢٦' } },
      { label: label.host, value: mti },
      { label: label.place, value: { en: 'MTI campus, Cairo', ar: 'مقر الجامعة، القاهرة' } },
      { label: label.role, value: { en: 'Speaker, as a specialist in influencer media', ar: 'المتحدثة، بصفتها متخصصة في إعلام المؤثرين' } },
      { label: { en: 'Faculty', ar: 'من الكلية' }, value: { en: 'Prof. Samy El-Sherif, Dean of the Faculty; Dr. May Mahmoud, Head of the Marketing Communications Department', ar: 'أ.د. سامي الشريف عميد كلية الإعلام، ود. مي محمود رئيس قسم الاتصالات التسويقية' } },
      { label: label.audience, value: { en: 'Students of mass communication', ar: 'طلاب كلية الإعلام' } },
    ],
    overview: [
      {
        en: 'The Faculty of Mass Communication at MTI held this seminar to help its students understand how modern influence works in the age of social platforms. It joined theory with examples from real campaigns, and gave students a full picture of how influencers fit into public relations and marketing strategy.',
        ar: 'نظمت كلية الإعلام بالجامعة الحديثة هذه الندوة لتأهيل طلابها لفهم ديناميكيات التأثير الحديثة في عصر المنصات الاجتماعية. وجمعت بين النظرية ونماذج من حملات واقعية، وقدمت رؤية شاملة حول توظيف المؤثرين ضمن استراتيجيات العلاقات العامة والتسويق.',
      },
    ],
    outlineTitle: { en: 'Course outline', ar: 'محاور الدورة' },
    outline: [
      { title: { en: 'Theories of digital influence', ar: 'نظريات التأثير الرقمي' }, text: { en: 'From opinion leaders to influencers, the content economy, and how influencers differ from celebrities, content creators and opinion leaders.', ar: 'من قادة الرأي إلى صناع التأثير، واقتصاد المحتوى، والفروق بين المؤثر والمشاهير وصانع المحتوى وقائد الرأي.' } },
      { title: { en: 'Marketing communications', ar: 'الاتصالات التسويقية الرقمية' }, text: { en: 'Influencers as a bridge of trust between institutions and the public, and their role in image and crisis management.', ar: 'المؤثر وسيط للثقة بين المؤسسات والجمهور، ودوره في تحسين الصورة الذهنية وإدارة الأزمات.' } },
      { title: { en: 'The marketing journey', ar: 'رحلة التسويق الرقمي' }, text: { en: 'Awareness, consideration and conversion, choosing the right influencer, and brand ambassadors.', ar: 'الوعي ثم الاهتمام ثم الشراء، واختيار المؤثر المناسب، وسفراء العلامات التجارية.' } },
      { title: { en: 'Psychology of influence', ar: 'سيكولوجية التأثير' }, text: { en: 'Types of influencers, social proof, parasocial relationships and the effect of experience.', ar: 'أنواع المؤثرين والدليل الاجتماعي والعلاقة شبه الاجتماعية وأثر التجربة.' } },
      { title: { en: 'Making an influencer', ar: 'صناعة المؤثر' }, text: { en: 'Steps to success, content types, writing, storytelling, digital identity, audience growth, and the risks of fake followers and paid hype.', ar: 'خطوات النجاح وأنواع المحتوى والكتابة والسرد القصصي والهوية الرقمية وتنمية الجمهور، ومخاطر المتابعين الوهميين والتضخيم المدفوع.' } },
      { title: { en: 'The influencer map in Egypt', ar: 'خريطة المؤثرين في مصر' }, text: { en: 'Specialist, social-issue, meme and shadow influencers, with campaigns from taxation, tourism and digital banking.', ar: 'المتخصصون ومؤثرو القضايا الاجتماعية والميم والظل، مع نماذج حملات في الضرائب والسياحة والخدمات البنكية الرقمية.' } },
      { title: { en: 'Ethics and law', ar: 'الإطار الأخلاقي والتشريعي' }, text: { en: 'Advertising disclosure, governance and influencers’ rights.', ar: 'الإفصاح الإعلاني والحوكمة وحقوق المؤثرين.' } },
      { title: { en: 'The future', ar: 'مستقبل صناعة التأثير' }, text: { en: 'Artificial intelligence, virtual influencers, and the influencer as strategic partner or brand owner.', ar: 'الذكاء الاصطناعي والمؤثرون الافتراضيون، وتحول المؤثر إلى شريك استراتيجي أو مالك علامة تجارية.' } },
    ],
    pointsTitle: { en: 'Key messages', ar: 'أبرز الرسائل' },
    points: [
      { en: 'Influence no longer rests on reach alone. It rests on credibility and a real, lasting relationship with the audience.', ar: 'لم تعد صناعة التأثير قائمة على الانتشار فقط، بل على المصداقية والقدرة على بناء علاقة حقيقية ومستدامة مع الجمهور.' },
      { en: 'The industry is moving from inflated numbers to quality of influence, which makes the influencer a bridge of trust and a strategic partner.', ar: 'نحن أمام تحول من تضخم الأرقام إلى جودة التأثير، بما يعيد تعريف المؤثر كوسيط ثقة وشريك استراتيجي للمؤسسات.' },
    ],
    images: [
      c2(3, ...group),
      c2(12, 'Dr. Germien Amer and a faculty member presenting the seminar at MTI', 'د. جرمين عامر وإحدى عضوات هيئة التدريس خلال تقديم الندوة'),
      c2(6, 'Dr. Germien Amer receives a certificate of appreciation at MTI', 'د. جرمين عامر تتسلم شهادة تقدير في الجامعة الحديثة'),
      c2(15, ...speaking),
      c2(7, 'Dr. Germien Amer explains the role of the influencer', 'د. جرمين عامر تشرح وظيفة الإنفلونسر', 960, 720),
      c2(2, 'Full lecture hall at the MTI influence seminar', 'قاعة المحاضرات خلال ندوة صناعة التأثير'),
      c2(10, ...speaking),
      c2(9, ...audience),
      c2(18, ...audience),
      c2(1, ...group),
      c2(13, ...audience),
      c2(17, ...audience),
      c2(11, ...audience),
      c2(16, ...audience),
      c2(19, ...audience),
      c2(14, 'Students in the lecture hall at MTI', 'الطلاب في قاعة المحاضرات بالجامعة الحديثة'),
      c2(8, ...speaking, 960, 720),
      c2(4, ...group, 1280, 458),
      c2(5, ...group, 1280, 458),
    ],
    coverage: [
      { en: 'MTI Faculty of Mass Communication hosts seminar on influencer marketing and building digital influence', ar: 'كلية الإعلام بالجامعة الحديثة MTI تنظم ندوة حول صناعة التأثير وبناء النفوذ الرقمي', source: { en: 'Influencer Planet news, May 2026', ar: 'أخبار كوكب المؤثرين، مايو ٢٠٢٦' }, newsId: 8 },
      { en: 'Seminar post by the MTI Faculty of Mass Communication', ar: 'منشور كلية الإعلام بالجامعة الحديثة عن الندوة', source: { en: 'Facebook, in Arabic', ar: 'فيسبوك' }, href: 'https://www.facebook.com/share/p/1B2ucCu7R7/?mibextid=wwXIfr' },
      { en: 'With the participation of Germien Amer, MTI holds a seminar on the influence industry', ar: 'بمشاركة جرمين عامر، الجامعة الحديثة تنظم ندوة حول صناعة التأثير وبناء النفوذ الرقمي', source: cairo('11 May 2026', '١١ مايو ٢٠٢٦') },
    ],
  },
  {
    kind: 'courses',
    slug: 'media-graduation-projects-evaluation',
    badge: { en: 'Project evaluation', ar: 'تقييم مشروعات' },
    title: { en: 'Evaluating Media Graduation Projects', ar: 'تقييم مشروعات تخرج كلية الإعلام' },
    seoTitle: { en: 'Media Graduation Projects Evaluation at MTI University', ar: 'تقييم مشروعات تخرج كلية الإعلام | الجامعة الحديثة MTI' },
    summary: {
      en: 'Evaluation sessions where public relations and media experts discussed students’ campaigns and how to turn them into working initiatives.',
      ar: 'جلسات تقييم ناقش فيها خبراء العلاقات العامة والإعلام حملات الطلاب وسبل تحويلها إلى مبادرات قابلة للتنفيذ.',
    },
    date: { en: 'June 2026', ar: 'يونيو ٢٠٢٦' },
    facts: [
      { label: label.date, value: { en: 'June 2026', ar: 'يونيو ٢٠٢٦' } },
      { label: label.host, value: mti },
      { label: { en: 'Academic year', ar: 'العام الدراسي' }, value: { en: '2025–2026', ar: '٢٠٢٥–٢٠٢٦' } },
      { label: label.role, value: { en: 'Member of the jury, as a corporate communication expert', ar: 'عضو لجنة التحكيم، بصفتها خبيرة الاتصال المؤسسي' } },
      { label: { en: 'Jury', ar: 'لجنة التحكيم' }, value: { en: 'Dr. Germien Amer; Dr. Maha El-Sayed Bahnasy, Cairo University; Dr. Hatem Mohamed Atef, President of the Egyptian Public Relations Association', ar: 'د. جرمين عامر، ود. مها السيد بهنسي من جامعة القاهرة، ود. حاتم محمد عاطف رئيس الجمعية المصرية للعلاقات العامة' } },
      { label: { en: 'Supervision', ar: 'الإشراف' }, value: { en: 'Prof. Samy El-Sherif, Dean of the Faculty; Dr. May Mahmoud, Head of the Integrated Marketing Communications Department', ar: 'أ.د. سامي الشريف عميد الكلية، ود. مي محمود رئيس قسم الاتصالات التسويقية المتكاملة' } },
    ],
    overview: [
      {
        en: 'The Faculty of Mass Communication at MTI invited a specialized jury to evaluate the graduation projects of its marketing communications students. The aim was to pass professional experience on to students and bring study closer to what the job market needs.',
        ar: 'دعت كلية الإعلام بالجامعة الحديثة لجنة تحكيم متخصصة لتقييم مشروعات تخرج طلبة قسم الاتصالات التسويقية، بهدف نقل الخبرات المهنية إلى الطلاب وتعزيز التكامل بين الدراسة الأكاديمية ومتطلبات سوق العمل.',
      },
      {
        en: 'The jury discussed the quality of the creative ideas, strategic planning, visual identity, how well the communication tools worked together, and the link between each project and current social issues.',
        ar: 'وناقشت اللجنة جودة الأفكار الإبداعية، ومستوى التخطيط الاستراتيجي، والهوية البصرية، وتكامل الأدوات الاتصالية، ومدى ارتباط المشروعات بالقضايا المجتمعية المعاصرة.',
      },
    ],
    outlineTitle: { en: 'Project topics', ar: 'موضوعات المشروعات' },
    outline: [
      { title: { en: 'Digital overuse', ar: 'الإفراط في المحتوى الرقمي' }, text: { en: 'Awareness of the risks of consuming too much digital content.', ar: 'التوعية بمخاطر الإفراط في استهلاك المحتوى الرقمي.' } },
      { title: { en: 'Responsible AI', ar: 'الاستخدام المسؤول للذكاء الاصطناعي' }, text: { en: 'Using artificial intelligence responsibly.', ar: 'نشر ثقافة الاستخدام المسؤول للتقنية.' } },
      { title: { en: 'Identity and heritage', ar: 'الهوية والتراث' }, text: { en: 'Preserving Egyptian identity and cultural heritage.', ar: 'الحفاظ على الهوية والتراث الثقافي المصري.' } },
      { title: { en: 'Food waste', ar: 'هدر الطعام' }, text: { en: 'Reducing the amount of food thrown away.', ar: 'الحد من هدر الطعام.' } },
      { title: { en: 'Self-confidence', ar: 'الثقة بالنفس' }, text: { en: 'Building confidence among young men and women.', ar: 'تعزيز الثقة بالنفس لدى الشباب والفتيات.' } },
    ],
    pointsTitle: { en: 'Dr. Germien Amer’s advice to students', ar: 'رسائل د. جرمين عامر للطلاب' },
    points: [
      { en: 'The real value of a project is a strong idea, good design, and the ability to become an initiative that can be carried out and last.', ar: 'تكمن القيمة الحقيقية للمشروع في جودة الفكرة وجمال التصميم وقدرته على التحول إلى مبادرة قابلة للتطبيق والاستدامة.' },
      { en: 'The real challenge is moving from idea to execution, then measuring the effect on society.', ar: 'التحدي الحقيقي هو الانتقال من الفكرة إلى مرحلة التنفيذ وقياس الأثر المجتمعي.' },
      { en: 'Study teaches analysis and strategic planning. Practice teaches execution, crisis management and influence. A media professional needs both.', ar: 'تمنح الدراسة القدرة على التحليل والتخطيط الاستراتيجي، وتمنح الممارسة القدرة على التنفيذ وإدارة الأزمات وصناعة التأثير، والإعلامي يحتاج إليهما معاً.' },
    ],
    images: [
      photo('courses/course-3/1.webp', 1080, 1080, 'MTI poster announcing the graduation projects jury with Dr. Germien Amer', 'ملصق الجامعة الحديثة للجنة تحكيم مشروعات التخرج بمشاركة د. جرمين عامر'),
    ],
    coverage: [
      { en: 'Public relations experts discuss graduation projects at the MTI Faculty of Mass Communication', ar: 'خبراء العلاقات العامة يناقشون مشروعات تخرج كلية الإعلام بالجامعة الحديثة', source: cairo('4 June 2026', '٤ يونيو ٢٠٢٦') },
    ],
  },
  {
    kind: 'courses',
    slug: 'influencers-digital-trust-pr-circle-forum',
    badge: { en: 'Forum session', ar: 'جلسة في منتدى' },
    title: { en: 'Influencers and the Engineering of Trust in the Digital Age', ar: 'دور المؤثرين في هندسة الثقة في العصر الرقمي' },
    seoTitle: { en: 'Influencers & Digital Trust | PR Circle Forum, Cairo', ar: 'المؤثرون وهندسة الثقة الرقمية | منتدى دائرة العلاقات العامة' },
    summary: {
      en: 'A session at the first PR Circle Forum on how influencers build trust for institutions, and the risks and ethics that come with it.',
      ar: 'جلسة في النسخة الأولى من منتدى دائرة العلاقات العامة عن دور المؤثرين في بناء الثقة بالمؤسسات، وما يصاحبه من مخاطر وأخلاقيات.',
    },
    date: { en: 'April 2026', ar: 'أبريل ٢٠٢٦' },
    facts: [
      { label: label.date, value: { en: 'April 2026', ar: 'أبريل ٢٠٢٦' } },
      { label: { en: 'Event', ar: 'الفعالية' }, value: { en: 'PR Circle Forum, first edition', ar: 'منتدى دائرة العلاقات العامة، النسخة الأولى' } },
      { label: label.host, value: { en: 'MFM Marketing and Public Relations', ar: 'شركة MFM للتسويق والعلاقات العامة' } },
      { label: label.place, value: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' } },
      { label: label.role, value: { en: 'Session speaker, as a researcher in digital media, influencer media and audience behaviour', ar: 'متحدثة الجلسة، بصفتها باحثة في الإعلام الرقمي وإعلام المؤثرين وسلوكيات الجماهير' } },
      { label: label.audience, value: { en: 'Public relations academics, professionals and trainees', ar: 'الأكاديميون والممارسون والمتدربون في العلاقات العامة' } },
    ],
    overview: [
      {
        en: 'The forum, founded by Shabrawy Khater, brings academic knowledge and professional practice together to develop public relations skills. Dr. Germien Amer’s session looked at how digital and influencer media are reshaping public relations, marketing and public trust.',
        ar: 'يجمع المنتدى، الذي أسسه شبراوي خاطر، بين الخبرة الأكاديمية والتطبيق العملي لتطوير كفاءات العلاقات العامة. وناقشت جلسة د. جرمين عامر الدور المتنامي للإعلام الرقمي وإعلام المؤثرين في إعادة صياغة مفاهيم العلاقات العامة والتسويق وهندسة ثقة الجماهير.',
      },
      {
        en: 'She explained how influencers moved from being a promotional tool to a source of digital recommendation, with a role in public opinion, corporate reputation and communication with every age group.',
        ar: 'وأوضحت كيف تحول إعلام المؤثرين من أداة ترويجية إلى توصية رقمية لها أثر في تشكيل الرأي العام وإدارة السمعة المؤسسية والتواصل مع الجمهور بمختلف فئاته العمرية.',
      },
    ],
    outlineTitle: { en: 'Course outline', ar: 'محاور الدورة' },
    outline: [
      { title: { en: 'The new architecture of digital trust', ar: 'المعمار الجديد للثقة الرقمية' }, text: { en: 'Influencers as a bridge of trust in public relations.', ar: 'المؤثرون كوسيط للثقة في مجال العلاقات العامة للمؤسسات.' } },
      { title: { en: 'From advertising to recommendation', ar: 'من الإعلان المباشر إلى التوصية الرقمية' }, text: { en: 'The marketing shift, the content economy and return on influencer campaigns.', ar: 'التحول التسويقي واقتصاد المحتوى والعائد على حملات المؤثرين.' } },
      { title: { en: 'Psychology of influence', ar: 'سيكولوجية التأثير' }, text: { en: 'A map of human perception.', ar: 'خريطة الإدراك البشري.' } },
      { title: { en: 'The Egyptian market', ar: 'خصوصية السوق المصري' }, text: { en: 'Lessons from Mother’s Day and Ministry of Finance tax campaigns.', ar: 'تجارب من حملات عيد الأم وحملات الضرائب التابعة لوزارة المالية.' } },
      { title: { en: 'Risk radar', ar: 'رادار المخاطر والتحديات' }, text: { en: 'Crisis management, and the balance between paid influence and influence built on trust.', ar: 'إدارة الأزمات والتوازن بين التأثير المدفوع والتأثير القائم على الثقة.' } },
      { title: { en: 'The future and a code of ethics', ar: 'مستقبل صناعة التأثير وميثاق المهنة' }, text: { en: 'Digital and shadow influencers, artificial intelligence, and a proposed code of ethics for the profession.', ar: 'المؤثرون الرقميون ومؤثرو الظل وتطبيقات الذكاء الاصطناعي، ومقترح لميثاق أخلاقيات المهنة.' } },
    ],
    pointsTitle: { en: 'Key messages', ar: 'أبرز الرسائل' },
    points: [
      { en: 'Credibility and content quality are what make influence real and lasting.', ar: 'المصداقية وجودة المحتوى أساس التأثير الحقيقي والمستدام.' },
      { en: 'The session cited a return of 5 dollars for every dollar invested in influencer campaigns.', ar: 'أشارت الجلسة إلى عائد يبلغ ٥ دولارات لكل دولار يُستثمر في حملات إعلام المؤثرين.' },
      { en: 'The profession needs a code of ethics to secure best practice.', ar: 'تحتاج مهنة التأثير إلى ميثاق شرف مهني وأخلاقي لضمان أفضل الممارسات.' },
    ],
    images: [
      photo('courses/course-4/2.webp', 1280, 960, 'Dr. Germien Amer is honoured at the PR Circle Forum', 'تكريم د. جرمين عامر في منتدى دائرة العلاقات العامة'),
      photo('courses/course-4/1.webp', 1280, 960, 'Dr. Germien Amer presents her proposed code of ethics at the PR Circle Forum', 'د. جرمين عامر تعرض مقترح ميثاق الشرف في منتدى دائرة العلاقات العامة'),
      photo('courses/course-4/4.webp', 1280, 720, 'Slide on the risk radar for influencer campaigns', 'شريحة رادار المخاطر في حملات المؤثرين'),
      photo('courses/course-4/3.webp', 1280, 720, 'Slide on the rights of influencers', 'شريحة حقوق الإنفلونسر'),
      photo('courses/course-4/5.webp', 1280, 720, 'Slide on the proposed code of ethics for influencers', 'شريحة مقترح ميثاق الشرف المهني للمؤثرين'),
    ],
    coverage: [
      { en: 'At the first PR Circle Forum, Germien Amer highlights the role of influencers in engineering trust', ar: 'خلال منتدى دائرة العلاقات العامة، جرمين عامر تسلط الضوء على دور المؤثرين في هندسة الثقة في العصر الرقمي', source: cairo('9 April 2026', '٩ أبريل ٢٠٢٦') },
    ],
  },
];

export const research = programs.filter((item) => item.kind === 'research');
export const courses = programs.filter((item) => item.kind === 'courses');
export const programPath = (item: Program) => `/educational-hub/${item.kind}/${item.slug}/`;
export const findProgram = (normalizedPath: string) => programs.find((item) => programPath(item) === `${normalizedPath}/`);
