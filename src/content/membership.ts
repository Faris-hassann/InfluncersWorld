import type { Faq } from './faqs';
import { applicationPrivacy } from './privacy';

/**
 * Influencer membership copy for /influencers/. Every rule here restates the
 * Membership Terms (src/components/TermsPage.tsx) and the FAQ; keep them in step.
 */
type Text = { en: string; ar: string };
type Card = { titleEn: string; titleAr: string; textEn: string; textAr: string };

export const tracks: readonly Card[] = [
  {
    titleEn: 'If you are just starting',
    titleAr: 'إذا كنت في بداية الطريق',
    textEn:
      'Discover your talent in the Educational Hub, learn the basics of content and personal branding, and read the Knowledge Hub before your first brand deal.',
    textAr:
      'اكتشف موهبتك في المركز التعليمي، وتعلّم أساسيات صناعة المحتوى وبناء العلامة الشخصية، وتصفح مركز المعرفة قبل أول تعاون تجاري لك.',
  },
  {
    titleEn: 'If you are already established',
    titleAr: 'إذا كنت صانع محتوى محترفاً',
    textEn:
      'Strengthen your brand and media visibility in the Stardom Hub, get advice on contracts and partnerships, and share your experience with the community.',
    textAr:
      'عزّز علامتك الشخصية وظهورك الإعلامي في مركز النجومية، واحصل على استشارات حول العقود والشراكات، وشارك خبرتك مع المجتمع.',
  },
];

export const requirements: readonly Text[] = [
  {
    en: 'You are an influencer, content creator or public personality active on at least one social media platform.',
    ar: 'أن تكون مؤثراً أو صانع محتوى أو شخصية عامة لديها نشاط فعلي على منصة تواصل اجتماعي واحدة على الأقل.',
  },
  {
    en: 'You have at least one active account that we can verify.',
    ar: 'أن تمتلك حساباً نشطاً واحداً على الأقل يمكن التحقق منه.',
  },
  {
    en: 'You are 18 or older. Younger creators can apply through a parent or legal guardian.',
    ar: 'أن يكون عمرك ١٨ عاماً أو أكثر، ويمكن لمن هم أصغر سناً التقديم من خلال ولي الأمر أو الممثل القانوني.',
  },
  {
    en: 'You provide accurate information and agree to the Terms & Conditions and the Code of Conduct.',
    ar: 'أن تقدم بيانات صحيحة وتوافق على الشروط والأحكام وميثاق السلوك المهني والأخلاقي.',
  },
];

export const benefits: readonly Card[] = [
  {
    titleEn: 'Professional visibility',
    titleAr: 'ظهور مهني',
    textEn: 'Be part of a professional network and build a personal brand that people trust.',
    textAr: 'كن جزءاً من شبكة مهنية، وابنِ علامة شخصية تحظى بثقة الجمهور.',
  },
  {
    titleEn: 'Training',
    titleAr: 'التدريب',
    textEn: 'Take part in training programs and workshops on content, communication, branding and media ethics.',
    textAr: 'شارك في برامج تدريبية وورش عمل حول المحتوى والاتصال والعلامة الشخصية وأخلاقيات الإعلام.',
  },
  {
    titleEn: 'Consultation',
    titleAr: 'الاستشارات',
    textEn: 'Ask for guidance on your career, content strategy, brand partnerships, and legal or ethical questions.',
    textAr: 'اطلب المشورة حول مسارك المهني واستراتيجية المحتوى والشراكات التجارية والجوانب القانونية والأخلاقية.',
  },
  {
    titleEn: 'Access to opportunities',
    titleAr: 'الوصول إلى الفرص',
    textEn:
      'Be considered when brands look for suitable creators. The brand makes the final choice, so paid work is not guaranteed.',
    textAr:
      'كن ضمن الترشيحات عندما تبحث العلامات التجارية عن صناع محتوى مناسبين. ويبقى القرار النهائي للعلامة التجارية، لذلك لا نضمن تعاونات مدفوعة.',
  },
];

