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
    en: 'Founder of Influencer Planet | Media Professional | Author | Researcher',
    ar: 'مؤسسة كوكب المؤثرين | كاتبة وباحثة ومتخصصة في الإعلام والاتصال المؤسسي',
  },
  membership: {
    en: 'Member of the Arab Media Union and the Egyptian Writers’ Union, specializing in digital influence, influencer communication, media ethics and the evolving creator economy.',
    ar: 'عضو اتحاد الإعلاميين العرب واتحاد كتاب مصر',
  },
  summary: {
    en: 'With more than 25 years of professional experience in media and communication, she founded Influencer Planet in 2023 to advance knowledge, professional development and responsible influence across the digital media industry.',
    ar: 'تمتلك خبرة مهنية تتجاوز 25 عامًا في مجالات الإعلام والاتصال، وأسست منصة كوكب المؤثرين عام 2023 انطلاقًا من رؤيتها لتطوير صناعة التأثير الرقمي، وتعزيز المعرفة والتأهيل المهني والممارسات الأخلاقية والمسؤولة.',
  },
} as const;

/** Stand-alone version for press kits, article footers and speaking profiles. */
export const founderBio: Text = {
  en: 'Dr. Germien Amer is a media professional, author and researcher, and the founder of Influencer Planet. She is a member of the Arab Media Union and the Egyptian Writers’ Union, specializing in digital influence, influencer communication, media ethics and the evolving creator economy. With more than 25 years of professional experience in media and communication, she founded Influencer Planet in 2023 to advance knowledge, professional development and responsible influence across the digital media industry.',
  ar: 'د. چرمين عامر مؤسسة كوكب المؤثرين، وكاتبة وباحثة ومتخصصة في الإعلام والاتصال المؤسسي، وعضو اتحاد الإعلاميين العرب واتحاد كتاب مصر. تمتلك خبرة مهنية تتجاوز 25 عامًا في مجالات الإعلام والاتصال، وأسست منصة كوكب المؤثرين عام 2023 انطلاقًا من رؤيتها لتطوير صناعة التأثير الرقمي، وتعزيز المعرفة والتأهيل المهني والممارسات الأخلاقية والمسؤولة.',
};

export const qualifications: readonly (Text & { placeEn: string; placeAr: string })[] = [
  { en: 'PhD in Mass Communication', ar: 'دكتوراه في الإعلام والاتصال الجماهيري', placeEn: 'Lincoln University College, Malaysia', placeAr: 'كلية لينكولن الجامعية، ماليزيا' },
  { en: 'Master’s degree in Mass Communication', ar: 'ماجستير في الإعلام والاتصال الجماهيري', placeEn: 'Liverpool John Moores University, United Kingdom', placeAr: 'جامعة ليفربول جون مورز، المملكة المتحدة' },
  { en: 'Bachelor’s degree in Journalism and Mass Communication, minor in Political Science', ar: 'بكالوريوس الصحافة والإعلام، تخصص فرعي في العلوم السياسية', placeEn: 'The American University in Cairo', placeAr: 'الجامعة الأمريكية بالقاهرة' },
  { en: 'Diploma in Digital Transformation Strategies', ar: 'دبلوم استراتيجيات التحول الرقمي', placeEn: 'Guglielmo Marconi University, Italy', placeAr: 'جامعة جوليلمو ماركوني، إيطاليا' },
  { en: 'Diploma in Women’s Leadership', ar: 'دبلوم القيادة النسائية', placeEn: 'Afro-Asian Union, Cairo', placeAr: 'الاتحاد الأفروآسيوي، القاهرة' },
];

export const career: readonly (Text & { placeEn: string; placeAr: string })[] = [
  { en: 'Founder', ar: 'المؤسسة', placeEn: 'Influencer Planet, since January 2023', placeAr: 'كوكب المؤثرين، منذ يناير 2023' },
  { en: 'Head of Corporate Communication', ar: 'رئيس قطاع الاتصال المؤسسي', placeEn: 'The United Bank, Egypt, since 2007', placeAr: 'المصرف المتحد، مصر، منذ 2007' },
  { en: 'Marketing Communications Senior Supervisor', ar: 'مشرف أول الاتصالات التسويقية', placeEn: 'Commercial International Bank (CIB)', placeAr: 'البنك التجاري الدولي (CIB)' },
  { en: 'Head of PR and Communications', ar: 'رئيس العلاقات العامة والاتصالات', placeEn: 'Orascom Telecom', placeAr: 'أوراسكوم تليكوم' },
  { en: 'Reporter', ar: 'صحفية', placeEn: 'Gulf News, Dubai', placeAr: 'جلف نيوز، دبي' },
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
  { year: '2019', items: [{ en: 'Named among the 50 Most Influential Women, and receives the Egyptian Woman Award', ar: 'تُختار ضمن قائمة الخمسين سيدة الأكثر تأثيرًا، وتحصل على قلادة المرأة المصرية' }] },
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
    aEn: 'She is known for founding Influencer Planet, for her seven published books, including Influencer Planet and Tales of Influencer Planet, and for presenting the #Influencer_Planet podcast on Cairo Business Radio.',
    aAr: 'تُعرف بتأسيس منصة كوكب المؤثرين، وبكتبها السبعة المنشورة ومنها «كوكب المؤثرين» و«حكايات كوكب المؤثرين»، وبتقديم بودكاست #كوكب_المؤثرين على راديو بيزنس القاهرة.',
  },
];
