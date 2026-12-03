export type RouteSeo = {
  path: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
};

export const routeSeoMap: Record<string, RouteSeo> = {
  '/': {
    path: '/',
    titleEn: 'Influencer Planet — Where Influence Becomes Power | Dr. Germien Amer',
    titleAr: 'كوكب المؤثرين — حيث يصنع المؤثرون قوة التأثير | د. جرمين عامر',
    descriptionEn:
      "Influencer Planet explores digital influence, the creator economy and responsible communication. Discover Dr. Germien Amer's eight books, research, articles, podcast, and events in English and Arabic.",
    descriptionAr:
      'كوكب المؤثرين منصة معرفية وإعلامية أسستها د. جرمين عامر لاستكشاف صناعة التأثير الرقمي واقتصاد صناع المحتوى والاتصال المسؤول.',
  },
  '/about': {
    path: '/about/',
    titleEn: 'About Us | Influencer Planet — Overview, Objectives, Vision & Mission',
    titleAr: 'من نحن | كوكب المؤثرين — الرؤية والرسالة والأهداف',
    descriptionEn:
      'Discover Influencer Planet: a specialized media communication and knowledge platform for the digital influence industry, its strategic objectives, vision, and mission.',
    descriptionAr:
      'تعرّف على منصة كوكب المؤثرين: أول منصة إعلامية ومعرفية متخصصة في إعلام المؤثرين وصناعة التأثير الرقمي، وأهدافها الاستراتيجية ورؤيتها ورسالتها.',
  },
  '/code-of-conduct': {
    path: '/code-of-conduct/',
    titleEn: 'Code of Conduct | Influencer Planet — Ethical & Professional Charter',
    titleAr: 'ميثاق الشرف المهني والأخلاقي | كوكب المؤثرين',
    descriptionEn:
      'Explore Influencer Planet’s Professional and Ethical Code of Conduct for influencer and content creators: general principles, commitments, accountability, and declaration.',
    descriptionAr:
      'تعرّف على ميثاق الشرف المهني والأخلاقي للمؤثرين وصُنّاع المحتوى من منصة كوكب المؤثرين.',
  },
  '/terms': {
    path: '/terms/',
    titleEn: 'Terms & Conditions of Membership and Use | Influencer Planet',
    titleAr: 'شروط وقواعد الانضمام والاستخدام | كوكب المؤثرين',
    descriptionEn:
      'Read the Terms & Conditions of Membership and Use for Influencer Planet, including membership requirements, ethical conduct, brand rules, privacy, and legal governance.',
    descriptionAr:
      'اقرأ شروط وقواعد الانضمام والاستخدام لمنصة كوكب المؤثرين للمؤثرين وصناع المحتوى والعلامات التجارية.',
  },
  '/collaboration-agreement': {
    path: '/collaboration-agreement/',
    titleEn: 'Collaboration Agreement | Influencer Planet — Proposed Agency Contract',
    titleAr: 'مقترح عقد التعاون | كوكب المؤثرين — عقد الإنفلونسر والوكالة الإعلانية',
    descriptionEn:
      'Review the Proposed Influencer–Advertising Agency Collaboration Agreement from Influencer Planet covering scope of work, compensation, IP rights, confidentiality, and governance.',
    descriptionAr:
      'اطلع على مقترح عقد التعاون بين الإنفلونسر والوكالة الإعلانية من منصة كوكب المؤثرين.',
  },
  '/founder': {
    path: '/founder/',
    titleEn: 'Dr. Germien Amer | Founder of Influencer Planet',
    titleAr: 'د. جرمين عامر | مؤسِّسة كوكب المؤثرين',
    descriptionEn:
      'Meet Dr. Germien Amer, founder of Influencer Planet, Head of Corporate & Internal Communications at The United Bank, author of 8 books, and researcher in digital media.',
    descriptionAr:
      'تعرّف على د. جرمين عامر، مؤسِّسة كوكب المؤثرين ورئيس قطاع الاتصال المؤسسي بالمصرف المتحد ومؤلفة ٨ كتب في إعلام المؤثرين.',
  },
  '/articles': {
    path: '/articles/',
    titleEn: 'Articles & Insights | Influencer Planet — Dr. Germien Amer',
    titleAr: 'المقالات والتحليلات | كوكب المؤثرين — د. جرمين عامر',
    descriptionEn:
      'Read Dr. Germien Amer’s specialized columns and articles on digital influence, AI literacy, corporate communication, and media ethics.',
    descriptionAr:
      'اقرأ مقالات وتحليلات د. جرمين عامر المتخصصة حول صناعة التأثير الرقمي والذكاء الاصطناعي والاتصال المؤسسي وأخلاقيات الإعلام.',
  },
  '/news': {
    path: '/news/',
    titleEn: 'News & Dispatches | Influencer Planet — Dr. Germien Amer',
    titleAr: 'الأخبار والبيانات | كوكب المؤثرين — د. جرمين عامر',
    descriptionEn:
      'Latest press releases, book announcements, Cairo International Book Fair updates, and media dispatches from Influencer Planet.',
    descriptionAr:
      'أحدث الأخبار والبيانات الصحفية وإصدارات الكتب وتغطيات معرض القاهرة الدولي للكتاب من كوكب المؤثرين.',
  },
  '/podcasts': {
    path: '/podcasts/',
    titleEn: '#Influencer_Planet Podcast | Cairo Business Radio — Dr. Germien Amer',
    titleAr: 'بودكاست #كوكب_المؤثرين | راديو بيزنس القاهرة — د. جرمين عامر',
    descriptionEn:
      'Explore all episodes of the #Influencer_Planet podcast hosted by Dr. Germien Amer on Cairo Business Radio covering digital trust and the creator economy.',
    descriptionAr:
      'استمع وتصفح جميع حلقات بودكاست كوكب المؤثرين من تقديم د. جرمين عامر على راديو بيزنس القاهرة.',
  },
  '/events': {
    path: '/events/',
    titleEn: 'Events, Book Fairs & Speaking | Influencer Planet — Dr. Germien Amer',
    titleAr: 'الفعاليات ومعارض الكتب والندوات | كوكب المؤثرين — د. جرمين عامر',
    descriptionEn:
      'Keynote appearances, Cairo International Book Fair signings, media ethics forums, and leadership panels featuring Dr. Germien Amer.',
    descriptionAr:
      'الندوات الرئيسية وحفلات التوقيع في معرض القاهرة الدولي للكتاب ومنتديات أخلاقيات الإعلام بمشاركة د. جرمين عامر.',
  },
};

export function getRouteSeo(normalizedPath: string): RouteSeo {
  return routeSeoMap[normalizedPath] ?? routeSeoMap['/'];
}
