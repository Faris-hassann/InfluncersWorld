import type { Text } from './text';

export const founderIntro: Text = {
  en: 'Writer, media professional and researcher in influencer media. She founded Influencer Planet and leads corporate communication at The United Bank in Egypt.',
  ar: 'كاتبة وإعلامية وباحثة في إعلام المؤثرين. أسست كوكب المؤثرين، وتقود الاتصال المؤسسي في المصرف المتحد بمصر.',
};

export const founderQuote: Text = {
  en: 'Media is a noble profession that enlightens minds and transforms lives.',
  ar: 'الإعلام مهنة نبيلة تنير العقول وتغيّر حياة الناس.',
};

export const founderBio: readonly { title: Text; items: readonly Text[] }[] = [
  {
    title: { en: 'Career', ar: 'المسيرة المهنية' },
    items: [
      { en: 'More than 25 years in media and corporate communication.', ar: 'أكثر من ٢٥ عامًا في الإعلام والاتصال المؤسسي.' },
      { en: 'Head of Corporate Communication at The United Bank, where she has led communication since 2007.', ar: 'رئيس قطاع الاتصال المؤسسي في المصرف المتحد، وتقود الاتصال فيه منذ عام ٢٠٠٧.' },
      { en: 'Earlier roles and collaborations with Orascom Telecom, Gulf News, Commercial International Bank (CIB), Dream Park and ART Network.', ar: 'عملت وتعاونت مع أوراسكوم تيليكوم وجلف نيوز والبنك التجاري الدولي (CIB) ودريم بارك وشبكة ART.' },
      { en: 'Communication work on development projects with USAID and Canadian Aid.', ar: 'شاركت في فرق الاتصال لمشروعات تنموية بالتعاون مع هيئة المعونة الأمريكية والمعونة الكندية.' },
    ],
  },
  {
    title: { en: 'Education', ar: 'التعليم' },
    items: [
      { en: 'PhD in Mass Communication, Lincoln University College, Malaysia.', ar: 'دكتوراه في الإعلام والاتصال الجماهيري من كلية لينكولن الجامعية، ماليزيا.' },
      { en: 'Master’s in Media and Mass Communication, Liverpool John Moores University, UK.', ar: 'ماجستير في الإعلام من جامعة ليفربول جون مورز، المملكة المتحدة.' },
      { en: 'Bachelor’s in Journalism, Mass Communication and Political Science, The American University in Cairo.', ar: 'بكالوريوس في الصحافة والإعلام والعلوم السياسية من الجامعة الأمريكية بالقاهرة.' },
      { en: 'Diplomas in women’s leadership (Afro-Asian Union, 2020) and digital transformation (Guglielmo Marconi University, Italy).', ar: 'دبلومة القيادة النسائية من الاتحاد الأفروآسيوي (٢٠٢٠)، ودبلومة التحول الرقمي من جامعة جوليلمو ماركوني بإيطاليا.' },
    ],
  },
  {
    title: { en: 'Writing and initiatives', ar: 'الكتابة والمبادرات' },
    items: [
      { en: 'Seven published books, with an eighth due in 2027.', ar: 'سبعة كتب منشورة، والثامن يصدر في ٢٠٢٧.' },
      { en: 'Column series: Famine’s Scope, Mandatory Path, Essential Precautions and Influencer Planet.', ar: 'سلاسل مقالات منها: المسار الإجباري، والاحتياطات الواجبة، وكوكب المؤثرين.' },
      { en: 'Host of the #Influencer_Planet podcast on Cairo Business Radio for two seasons.', ar: 'قدّمت بودكاست #كوكب_المؤثرين على راديو بيزنس القاهرة لموسمين.' },
      { en: 'Author of a professional and ethical code of conduct for influencers.', ar: 'وضعت ميثاق شرف مهنيًا وأخلاقيًا للمؤثرين.' },
    ],
  },
  {
    title: { en: 'Memberships', ar: 'العضويات' },
    items: [
      { en: 'General Union of Egyptian Writers (2025).', ar: 'اتحاد كتّاب مصر (٢٠٢٥).' },
      { en: 'Arab Media Professionals Union (2023).', ar: 'اتحاد الإعلاميين العرب (٢٠٢٣).' },
      { en: 'G100, an initiative of the Global All Ladies League (2026).', ar: 'مجموعة G100، إحدى مبادرات الرابطة العالمية للسيدات (٢٠٢٦).' },
    ],
  },
];
