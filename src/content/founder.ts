import type { Faq } from './faqs';

/**
 * The one approved founder biography. Every page that describes Dr. Amer
 * (home, About Us, founder page, media center, news and event pages) reads
 * from here, so corrections are made once.
 */
type Text = { en: string; ar: string };

export const founder = {
  name: { en: 'Dr. Germien Amer', ar: 'د. چرمين عامر' },
  roles: {
    en: 'Founder of Influencer Planet | Writer and Media Professional | Corporate Communication Expert | Researcher in Digital Media and Influence Communication',
    ar: 'مؤسسة كوكب المؤثرين | كاتبة وإعلامية | خبيرة في الاتصالات المؤسسية | باحثة في الإعلام الرقمي وإعلام المؤثرين',
  },
  membership: {
    en: 'Member of the Arab Media Union and the Egyptian Writers’ Union.',
    ar: 'عضو اتحاد الإعلاميين العرب واتحاد كتاب مصر.',
  },
  summary: {
    en: 'With more than 25 years of professional experience in media and communication, she founded Influencer Planet in 2023 to advance knowledge, professional development and responsible influence across the digital media industry.',
    ar: 'تمتلك خبرة مهنية تتجاوز 25 عامًا في مجالات الإعلام والاتصال، وأسست منصة كوكب المؤثرين عام 2023 انطلاقًا من رؤيتها لتطوير صناعة التأثير الرقمي، وتعزيز المعرفة والتأهيل المهني والممارسات الأخلاقية والمسؤولة.',
  },
} as const;

/** Stand-alone version for press kits, article footers and speaking profiles. */
export const founderBio: Text = {
  en: 'Dr. Germien Amer is an Egyptian writer, media professional and corporate communication expert, a researcher in digital media and influence communication, and the founder of Influencer Planet. She is a member of the Arab Media Union and the Egyptian Writers’ Union. With more than 25 years of professional experience in media and communication, she founded Influencer Planet in 2023 to advance knowledge, professional development and responsible influence across the digital media industry.',
  ar: 'د. چرمين عامر كاتبة وإعلامية مصرية، وخبيرة في الاتصالات المؤسسية، وباحثة في الإعلام الرقمي وإعلام المؤثرين، ومؤسسة كوكب المؤثرين. وهي عضو اتحاد الإعلاميين العرب واتحاد كتاب مصر. تمتلك خبرة مهنية تتجاوز 25 عامًا في مجالات الإعلام والاتصال، وأسست منصة كوكب المؤثرين عام 2023 انطلاقًا من رؤيتها لتطوير صناعة التأثير الرقمي، وتعزيز المعرفة والتأهيل المهني والممارسات الأخلاقية والمسؤولة.',
};

/** Her stated beliefs and family background, from the approved profile documents. */
export const founderStory = {
  quote: {
    en: 'Media is a noble profession that enlightens minds and transforms lives.',
    ar: 'الإعلام مهنة سامية تنير العقول وتصنع أثرًا في حياة الإنسان.',
  },
  belief: {
    en: 'Talent is a divine gift, yet turning it into meaningful impact requires knowledge, experience, dedication and a clear vision. Dr. Amer believes in the power of communication to shape public awareness, influence opinion trends and contribute to the development of societies and human behavior.',
    ar: 'الموهبة هبة من الله، لكن تحويلها إلى تأثير حقيقي وهادف يتطلب المعرفة والخبرة والتفاني والرؤية الواضحة. وتؤمن د. چرمين عامر بقوة الاتصال والإعلام في تشكيل الوعي العام، والتأثير في اتجاهات الرأي، والمساهمة في تطور المجتمعات والسلوك الإنساني.',
  },
  motto: {
    en: 'Her motto is “Nothing is impossible”. It guides her continuous learning and her work in corporate communication, green media and digital transformation.',
    ar: 'تعمل تحت شعار «لا شيء مستحيل»، وتضع التعلم المستمر والتطور الأكاديمي وتطبيق أحدث الاستراتيجيات في الاتصالات المؤسسية والإعلام الأخضر والتحول الرقمي ضمن أولوياتها.',
  },
  family: {
    en: 'She was raised in a distinguished media family. Her father, Hassan Amer, is regarded as one of Egypt’s pioneers of economic journalism and among the first to work on establishing digital economic journalism. He played a fundamental role in shaping her professional and intellectual identity.',
    ar: 'نشأت في أسرة إعلامية متميزة؛ فوالدها حسن عامر يُعد من رواد الصحافة الاقتصادية في مصر، ومن أوائل المهتمين بتأسيس الصحافة الاقتصادية الرقمية، وقد لعب دورًا أساسيًا في تشكيل هويتها المهنية والفكرية.',
  },
} as const;

