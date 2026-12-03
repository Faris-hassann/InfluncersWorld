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
    titleEn: 'Influencers Planet — Where Influence Becomes Power | Dr. Germien Amer',
    titleAr: 'كوكب المؤثرين — حيث يصنع المؤثرون قوة التأثير | د. جرمين عامر',
    descriptionEn:
      "Influencers Planet explores digital influence, the creator economy and responsible communication. Discover Dr. Germien Amer's eight books, research, articles, podcast, and events in English and Arabic.",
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
  '/founder': {
    path: '/founder/',
    titleEn: 'Dr. Germien Amer | Founder of Influencers Planet',
    titleAr: 'د. جرمين عامر | مؤسِّسة كوكب المؤثرين',
    descriptionEn:
      'Meet Dr. Germien Amer, founder of Influencers Planet, Head of Corporate & Internal Communications at The United Bank, author of 8 books, and researcher in digital media.',
    descriptionAr:
      'تعرّف على د. جرمين عامر، مؤسِّسة كوكب المؤثرين ورئيس قطاع الاتصال المؤسسي بالمصرف المتحد ومؤلفة ٨ كتب في إعلام المؤثرين.',
  },
  '/articles': {
    path: '/articles/',
    titleEn: 'Articles & Insights | Influencers Planet — Dr. Germien Amer',
    titleAr: 'المقالات والتحليلات | كوكب المؤثرين — د. جرمين عامر',
    descriptionEn:
      'Read Dr. Germien Amer’s specialized columns and articles on digital influence, AI literacy, corporate communication, and media ethics.',
    descriptionAr:
      'اقرأ مقالات وتحليلات د. جرمين عامر المتخصصة حول صناعة التأثير الرقمي والذكاء الاصطناعي والاتصال المؤسسي وأخلاقيات الإعلام.',
  },
  '/news': {
    path: '/news/',
    titleEn: 'News & Dispatches | Influencers Planet — Dr. Germien Amer',
    titleAr: 'الأخبار والبيانات | كوكب المؤثرين — د. جرمين عامر',
    descriptionEn:
      'Latest press releases, book announcements, Cairo International Book Fair updates, and media dispatches from Influencers Planet.',
    descriptionAr:
      'أحدث الأخبار والبيانات الصحفية وإصدارات الكتب وتغطيات معرض القاهرة الدولي للكتاب من كوكب المؤثرين.',
  },
  '/podcasts': {
    path: '/podcasts/',
    titleEn: '#Influencers_Planet Podcast | Cairo Business Radio — Dr. Germien Amer',
    titleAr: 'بودكاست #كوكب_المؤثرين | راديو بيزنس القاهرة — د. جرمين عامر',
    descriptionEn:
      'Explore all episodes of the #Influencers_Planet podcast hosted by Dr. Germien Amer on Cairo Business Radio covering digital trust and the creator economy.',
    descriptionAr:
      'استمع وتصفح جميع حلقات بودكاست كوكب المؤثرين من تقديم د. جرمين عامر على راديو بيزنس القاهرة.',
  },
  '/events': {
    path: '/events/',
    titleEn: 'Events, Book Fairs & Speaking | Influencers Planet — Dr. Germien Amer',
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