export const membershipCosts: readonly (Card & { tagEn: string; tagAr: string })[] = [
  {
    tagEn: 'Free',
    tagAr: 'مجاني',
    titleEn: 'Influencer membership',
    titleAr: 'عضوية المؤثرين',
    textEn: 'Registration and membership are free for the first year.',
    textAr: 'التسجيل والعضوية مجانيان خلال السنة الأولى.',
  },
  {
    tagEn: 'Paid service',
    tagAr: 'خدمة مدفوعة',
    titleEn: 'Consulting and promotional services',
    titleAr: 'الخدمات الاستشارية والترويجية',
    textEn: 'Optional. Fees are disclosed to you before you commit to anything.',
    textAr: 'اختيارية، ويُعلن عن رسومها مسبقاً قبل أي التزام من جانبك.',
  },
  {
    tagEn: 'Future option',
    tagAr: 'خيار مستقبلي',
    titleEn: 'Premium profile',
    titleAr: 'الملف التعريفي المميز',
    textEn: 'Not available yet. It is planned as an optional paid upgrade, and basic membership will not depend on it.',
    textAr: 'غير متاح حالياً، ومن المخطط تقديمه كترقية اختيارية مدفوعة لا ترتبط بها العضوية الأساسية.',
  },
];

/** Shown on /influencers/ and under every application form. */
export const steps: readonly Card[] = [
  {
    titleEn: 'Confirmation',
    titleAr: 'تأكيد الاستلام',
    textEn:
      'As soon as you send the form, the page confirms that we received your application.',
    textAr:
      'بمجرد إرسال النموذج، تظهر لك على الصفحة رسالة تؤكد استلام طلبك.',
  },
  {
    titleEn: 'First reply within 3–5 business days',
    titleAr: 'رد أولي خلال ٣ إلى ٥ أيام عمل',
    textEn:
      'Our team contacts you by email. We ask for anything still needed, such as your account links or content field. An introduction video is optional.',
    textAr:
      'يتواصل معك فريقنا عبر البريد الإلكتروني ويطلب ما ينقص طلبك، مثل روابط حساباتك أو مجال محتواك. والفيديو التعريفي اختياري.',
  },
  {
    titleEn: 'Review',
    titleAr: 'المراجعة',
    textEn:
      'We check your accounts and information, and that your work fits the Code of Conduct. Follower numbers do not decide the result.',
    textAr:
      'نراجع حساباتك وبياناتك ومدى توافق عملك مع ميثاق الشرف، ولا يحدد عدد المتابعين نتيجة الطلب.',
  },
  {
    titleEn: 'Decision by email',
    titleAr: 'القرار عبر البريد الإلكتروني',
    textEn:
      'We tell you whether you were approved or not. Applying does not guarantee approval, and you can apply again if your situation changes.',
    textAr:
      'نخطرك بقبول طلبك أو عدم قبوله. ولا يضمن تقديم الطلب القبول، ويمكنك التقديم مرة أخرى إذا تغيرت ظروفك.',
  },
  {
    titleEn: 'Activation',
    titleAr: 'تفعيل العضوية',
    textEn:
      'Your membership starts when we send your approval email. It tells you which hub suits your stage and how to begin.',
    textAr:
      'تبدأ عضويتك عند إرسال رسالة الموافقة، وتوضح لك المركز المناسب لمرحلتك وكيفية البدء.',
  },
  {
    titleEn: 'Fees',
    titleAr: 'الرسوم',
    textEn:
      'Applying costs nothing, and influencer membership is free for the first year. Training, consultation and brand services may have fees, which we tell you before you commit.',
    textAr:
      'التقديم مجاني، وعضوية المؤثرين مجانية خلال السنة الأولى. وقد تترتب رسوم على التدريب والاستشارات وخدمات العلامات التجارية، ونوضحها لك قبل أي التزام.',
  },
];