/** Column names in English follow the article categories on the site. */
export const columns: readonly Text[] = [
  { en: 'Mandatory Path', ar: 'مسار إجباري' },
  { en: 'Women Corner', ar: 'زاوية نسائية' },
  { en: 'Essential Precautions', ar: 'الاحتياط واجب' },
  { en: 'Influencer Planet', ar: 'كوكب المؤثرين' },
];

export const writingTopics: readonly Text[] = [
  { en: 'Media literacy', ar: 'الثقافة الإعلامية' },
  { en: 'Women’s empowerment', ar: 'تمكين المرأة' },
  { en: 'Green media and sustainability communication', ar: 'الإعلام الأخضر واتصالات الاستدامة' },
  { en: 'Artificial intelligence', ar: 'الذكاء الاصطناعي' },
  { en: 'Cybercrime and digital security', ar: 'الجرائم الإلكترونية والأمن الرقمي' },
  { en: 'Influence communication and digital power dynamics', ar: 'اتصالات التأثير وديناميكيات القوة والنفوذ الرقمي' },
];

export const initiatives: readonly Text[] = [
  {
    en: 'Hosted the #Influencer_Planet podcast on Cairo Business Radio (CBR) for two consecutive seasons.',
    ar: 'قدمت بودكاست #كوكب_المؤثرين عبر إذاعة كايرو بيزنس راديو (CBR) على مدار موسمين متتاليين.',
  },
  {
    en: 'Launched a series of educational vlogs under the same name to raise public awareness of influencer media.',
    ar: 'أطلقت سلسلة من البلوجات التثقيفية تحت الاسم نفسه لرفع الوعي المجتمعي بديناميكيات الإعلام المؤثر وصناعة النفوذ الرقمي.',
  },
  {
    en: 'First media professional in the region to launch a professional and ethical code of conduct for influencers segmented by age, protecting influencers’ rights, especially children’s.',
    ar: 'أول متخصصة إعلامية في المنطقة تطلق ميثاقًا مهنيًا وأخلاقيًا لسلوك المؤثرين مصنفًا وفقًا للفئات العمرية، بما يعزز المسؤولية المهنية ويحمي حقوق المؤثرين، خاصة الأطفال.',
  },
];

/**
 * The Fifty award is dated 2019 at the client's request and in the site's own
 * award record; the profile documents say 2018.
 */
export const recognitions: readonly (Text & { year: string; yearAr?: string })[] = [
  { year: '2024', en: 'Inspirers of Change Award, Leaders Platform', ar: 'جائزة صناع التغيير، منصة Leaders' },
  { year: '2019', en: 'Named among the 50 Most Influential Women by The Fifty Forum', ar: 'ضمن قائمة أكثر 50 امرأة تأثيرًا من منتدى The Fifty Forum' },
  { year: '2019', en: 'One of 30 Egyptian Success Stories, Egyptian Women’s Forum', ar: 'ضمن قائمة 30 قصة نجاح مصرية من منتدى المرأة المصرية' },
  { year: '8 years', yearAr: '٨ أعوام', en: 'Selected by Bankers Lounge Academy for eight consecutive years among the leading corporate communication executives in Egypt’s banking sector', ar: 'اختيارها على مدار ثمانية أعوام متتالية من أكاديمية Bankers Lounge ضمن أبرز القيادات التنفيذية في الاتصالات المؤسسية بالقطاع المصرفي المصري' },
  { year: '2020–2023', en: 'The United Bank’s corporate communication department was rated “Best Communication Channels” by the Business News Annual Index in 2020, 2021 and 2023', ar: 'حصول إدارة الاتصال المؤسسي بالمصرف المتحد على تصنيف أفضل قنوات اتصال وفقًا لمؤشر Business News Annual Index أعوام 2020 و2021 و2023' },
];

