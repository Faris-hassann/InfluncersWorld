export type ArticleTopicId =
  | 'influencer-industry'
  | 'ai-future'
  | 'cybersecurity'
  | 'marketing-economy'
  | 'ethics-regulations'
  | 'social-impact'
  | 'research-publications'
  | 'community';

export interface ArticleTopic {
  id: ArticleTopicId;
  nameEn: string;
  nameAr: string;
  shortEn: string;
  shortAr: string;
  descriptionEn: string;
  descriptionAr: string;
}

export const ARTICLE_TOPICS: readonly ArticleTopic[] = [
  {
    id: 'influencer-industry',
    nameEn: 'Influencer Industry',
    nameAr: 'صناعة التأثير',
    shortEn: 'Influencer Industry',
    shortAr: 'صناعة التأثير',
    descriptionEn: 'Trends, shifts, and professional frameworks shaping modern digital influence.',
    descriptionAr: 'الاتجاهات والتحولات والأطر المهنية التي تشكل صناعة التأثير الرقمي الحديثة.',
  },
  {
    id: 'ai-future',
    nameEn: 'AI & Future of Influence',
    nameAr: 'الذكاء الاصطناعي ومستقبل التأثير',
    shortEn: 'AI & Future',
    shortAr: 'الذكاء الاصطناعي',
    descriptionEn: 'Artificial intelligence, virtual influencers, automation, and the future of media.',
    descriptionAr: 'الذكاء الاصطناعي والمؤثرون الافتراضيون والأتمتة ومستقبل الإعلام الرقمي.',
  },
  {
    id: 'cybersecurity',
    nameEn: 'Cybersecurity & Digital Safety',
    nameAr: 'الأمن السيبراني والأمان الرقمي',
    shortEn: 'Cybersecurity & Safety',
    shortAr: 'الأمن السيبراني',
    descriptionEn: 'Digital resilience, privacy protection, scam prevention, and online safety.',
    descriptionAr: 'المرونة الرقمية وحماية الخصوصية والوقاية من الاحتيال والأمان عبر الإنترنت.',
  },
  {
    id: 'marketing-economy',
    nameEn: 'Influencer Marketing & Creator Economy',
    nameAr: 'تسويق المؤثرين واقتصاد صناع المحتوى',
    shortEn: 'Creator Economy',
    shortAr: 'اقتصاد صناع المحتوى',
    descriptionEn: 'Brand partnerships, ROI, monetization models, and economic value in creator media.',
    descriptionAr: 'شراكات العلامات التجارية وعائد الاستثمار ونماذج تحقيق الدخل واقتصاد المحتوى.',
  },
  {
    id: 'ethics-regulations',
    nameEn: 'Ethics & Regulations',
    nameAr: 'الأخلاقيات والتشريعات',
    shortEn: 'Ethics & Regulations',
    shortAr: 'الأخلاقيات والتشريعات',
    descriptionEn: 'Codes of conduct, disclosure standards, child influencer protection, and governance.',
    descriptionAr: 'مواثيق الشرف ومعايير الإفصاح وحماية الأطفال المؤثرين والحوكمة المهنية.',
  },
  {
    id: 'social-impact',
    nameEn: 'Social Impact',
    nameAr: 'الأثر الاجتماعي',
    shortEn: 'Social Impact',
    shortAr: 'الأثر الاجتماعي',
    descriptionEn: 'Women’s empowerment, public awareness, digital culture, and responsible community change.',
    descriptionAr: 'تمكين المرأة والوعي المجتمعي والثقافة الرقمية والتغيير المجتمعي المسؤول.',
  },
  {
    id: 'research-publications',
    nameEn: 'Research & Publications',
    nameAr: 'الأبحاث والإصدارات',
    shortEn: 'Research & Reports',
    shortAr: 'الأبحاث والإصدارات',
    descriptionEn: 'Academic studies, media analyses, books, and evidence-based reports.',
    descriptionAr: 'الدراسات الأكاديمية والتحليلات الإعلامية والكتب والتقارير البحثية الموثقة.',
  },
  {
    id: 'community',
    nameEn: 'Community',
    nameAr: 'المجتمع',
    shortEn: 'Community',
    shortAr: 'المجتمع',
    descriptionEn: 'Creator stories, networking initiatives, industry dialogues, and collaborative milestones.',
    descriptionAr: 'قصص صناع المحتوى ومبادرات التشبيك والحوارات المهنية والأنشطة المجتمعية.',
  },
] as const;