export const membershipFaqs: readonly Faq[] = [
  {
    qEn: 'Is there a minimum number of followers?',
    qAr: 'هل يوجد حد أدنى لعدد المتابعين؟',
    aEn: 'No. There is no minimum follower requirement. Nano, micro, macro and mega influencers can all apply, and so can creators who are just starting.',
    aAr: 'لا يوجد حد أدنى لعدد المتابعين. يمكن للمؤثرين بمختلف فئاتهم (نانو ومايكرو وماكرو وميجا) التقديم، وكذلك صناع المحتوى في بداية رحلتهم.',
  },
  {
    qEn: 'How much does membership cost?',
    qAr: 'كم تبلغ رسوم العضوية؟',
    aEn: 'Membership is free for the first year. Consulting and promotional services are optional and paid, and their fees are disclosed in advance. Any change to the fee policy is communicated to members beforehand.',
    aAr: 'العضوية مجانية خلال السنة الأولى. أما الخدمات الاستشارية والترويجية فهي اختيارية ومدفوعة ويُعلن عن رسومها مسبقاً، ويُخطر الأعضاء مسبقاً بأي تغيير في سياسة الرسوم.',
  },
  {
    qEn: 'Does membership guarantee paid work with brands?',
    qAr: 'هل تضمن العضوية الحصول على تعاونات مدفوعة؟',
    aEn: 'No. We connect creators with brands that are looking for them, but each opportunity depends on the campaign requirements and the brand’s choice.',
    aAr: 'لا. نُيسّر التواصل بين صناع المحتوى والعلامات التجارية الباحثة عنهم، لكن كل فرصة تعتمد على متطلبات الحملة واختيار العلامة التجارية.',
  },
  {
    qEn: 'Does approval mean that I am accredited?',
    qAr: 'هل تعني الموافقة أنني حاصل على اعتماد مهني؟',
    aEn: 'No. Approval confirms your membership. It is not a professional licence, an accreditation, or an endorsement of all your content.',
    aAr: 'لا. الموافقة تؤكد عضويتك فقط، ولا تُعد ترخيصاً أو شهادة اعتماد مهني أو تزكية لجميع محتواك.',
  },
  {
    qEn: 'What happens if a member breaks the Code of Conduct?',
    qAr: 'ماذا يحدث إذا خالف العضو ميثاق الشرف؟',
    aEn: 'Repeated violations, false information or manipulated performance figures can lead to suspension or termination of membership.',
    aAr: 'قد تؤدي المخالفات المتكررة أو تقديم معلومات مضللة أو التلاعب بمؤشرات الأداء إلى تعليق العضوية أو إنهائها.',
  },
  {
    qEn: 'What happens after I apply for membership?',
    qAr: 'ماذا يحدث بعد تقديم طلب العضوية؟',
    aEn: 'The page confirms that we received your application, and our team replies by email within 3–5 business days. We then review your accounts and information and email you the decision. Your membership starts with the approval email.',
    aAr: 'تؤكد لك الصفحة استلام طلبك، ثم يرد عليك فريقنا عبر البريد الإلكتروني خلال ٣ إلى ٥ أيام عمل. بعد ذلك نراجع حساباتك وبياناتك ونرسل إليك القرار، وتبدأ عضويتك مع رسالة الموافقة.',
  },
  {
    qEn: 'Who can see my application, and how long is it kept?',
    qAr: 'من يمكنه الاطلاع على طلبي؟ وما مدة الاحتفاظ به؟',
    aEn: `${applicationPrivacy.access.en} ${applicationPrivacy.rejected.en} ${applicationPrivacy.members.en}`,
    aAr: `${applicationPrivacy.access.ar} ${applicationPrivacy.rejected.ar} ${applicationPrivacy.members.ar}`,
  },
];