export const qualifications: readonly (Text & { placeEn: string; placeAr: string })[] = [
  { en: 'PhD in Mass Communication', ar: 'دكتوراه في الإعلام والاتصال الجماهيري', placeEn: 'Lincoln University College, Malaysia', placeAr: 'كلية لينكولن الجامعية، ماليزيا' },
  { en: 'Master’s degree in Media and Mass Communication', ar: 'ماجستير في الإعلام والاتصال الجماهيري', placeEn: 'Liverpool John Moores University, United Kingdom', placeAr: 'جامعة ليفربول جون مورز، المملكة المتحدة' },
  { en: 'Bachelor’s degree in Journalism and Mass Communication, minor in Political Science', ar: 'بكالوريوس الصحافة والإعلام، تخصص فرعي في العلوم السياسية', placeEn: 'The American University in Cairo', placeAr: 'الجامعة الأمريكية بالقاهرة' },
  { en: 'Diploma in Digital Transformation Strategies and Organizational Foundations for Institutional Digital Culture', ar: 'دبلومة في استراتيجيات التحول الرقمي والأسس التنظيمية للثقافة الرقمية المؤسسية', placeEn: 'Guglielmo Marconi University, Italy', placeAr: 'جامعة جوليلمو ماركوني، إيطاليا' },
  { en: 'Diploma in Women’s Leadership', ar: 'دبلوم القيادة النسائية', placeEn: 'Afro-Asian Union, Cairo, 2020, followed by honorary membership', placeAr: 'الاتحاد الأفروآسيوي، القاهرة، 2020، أعقبها حصولها على عضوية فخرية' },
];

// The two profile documents disagree on whether the bank post is current, so no end date is implied.
export const career: readonly (Text & { placeEn: string; placeAr: string })[] = [
  { en: 'Founder', ar: 'المؤسسة', placeEn: 'Influencer Planet, since January 2023', placeAr: 'كوكب المؤثرين، منذ يناير 2023' },
  { en: 'Head of Corporate Communication', ar: 'رئيس قطاع الاتصال المؤسسي', placeEn: 'The United Bank, Egypt', placeAr: 'المصرف المتحد، مصر' },
  { en: 'Marketing Communications Senior Supervisor', ar: 'مشرف أول الاتصالات التسويقية', placeEn: 'Commercial International Bank (CIB)', placeAr: 'البنك التجاري الدولي (CIB)' },
  { en: 'Head of PR and Communications', ar: 'رئيس العلاقات العامة والاتصالات', placeEn: 'Orascom Telecom', placeAr: 'أوراسكوم تليكوم' },
  { en: 'Reporter', ar: 'صحفية', placeEn: 'Gulf News, Dubai', placeAr: 'جلف نيوز، دبي' },
  { en: 'Senior roles and collaborations', ar: 'مناصب قيادية وتعاون مهني', placeEn: 'Dream Park and ART Network', placeAr: 'دريم بارك وشبكة ART' },
  { en: 'Media and communication teams for development projects', ar: 'فرق الإعلام والاتصال في مشروعات تنموية', placeEn: 'With USAID and Canadian Aid, affiliated with Egypt’s Ministries of Trade and Industry and of Finance', placeAr: 'بالتعاون مع الوكالة الأمريكية للتنمية الدولية USAID والمساعدات الكندية، والمرتبطة بوزارتي التجارة والصناعة والمالية في مصر' },
];

export const memberships: readonly Text[] = [
  { en: 'Egyptian Writers’ Union (2025)', ar: 'اتحاد كتاب مصر (2025)' },
  { en: 'Arab Media Union (2023)', ar: 'اتحاد الإعلاميين العرب (2023)' },
  { en: 'G100, an initiative of the All Ladies League (2026)', ar: 'منظمة G100 التابعة للرابطة النسائية العالمية All Ladies League (2026)' },
];

/** News record that announces the Scopus-listed study (linked from publications). */
export const STUDY_NEWS_ID = 4;

export type Publication = Text & {
  year: number;
  type: 'book' | 'study';
  languageEn: string;
  languageAr: string;
  status: 'published' | 'forthcoming';
  venueEn?: string;
  venueAr?: string;
};