export function getTopicById(id?: string | null): ArticleTopic | undefined {
  return ARTICLE_TOPICS.find((topic) => topic.id === id);
}

/**
 * Maps any CMS article (based on its CMS category + title/body signals) into
 * one of the 8 official Influencer Planet Knowledge Hub topics.
 */
export function resolveArticleTopic(input: {
  category?: string | null;
  categoryAr?: string | null;
  title?: string | null;
  titleAr?: string | null;
  description?: string | null;
}): ArticleTopic {
  const cat = `${input.category ?? ''} ${input.categoryAr ?? ''}`.toLowerCase();
  const text = `${input.title ?? ''} ${input.titleAr ?? ''} ${input.description ?? ''}`.toLowerCase();

  // Direct match if CMS category already uses one of the 8 topic names
  for (const topic of ARTICLE_TOPICS) {
    if (cat.includes(topic.nameEn.toLowerCase()) || cat.includes(topic.nameAr.toLowerCase())) {
      return topic;
    }
  }

  // Keyword & existing CMS category mapping
  if (
    /robot|ai\b|artificial intelligence|metaverse|virtual|algorithm|ذكاء اصطناعي|روبوت|ميتافيرس|افتراضي/.test(
      `${cat} ${input.title ?? ''} ${input.titleAr ?? ''}`
    )
  ) {
    return ARTICLE_TOPICS[1]; // AI & Future of Influence
  }

  if (
    /cyber|precaution|scam|fraud|hack|security|safety|الاحتياط|سيبران|جريمة|احتيال|اختراق|أمان/.test(
      `${cat} ${input.title ?? ''} ${input.titleAr ?? ''}`
    )
  ) {
    return ARTICLE_TOPICS[2]; // Cybersecurity & Digital Safety
  }

  if (
    /ethic|code of conduct|regulat|law|child influencer|credibility|أخلاق|ميثاق|تشريع|قانون|مصداقية/.test(
      `${cat} ${input.title ?? ''} ${input.titleAr ?? ''}`
    )
  ) {
    return ARTICLE_TOPICS[4]; // Ethics & Regulations
  }

  if (
    /economic|economy|market|bank|brand|roi|business|monetiz|اقتصاد|مسار|تسويق|بنك|استثمار|تجاري/.test(
      `${cat} ${input.title ?? ''} ${input.titleAr ?? ''}`
    )
  ) {
    return ARTICLE_TOPICS[3]; // Influencer Marketing & Creator Economy
  }

  if (
    /women|social|humanitarian|society|culture|youth|زاوية نسائية|نسائ|مرأة|مجتمع|ثقافة|شباب|إنساني/.test(
      `${cat} ${input.title ?? ''} ${input.titleAr ?? ''}`
    )
  ) {
    return ARTICLE_TOPICS[5]; // Social Impact
  }

  if (
    /research|study|report|book|scopus|academic|بحث|دراسة|تقرير|كتاب|أكاديم/.test(
      `${cat} ${input.title ?? ''} ${input.titleAr ?? ''}`
    )
  ) {
    return ARTICLE_TOPICS[6]; // Research & Publications
  }

  if (/community|event|forum|summit|network|مجتمع|فعالية|منتدى|تشبيك/.test(text)) {
    return ARTICLE_TOPICS[7]; // Community
  }

  return ARTICLE_TOPICS[0]; // Influencer Industry (default)
}