export const publications: readonly Publication[] = [
  { year: 2027, type: 'book', status: 'forthcoming', languageEn: 'Arabic', languageAr: 'العربية', en: 'The Architects of Media Influence on Influencer Planet', ar: 'صناع النفوذ الإعلامي على كوكب المؤثرين' },
  { year: 2026, type: 'study', status: 'published', languageEn: 'English', languageAr: 'الإنجليزية', en: 'The Effect of Social Media on the Rise of Cybersecurity Crimes among Generation Alpha', ar: 'تأثير وسائل التواصل الاجتماعي على تصاعد جرائم الأمن السيبراني لدى جيل ألفا', venueEn: 'Journal of Intelligent Decision Making and Information Science (JIDMIS), August 2026', venueAr: 'مجلة JIDMIS، أغسطس 2026' },
  { year: 2026, type: 'book', status: 'published', languageEn: 'Arabic', languageAr: 'العربية', en: 'Cyber Crime Theatre', ar: 'مسرح الجريمة الإلكترونية' },
  { year: 2026, type: 'book', status: 'published', languageEn: 'Arabic', languageAr: 'العربية', en: 'Tales of Influencer Planet', ar: 'حكايات كوكب المؤثرين' },
  { year: 2025, type: 'book', status: 'published', languageEn: 'English', languageAr: 'الإنجليزية', en: 'Influencer Planet (English edition)', ar: 'كوكب المؤثرين (النسخة الإنجليزية)' },
  { year: 2025, type: 'book', status: 'published', languageEn: 'Arabic', languageAr: 'العربية', en: 'Influencer Planet', ar: 'كوكب المؤثرين' },
  { year: 2024, type: 'book', status: 'published', languageEn: 'Arabic, with a Braille edition', languageAr: 'العربية، مع نسخة بطريقة برايل', en: '50 Metaverse Snapshots', ar: '50 لقطة ميتافيرسية' },
  { year: 2023, type: 'book', status: 'published', languageEn: 'English', languageAr: 'الإنجليزية', en: 'The Effect of Social Media Influencers’ Communications on Generation-Z Towards e-Banking', ar: 'نفوذ مؤثري مواقع التواصل الاجتماعي في ظل الثورة الرقمية (النسخة الإنجليزية)' },
  { year: 2023, type: 'book', status: 'published', languageEn: 'Arabic', languageAr: 'العربية', en: 'The Influence of Social Media Influencers on Youth in the Digital Revolution', ar: 'نفوذ مؤثري مواقع التواصل الاجتماعي في ظل الثورة الرقمية' },
];

/** Oldest first. Only events with a year on record. */
export const timeline: readonly { year: string; items: readonly Text[] }[] = [
  { year: '1994–2007', items: [{ en: 'Media, banking, telecom and development roles, including CIB, Orascom Telecom and Gulf News', ar: 'مناصب في الإعلام والبنوك والاتصالات والتنمية، منها البنك التجاري الدولي وأوراسكوم تليكوم وجلف نيوز' }] },
  { year: '2007', items: [{ en: 'Joins The United Bank to lead corporate communication', ar: 'تتولى قيادة الاتصال المؤسسي في المصرف المتحد' }] },
  { year: '2019', items: [{ en: 'Named among the 50 Most Influential Women and the 30 Egyptian Success Stories, and receives the Egyptian Woman Award', ar: 'تُختار ضمن قائمة الخمسين سيدة الأكثر تأثيرًا وقائمة 30 قصة نجاح مصرية، وتحصل على قلادة المرأة المصرية' }] },
  { year: '2020', items: [{ en: 'Named among Egypt’s 25 most influential women; completes the Women’s Leadership diploma', ar: 'تُختار ضمن أفضل 25 امرأة أكثر تأثيرًا في مصر، وتحصل على دبلوم القيادة النسائية' }] },
  { year: '2021', items: [{ en: 'Honored at the “Egypt: Gateway to Sustainable Investment in Africa” conference', ar: 'تُكرَّم في مؤتمر «مصر بوابة الاستثمارات المستدامة لإفريقيا»' }] },
  { year: '2023', items: [{ en: 'Founds Influencer Planet and publishes her first books in Arabic and English', ar: 'تؤسس كوكب المؤثرين وتصدر أول كتبها بالعربية والإنجليزية' }, { en: 'Joins the Arab Media Union', ar: 'تنضم إلى اتحاد الإعلاميين العرب' }] },
  { year: '2024', items: [{ en: 'Publishes 50 Metaverse Snapshots, with a Braille edition', ar: 'تصدر «50 لقطة ميتافيرسية» مع نسخة بطريقة برايل' }, { en: 'Presents the #Influencer_Planet podcast on Cairo Business Radio', ar: 'تقدم بودكاست #كوكب_المؤثرين على راديو بيزنس القاهرة' }] },
  { year: '2025', items: [{ en: 'Publishes Influencer Planet in Arabic and English', ar: 'تصدر كتاب «كوكب المؤثرين» بالعربية والإنجليزية' }, { en: 'Receives the Leaders 2024 award and joins the Egyptian Writers’ Union', ar: 'تحصد جائزة Leaders 2024 وتنضم إلى اتحاد كتاب مصر' }] },
  { year: '2026', items: [{ en: 'Publishes Tales of Influencer Planet and Cyber Crime Theatre', ar: 'تصدر «حكايات كوكب المؤثرين» و«مسرح الجريمة الإلكترونية»' }, { en: 'Publishes a study on Generation Alpha and cybersecurity, joins G100, and signs her eighth book', ar: 'تنشر دراسة عن جيل ألفا والأمن السيبراني، وتنضم إلى G100، وتوقع عقد كتابها الثامن' }] },
];

/**
 * Search-friendly answers for the founder page, built only from the facts above.
 * Her Arabic name is written with چ on her books and with ج by most people
 * searching for her, so both spellings are shown.
 */
export const founderFaqs: readonly Faq[] = [
  {
    qEn: 'Who is Germien Amer?',
    qAr: 'من هي جرمين عامر؟',
    aEn: founderBio.en,
    aAr: founderBio.ar,
  },
  {
    qEn: 'How is Germien Amer’s name written in Arabic?',
    qAr: 'كيف يُكتب اسم جرمين عامر؟',
    aEn: 'Her name is written چرمين عامر or جرمين عامر in Arabic, and Germien Amer in English. All three refer to the founder of Influencer Planet.',
    aAr: 'يُكتب الاسم چرمين عامر أو جرمين عامر بالعربية، وGermien Amer بالإنجليزية، وجميعها تشير إلى مؤسِّسة كوكب المؤثرين.',
  },
  {
    qEn: 'What is Germien Amer known for?',
    qAr: 'بماذا تُعرف جرمين عامر؟',
    aEn: 'She is known for founding Influencer Planet, for launching the region’s first influencer code of conduct segmented by age, for her seven published books, including Influencer Planet and Tales of Influencer Planet, and for presenting the #Influencer_Planet podcast on Cairo Business Radio.',
    aAr: 'تُعرف بتأسيس منصة كوكب المؤثرين، وبإطلاق أول ميثاق شرف للمؤثرين في المنطقة مصنف وفقًا للفئات العمرية، وبكتبها السبعة المنشورة ومنها «كوكب المؤثرين» و«حكايات كوكب المؤثرين»، وبتقديم بودكاست #كوكب_المؤثرين على راديو بيزنس القاهرة.',
  },
  {
    qEn: 'What did Germien Amer study?',
    qAr: 'ما المؤهلات الأكاديمية لجرمين عامر؟',
    aEn: 'She holds a PhD in Mass Communication from Lincoln University College in Malaysia, a Master’s degree in Media and Mass Communication from Liverpool John Moores University in the United Kingdom, and a Bachelor’s degree in Journalism and Mass Communication from The American University in Cairo.',
    aAr: 'حصلت على الدكتوراه في الإعلام من كلية لينكولن الجامعية بماليزيا، والماجستير في الإعلام والاتصال الجماهيري من جامعة ليفربول جون مورز بالمملكة المتحدة، والبكالوريوس في الصحافة والإعلام من الجامعة الأمريكية بالقاهرة.',
  },
  {
    qEn: 'How many books has Germien Amer written?',
    qAr: 'كم كتابًا ألّفت جرمين عامر؟',
    aEn: 'She has written eight books. Seven are published, between 2023 and 2026, and the eighth, The Architects of Media Influence on Influencer Planet, is due in 2027. Some are available in both Arabic and English, and 50 Metaverse Snapshots has a Braille edition.',
    aAr: 'ألّفت ثمانية كتب، نُشر منها سبعة بين عامي 2023 و2026، ويصدر الثامن «صناع النفوذ الإعلامي على كوكب المؤثرين» عام 2027. يتوفر بعضها بالعربية والإنجليزية، ولكتاب «50 لقطة ميتافيرسية» نسخة بطريقة برايل.',
  },
];
