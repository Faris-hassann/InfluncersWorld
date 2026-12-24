export type SubBlock = {
  headingEn?: string;
  headingAr?: string;
  introEn?: string;
  introAr?: string;
  bulletsEn?: readonly string[];
  bulletsAr?: readonly string[];
  outroEn?: readonly string[];
  outroAr?: readonly string[];
};

export type TermsSection = {
  id: string;
  titleEn: string;
  titleAr: string;
  introEn?: string;
  introAr?: string;
  blocks: readonly SubBlock[];
  table?: {
    headersEn: readonly [string, string];
    headersAr: readonly [string, string];
    rowsEn: readonly (readonly [string, string])[];
    rowsAr: readonly (readonly [string, string])[];
  };
  closingEn?: readonly string[];
  closingAr?: readonly string[];
};

export const termsSections: readonly TermsSection[] = [
  {
    id: 'section-1',
    titleEn: 'Section One: Influencer and Content Creator Membership Requirements',
    titleAr: 'القسم الأول: شروط الانضمام للمؤثرين وصناع المحتوى',
    blocks: [
      {
        headingEn: '1. Eligibility',
        headingAr: '1. الأهلية للتسجيل',
        introEn: 'Applicants wishing to join Influencer Planet must:',
        introAr: 'يشترط للانضمام إلى كوكب المؤثرين ما يلي:',
        bulletsEn: [
          'Be an active digital influencer, content creator, or public personality with an established presence on at least one social media platform.',
          'Be at least 18 years old. Applicants below this age may register through a parent or legal guardian, subject to applicable laws and regulations.',
          'Provide accurate, complete, and up-to-date personal and professional information.',
          'Maintain at least one active social media account that can be verified.',
          'Agree to comply with the platform’s Terms & Conditions and Professional and Ethical Code of Conduct.',
        ],
        bulletsAr: [
          'أن يكون المتقدم مؤثراً رقمياً أو صانع محتوى أو شخصية عامة لديها نشاط فعلي على إحدى منصات التواصل الاجتماعي.',
          'أن يكون عمر المتقدم 18 عاماً أو أكثر، أو أن يتم التسجيل لمن هم دون ذلك من خلال ولي الأمر أو الممثل القانوني، وفقاً للقوانين والضوابط المعمول بها.',
          'تقديم بيانات شخصية ومهنية صحيحة وكاملة ومحدثة.',
          'امتلاك حساب واحد على الأقل على إحدى منصات التواصل الاجتماعي، بحيث يمكن التحقق من وجوده ونشاطه.',
          'الالتزام بشروط الاستخدام وميثاق السلوك المهني والأخلاقي للمنصة.',
        ],
      },
      {
        headingEn: '2. Profile Submission',
        headingAr: '2. تقديم الملف التعريفي',
        introEn: 'After applying, applicants may be asked to complete a professional profile containing:',
        introAr: 'قد يُطلب من المتقدم بعد إرسال الطلب استكمال ملف تعريفي مهني يتضمن:',
        bulletsEn: [
          'Full legal name and public or professional name, if applicable.',
          'A suitable personal or professional photograph.',
          'A professional biography outlining experience and areas of specialization.',
          'Links to social media accounts.',
          'Current follower numbers and available engagement metrics.',
          'Main content categories and areas of interest.',
        ],
        bulletsAr: [
          'الاسم الحقيقي والاسم المستخدم إعلامياً، إن وجد.',
          'صورة شخصية أو صورة مهنية مناسبة.',
          'نبذة تعريفية عن المؤثر وخبراته ومجال تخصصه.',
          'روابط حساباته على منصات التواصل الاجتماعي.',
          'عدد المتابعين ومؤشرات التفاعل المتاحة وقت التسجيل.',
          'المجالات والموضوعات التي يتناولها المحتوى.',
        ],
      },
      {
        headingEn: '3. Verification',
        headingAr: '3. التحقق من البيانات',
        outroEn: [
          'Influencer Planet reserves the right to review submitted information, social media accounts, links, and engagement metrics, and to request additional documentation or information when necessary.',
          'Submitting an application does not automatically guarantee membership approval.',
          'Membership acceptance does not constitute professional accreditation, a professional license, or an unconditional endorsement of the member’s content or activities.',
        ],
        outroAr: [
          'تحتفظ إدارة كوكب المؤثرين بحق مراجعة البيانات والحسابات والروابط ومؤشرات التفاعل المقدمة، وطلب مستندات أو معلومات إضافية عند الحاجة.',
          'ولا يُعد التسجيل أو إرسال طلب الانضمام قبولاً تلقائياً للعضوية.',
          'كما لا يمثل قبول العضوية شهادة اعتماد مهني أو ترخيصاً لمزاولة أي نشاط، ولا يُعد تزكية مطلقة لجميع أنشطة العضو أو محتواه.',
        ],
      },
      {
        headingEn: '4. Influencer Classification',
        headingAr: '4. تصنيف المؤثرين',
        introEn: 'Influencer Planet may classify members according to various criteria, including:',
        introAr: 'يجوز للمنصة تصنيف المؤثرين وفقاً لمجموعة من المعايير، تشمل:',
        bulletsEn: [
          'Content niche and specialization.',
          'Audience size and follower count.',
          'Engagement levels and available reach metrics.',
          'Social media platforms used.',
          'Target audience characteristics.',
          'Influencer type: human, virtual, or AI-generated.',
          'Other professional criteria determined by the platform.',
        ],
        bulletsAr: [
          'مجال التخصص وطبيعة المحتوى.',
          'حجم الجمهور وعدد المتابعين.',
          'مستوى التفاعل ومؤشرات الوصول المتاحة.',
          'المنصات الرقمية المستخدمة.',
          'طبيعة الجمهور المستهدف.',
          'نوع المؤثر: بشري أو افتراضي أو مولد بالذكاء الاصطناعي.',
          'معايير مهنية أخرى تراها إدارة المنصة مناسبة.',
        ],
        outroEn: [
          'Classification aims to facilitate influencer discovery and connect members with relevant professional and commercial opportunities. It does not guarantee content quality, campaign success, or an absolute ranking of professional value.',
          'Influencer Planet does not impose a mandatory minimum follower count for membership acceptance. The platform welcomes influencers at all levels, including Nano, Micro, Macro, and Mega influencers.',
        ],
        outroAr: [
          'ويهدف التصنيف إلى تسهيل اكتشاف المؤثرين وربطهم بالفرص المهنية والتجارية المناسبة، ولا يعني التصنيف ضماناً لجودة المحتوى أو نجاح الحملات الإعلانية أو ترتيباً مطلقاً للقيمة المهنية للمؤثر.',
          'ولا تضع كوكب المؤثرين حداً أدنى إلزامياً لعدد المتابعين لقبول العضوية، إيماناً بأهمية إتاحة الفرصة لمختلف مستويات المؤثرين، بما في ذلك Nano وMicro وMacro وMega Influencer.',
        ],
      },
    ],
  },
  {
    id: 'section-2',
    titleEn: 'Section Two: Influencer Professional and Ethical Code of Conduct',
    titleAr: 'القسم الثاني: ميثاق السلوك المهني والأخلاقي للمؤثرين',
    introEn: 'All Influencer Planet members are expected to adhere to the following professional and ethical principles.',
    introAr: 'يلتزم كل عضو في كوكب المؤثرين بالمبادئ المهنية والأخلاقية التالية:',
    blocks: [
      {
        headingEn: '1. Credibility and Transparency',
        headingAr: '1. المصداقية والشفافية',
        bulletsEn: [
          'Provide accurate and truthful information and avoid knowingly publishing misleading or fabricated content.',
          'Clearly disclose advertising, sponsorships, and commercial partnerships in accordance with applicable laws and regulations.',
          'Avoid making false or unsubstantiated claims about products or services.',
          'Never misrepresent personal experiences or product results.',
          'Distinguish between factual information, personal opinions, and promotional content.',
        ],
        bulletsAr: [
          'الالتزام بتقديم معلومات صحيحة ودقيقة، وعدم نشر معلومات مضللة أو مختلقة عن عمد.',
          'الإفصاح الواضح عن المحتوى الإعلاني والرعاية والشراكات التجارية وفقاً للقوانين والضوابط المعمول بها.',
          'عدم تقديم ادعاءات كاذبة أو غير مثبتة بشأن المنتجات أو الخدمات.',
          'عدم تضليل الجمهور بشأن التجارب الشخصية أو نتائج استخدام المنتجات.',
          'التمييز بين المعلومات والآراء الشخصية والمحتوى الترويجي.',
        ],
      },
      {
        headingEn: '2. Social Responsibility',
        headingAr: '2. المسؤولية المجتمعية',
        bulletsEn: [
          'Respect human dignity, social values, and the rights of others.',
          'Refrain from publishing content that promotes hatred, bullying, discrimination, or violence.',
          'Consider the potential impact of their content on children, teenagers, and vulnerable audiences.',
          'Avoid exploiting crises or human tragedies for commercial gain or views in ways that violate the dignity of those affected.',
          'Respect cultural and social diversity and refrain from inciting abuse against individuals or groups.',
        ],
        bulletsAr: [
          'احترام القيم الإنسانية والمجتمعية وحقوق الآخرين.',
          'عدم نشر محتوى يحرض على الكراهية أو التنمر أو التمييز أو العنف.',
          'مراعاة التأثير المحتمل للمحتوى على الأطفال والمراهقين والفئات الأكثر عرضة للتأثر.',
          'عدم استغلال الأزمات أو المآسي الإنسانية لتحقيق مكاسب تجارية أو زيادة المشاهدات بصورة تنتهك كرامة المتضررين.',
          'احترام التنوع الثقافي والاجتماعي وعدم التحريض على الإساءة إلى الأفراد أو الفئات.',
        ],
      },
      {
        headingEn: '3. Intellectual Property Rights',
        headingAr: '3. احترام حقوق الملكية الفكرية',
        bulletsEn: [
          'Not use third-party photographs, videos, music, text, or other copyrighted materials without appropriate authorization or legal grounds.',
          'Respect the rights of authors, creators, and trademark owners.',
          'Not impersonate other influencers or use their identities without appropriate consent.',
          'Avoid copying or republishing content in ways that infringe the original owner’s rights.',
          'Obtain necessary permissions when using protected content, images, or voices.',
        ],
        bulletsAr: [
          'عدم استخدام صور أو فيديوهات أو موسيقى أو نصوص أو مواد مملوكة للغير دون تصريح أو سند قانوني.',
          'احترام حقوق المؤلفين والمبدعين وأصحاب العلامات التجارية.',
          'عدم انتحال شخصية مؤثر آخر أو استخدام هويته دون موافقته.',
          'عدم نسخ المحتوى أو إعادة نشره بما ينتهك حقوق صاحبه.',
          'الحصول على الموافقات اللازمة عند استخدام المحتوى أو الصور أو الأصوات التي تتطلب موافقة أصحابها.',
        ],
      },
      {
        headingEn: '4. Digital Integrity and Anti-Manipulation',
        headingAr: '4. مكافحة التلاعب الرقمي',
        bulletsEn: [
          'Not purchase fake followers or artificial engagement to inflate performance metrics.',
          'Not use fake accounts or bots to manipulate engagement or reach.',
          'Not falsify campaign results, reach figures, or view reports.',
          'Not provide misleading performance statistics to brands or institutions.',
          'Cooperate with platform verification procedures when reasonably requested for legitimate professional purposes.',
        ],
        bulletsAr: [
          'عدم شراء متابعين أو تفاعلات وهمية بهدف تضخيم مؤشرات الأداء.',
          'عدم استخدام الحسابات الوهمية أو الروبوتات للتلاعب بالتفاعل أو الوصول.',
          'عدم تزوير نتائج الحملات الإعلانية أو تقارير الوصول والمشاهدات.',
          'عدم تقديم إحصاءات مضللة للعلامات التجارية أو المؤسسات.',
          'التعاون مع المنصة في التحقق من مؤشرات الأداء عند طلب ذلك لأغراض مهنية مشروعة.',
        ],
      },
      {
        headingEn: '5. Responsible Use of Artificial Intelligence',
        headingAr: '5. الاستخدام المسؤول للذكاء الاصطناعي',
        bulletsEn: [
          'Not use AI to impersonate real individuals or reproduce their voices or images without appropriate consent or legal authorization.',
          'Not create or distribute misleading content attributing fabricated statements or positions to real individuals.',
          'Respect image rights, voice rights, and digital identity rights.',
          'Clearly identify virtual personalities and AI-generated influencers where appropriate.',
          'Disclose the use of AI when such disclosure is material to the audience’s understanding of the content or the identity of its presenter.',
        ],
        bulletsAr: [
          'عدم استخدام الذكاء الاصطناعي لانتحال شخصيات حقيقية أو تقليد أصواتها وصورها دون موافقة مناسبة أو سند قانوني.',
          'عدم إنشاء أو نشر محتوى مضلل ينسب تصريحات أو مواقف غير حقيقية إلى أشخاص.',
          'احترام حقوق أصحاب الصور والأصوات والهويات الرقمية.',
          'توضيح طبيعة الشخصيات الافتراضية أو المؤثرين المصنوعين بالذكاء الاصطناعي للجمهور بصورة مناسبة.',
          'الإفصاح عن استخدام الذكاء الاصطناعي عندما يكون ذلك جوهرياً لفهم الجمهور لطبيعة المحتوى أو هوية مقدمه.',
        ],
      },
      {
        headingEn: '6. Audience Respect and Professional Engagement',
        headingAr: '6. احترام الجمهور والتفاعل المهني',
        bulletsEn: [
          'Engage respectfully with audience comments and differing opinions.',
          'Refrain from insults, threats, defamation, and incitement.',
          'Never exploit audience trust to promote unreliable products or services.',
          'Avoid deceptive practices or psychological pressure designed to manipulate purchasing decisions or financial choices.',
          'Correct inaccurate information when identified, whenever reasonably possible and appropriate.',
        ],
        bulletsAr: [
          'التعامل باحترام مع تعليقات الجمهور واختلاف آرائه.',
          'عدم استخدام الإهانات أو التهديد أو التشهير أو التحريض.',
          'عدم استغلال ثقة المتابعين في الترويج لمنتجات أو خدمات غير موثوقة.',
          'عدم استخدام أساليب الخداع أو الضغط النفسي لدفع الجمهور إلى الشراء أو اتخاذ قرارات مالية.',
          'تصحيح المعلومات الخاطئة عند اكتشافها، متى كان ذلك ممكناً ومناسباً.',
        ],
      },
    ],
  },
  {
    id: 'section-3',
    titleEn: 'Section Three: Brand and Business Membership and Usage Rules',
    titleAr: 'القسم الثالث: شروط وقواعد انضمام العلامات التجارية والمؤسسات',
    introEn: 'Influencer Planet provides a professional environment for responsible collaboration between influencers, content creators, brands, and institutions.',
    introAr: 'كوكب المؤثرين مساحة للتواصل والتعاون المهني المسؤول بين المؤثرين وصناع المحتوى والعلامات التجارية والمؤسسات.',
    blocks: [
      {
        headingEn: '1. Accurate Business Information',
        headingAr: '1. دقة بيانات المؤسسة',
        bulletsEn: [
          'Provide their correct legal or commercial name.',
          'Submit official contact details and an authorized representative’s information.',
          'Clearly identify their business or institutional activities.',
          'Provide accurate information about the products or services involved in proposed campaigns.',
          'Ensure that the representative submitting a request is authorized to communicate or initiate collaboration on behalf of the organization.',
        ],
        bulletsAr: [
          'تقديم الاسم القانوني أو التجاري الصحيح.',
          'تقديم بيانات مسؤول التواصل والبريد الإلكتروني الرسمي.',
          'توضيح طبيعة النشاط التجاري أو المؤسسي.',
          'تقديم معلومات دقيقة عن المنتجات أو الخدمات محل الحملات.',
          'التأكد من أن الشخص الذي يمثل المؤسسة لديه الصلاحية اللازمة للتواصل أو تقديم طلبات التعاون.',
        ],
      },
      {
        headingEn: '2. Campaign Transparency',
        headingAr: '2. وضوح أهداف الحملات',
        bulletsEn: [
          'Marketing or communication campaign objectives.',
          'Target audience and geographical scope.',
          'Required content type.',
          'Target social media platforms.',
          'Campaign duration and timeline.',
          'Estimated budget and collaboration terms, where applicable.',
          'Any specific production, publishing, or performance measurement requirements.',
        ],
        bulletsAr: [
          'أهداف الحملة التسويقية أو الاتصالية.',
          'الجمهور المستهدف والنطاق الجغرافي.',
          'طبيعة المحتوى المطلوب.',
          'المنصات الرقمية المستهدفة.',
          'المدة الزمنية للحملة.',
          'الميزانية التقديرية وشروط التعاون، متى أمكن.',
          'أي متطلبات خاصة بالإنتاج أو النشر أو قياس الأداء.',
        ],
      },
      {
        headingEn: '3. Respect for Influencer Independence',
        headingAr: '3. احترام استقلالية المؤثر',
        bulletsEn: [
          'Respect the influencer’s professional identity and personal values.',
          'Not request misleading information or unsupported product claims.',
          'Agree in advance on the scope of work, compensation, and content usage rights.',
          'Not reuse influencer content beyond the agreed scope without appropriate authorization.',
          'Respect the influencer’s right to disclose commercial partnerships in accordance with applicable laws and regulations.',
          'Avoid imposing practices that compromise the influencer’s credibility or professional independence.',
        ],
        bulletsAr: [
          'احترام الهوية المهنية والشخصية للمؤثر.',
          'عدم مطالبة المؤثر بتقديم معلومات مضللة أو ادعاءات غير مثبتة.',
          'الاتفاق المسبق على نطاق العمل والمقابل المالي وحقوق استخدام المحتوى.',
          'عدم إعادة استخدام محتوى المؤثر خارج نطاق الاتفاق دون موافقة مناسبة.',
          'احترام حق المؤثر في الإفصاح عن طبيعة التعاون التجاري وفقاً للقوانين والضوابط المعمول بها.',
          'عدم فرض ممارسات تتعارض مع المصداقية أو الاستقلالية المهنية للمؤثر.',
        ],
      },
      {
        headingEn: '4. Legal and Advertising Compliance',
        headingAr: '4. الالتزام بالقوانين والإعلانات',
        outroEn: [
          'Brands and institutions are responsible for the accuracy of information and claims relating to their products and services, and for complying with applicable advertising, consumer protection, personal data protection, and intellectual property regulations.',
          'They must not use the platform to promote prohibited products, services, or unlawful activities.',
        ],
        outroAr: [
          'تتحمل العلامة التجارية أو المؤسسة مسؤولية صحة المعلومات والادعاءات المتعلقة بمنتجاتها وخدماتها، والالتزام بالقوانين والضوابط المنظمة للإعلانات وحماية المستهلك والبيانات الشخصية وحقوق الملكية الفكرية.',
          'كما تلتزم بعدم استخدام المنصة للترويج لأنشطة أو منتجات أو خدمات محظورة أو مخالفة للقانون.',
        ],
      },
    ],
  },
  {
    id: 'section-4',
    titleEn: 'Section Four: Membership Rights and Responsibilities',
    titleAr: 'القسم الرابع: حقوق وواجبات أعضاء المنصة',
    blocks: [
      {
        headingEn: '1. Influencer and Content Creator Rights',
        headingAr: '1. حقوق المؤثرين وصناع المحتوى',
        bulletsEn: [
          'Create a professional profile on the platform, subject to membership requirements.',
          'Showcase their specialization, work, and social media accounts.',
          'Access available collaboration opportunities through the platform’s services.',
          'Request updates or corrections to their profile information.',
          'Have their personal data protected in accordance with the Privacy Policy and applicable laws.',
          'Retain intellectual property rights to their original content.',
          'Submit complaints or appeals in accordance with the platform’s procedures.',
        ],
        bulletsAr: [
          'إنشاء ملف تعريفي مهني على المنصة وفقاً لشروط العضوية.',
          'عرض تخصصه وأعماله وروابط حساباته.',
          'الاطلاع على فرص التعاون المتاحة من خلال الخدمات التي توفرها المنصة.',
          'طلب تحديث أو تصحيح بياناته.',
          'حماية بياناته وفقاً لسياسة الخصوصية والقوانين المعمول بها.',
          'الاحتفاظ بحقوق الملكية الفكرية لمحتواه الأصلي.',
          'تقديم الشكاوى أو التظلمات وفقاً للإجراءات المعتمدة.',
        ],
      },
      {
        headingEn: '2. Influencer and Content Creator Responsibilities',
        headingAr: '2. التزامات المؤثرين وصناع المحتوى',
        bulletsEn: [
          'Keep their profile information accurate and updated.',
          'Provide truthful and reliable information.',
          'Comply with the Professional and Ethical Code of Conduct.',
          'Respect intellectual property rights.',
          'Disclose advertisements and commercial partnerships.',
          'Avoid misuse of the platform or other members’ information.',
        ],
        bulletsAr: [
          'تحديث بياناته بصورة دورية.',
          'تقديم معلومات صحيحة ودقيقة.',
          'احترام ميثاق السلوك المهني والأخلاقي.',
          'احترام حقوق الملكية الفكرية.',
          'الإفصاح عن الإعلانات والشراكات التجارية.',
          'عدم إساءة استخدام المنصة أو بيانات الأعضاء الآخرين.',
        ],
      },
      {
        headingEn: '3. Brand and Business Rights',
        headingAr: '3. حقوق العلامات التجارية والمؤسسات',
        bulletsEn: [
          'Create a business profile in accordance with platform requirements.',
          'Search for influencers and content creators using available classifications.',
          'Submit collaboration and campaign requests.',
          'Access publicly displayed professional profile information.',
          'Request contact with influencers through the platform’s available communication mechanisms.',
        ],
        bulletsAr: [
          'إنشاء ملف تعريفي وفقاً لشروط المنصة.',
          'البحث عن المؤثرين وصناع المحتوى وفقاً للتصنيفات المتاحة.',
          'تقديم طلبات التعاون والحملات.',
          'الاطلاع على المعلومات المهنية المنشورة على الملفات التعريفية.',
          'طلب التواصل مع المؤثرين من خلال آليات التواصل التي توفرها المنصة.',
        ],
      },
      {
        headingEn: '4. Brand and Business Responsibilities',
        headingAr: '4. التزامات العلامات التجارية والمؤسسات',
        bulletsEn: [
          'Provide accurate and updated information.',
          'Respect influencer rights and professional independence.',
          'Comply with agreed contractual terms.',
          'Respect data privacy and use information only for authorized purposes.',
          'Refrain from submitting requests involving misleading or unlawful content.',
        ],
        bulletsAr: [
          'تقديم بيانات صحيحة ومحدثة.',
          'احترام حقوق المؤثرين واستقلاليتهم المهنية.',
          'الالتزام بشروط الاتفاقات المبرمة.',
          'احترام خصوصية البيانات وعدم استخدامها خارج الأغراض المصرح بها.',
          'عدم تقديم طلبات تتضمن محتوى مضللاً أو مخالفاً للقانون.',
        ],
      },
    ],
  },
  {
    id: 'section-5',
    titleEn: 'Section Five: Membership Review and Approval Policy',
    titleAr: 'القسم الخامس: سياسة مراجعة وقبول العضوية',
    blocks: [
      {
        introEn: 'Membership applications are reviewed through an organized process that may include:',
        introAr: 'تتم مراجعة طلبات الانضمام وفقاً لآلية تنظيمية تتضمن:',
        bulletsEn: [
          '1. Receiving the application and required information.',
          '2. Reviewing the professional profile.',
          '3. Verifying submitted social media accounts and links.',
          '4. Assessing content compatibility with the platform’s Code of Conduct.',
          '5. Requesting additional information when necessary.',
          '6. Notifying applicants of the review outcome.',
        ],
        bulletsAr: [
          '1. استلام طلب التسجيل والبيانات المطلوبة.',
          '2. مراجعة الملف التعريفي.',
          '3. التحقق من الروابط والحسابات المقدمة.',
          '4. مراجعة طبيعة المحتوى ومدى توافقه مع ميثاق المنصة.',
          '5. طلب معلومات إضافية عند الحاجة.',
          '6. إخطار المتقدم بنتيجة المراجعة.',
        ],
        outroEn: [
          'Influencer Planet reserves the right to accept or reject applications in accordance with its published membership and usage criteria, subject to applicable non-discrimination laws.',
          'Membership approval does not guarantee the quality of every piece of content published by a member or constitute unconditional endorsement of their activities.',
        ],
        outroAr: [
          'تحتفظ إدارة المنصة بحق قبول أو رفض الطلبات وفقاً لمعايير العضوية والاستخدام المعلنة، مع مراعاة عدم التمييز غير المشروع بين المتقدمين.',
          'ولا يشكل قبول العضوية ضماناً لجودة كل محتوى ينشره العضو أو مصادقة مطلقة على جميع أنشطته.',
        ],
      },
    ],
  },
  {
    id: 'section-6',
    titleEn: 'Section Six: Violations and Disciplinary Measures',
    titleAr: 'القسم السادس: المخالفات والإجراءات التنظيمية',
    introEn: 'Influencer Planet reserves the right to take appropriate action when membership requirements or the Code of Conduct are violated. Actions may vary according to the nature, severity, and recurrence of the violation.',
    introAr: 'تحتفظ إدارة كوكب المؤثرين بحق اتخاذ الإجراءات المناسبة عند مخالفة شروط العضوية أو ميثاق السلوك، وفقاً لطبيعة المخالفة وجسامتها وتكرارها.',
    blocks: [
      {
        introEn: 'Possible measures include:',
        introAr: 'وقد تشمل الإجراءات:',
        bulletsEn: [
          'Notice or warning.',
          'Request for correction of information or removal of violating content.',
          'Temporary profile suspension.',
          'Restriction of certain platform services.',
          'Membership suspension or termination.',
          'Legal action when necessary.',
        ],
        bulletsAr: [
          'التنبيه أو الإنذار.',
          'طلب تصحيح البيانات أو إزالة المحتوى المخالف.',
          'تعليق الملف التعريفي مؤقتاً.',
          'تقييد بعض خدمات المنصة.',
          'تعليق العضوية أو إنهاؤها.',
          'اتخاذ الإجراءات القانونية عند الضرورة.',
        ],
      },
    ],
    table: {
      headersEn: ['Violation', 'Possible Action'],
      headersAr: ['نوع المخالفة', 'الإجراء المحتمل'],
      rowsEn: [
        ['Inaccurate information', 'Request for correction or verification'],
        ['Failure to update profile information', 'Update request or service restriction'],
        ['Artificial followers or engagement manipulation', 'Account review or membership suspension'],
        ['Intellectual property infringement', 'Content removal or membership suspension'],
        ['Misleading audiences or non-compliant advertising', 'Urgent review and appropriate action'],
        ['Identity impersonation or fraud', 'Suspension or termination following investigation'],
      ],
      rowsAr: [
        ['تقديم بيانات غير دقيقة', 'طلب التصحيح أو التحقق'],
        ['عدم تحديث البيانات', 'طلب التحديث أو تقييد بعض الخدمات'],
        ['التلاعب بالمتابعين والتفاعل', 'مراجعة الحساب أو تعليق العضوية'],
        ['انتهاك حقوق الملكية الفكرية', 'إزالة المحتوى أو تعليق العضوية'],
        ['تضليل الجمهور أو الإعلان المخالف', 'مراجعة عاجلة واتخاذ الإجراء المناسب'],
        ['انتحال الهوية أو الاحتيال', 'تعليق أو إنهاء العضوية وفقاً للتحقيق'],
      ],
    },
    closingEn: [
      'Members have the right to submit an appeal or request a review of disciplinary decisions within the timeframe and procedures specified by the platform.',
      'Urgent action to protect users or comply with legal obligations does not prevent the platform from notifying the member and providing an opportunity to respond whenever appropriate.',
    ],
    closingAr: [
      'ويحق للعضو تقديم تظلم أو طلب مراجعة القرار خلال المدة والإجراءات التي تحددها المنصة.',
      'ولا يمنع اتخاذ إجراء عاجل لحماية المستخدمين أو الامتثال للقانون من إخطار العضو وإتاحة فرصة للرد متى كان ذلك مناسباً.',
    ],
  },
  {
    id: 'section-7',
    titleEn: 'Section Seven: Privacy and Data Protection',
    titleAr: 'القسم السابع: حماية البيانات والخصوصية',
    blocks: [
      {
        introEn: 'Influencer Planet is committed to establishing a clear framework for protecting the personal data of members, brands, and institutions. This framework includes:',
        introAr: 'تلتزم المنصة بوضع سياسة واضحة لحماية بيانات الأعضاء والعلامات التجارية والمؤسسات، وتشمل:',
        bulletsEn: [
          'Identifying the data collected and the purposes for which it is used.',
          'Collecting only the data necessary for the stated purposes.',
          'Not sharing personal data with third parties except where legally justified and with the necessary permissions.',
          'Establishing access controls for member profiles.',
          'Providing mechanisms to request data corrections or deletion in accordance with applicable law.',
          'Clarifying data retention periods and security procedures.',
          'Implementing appropriate technical and organizational safeguards.',
          'Not using members’ photographs in promotional campaigns without appropriate consent.',
        ],
        bulletsAr: [
          'تحديد البيانات التي يتم جمعها وأغراض استخدامها.',
          'جمع البيانات اللازمة فقط للأغراض المعلنة.',
          'عدم مشاركة البيانات الشخصية مع أطراف خارجية إلا وفقاً للأساس القانوني والموافقات اللازمة.',
          'تحديد صلاحيات الوصول إلى بيانات الأعضاء.',
          'إتاحة آلية لتصحيح البيانات أو طلب حذفها وفقاً للقانون.',
          'توضيح مدة الاحتفاظ بالبيانات وآلية تأمينها.',
          'اتخاذ التدابير الفنية والتنظيمية المناسبة لحماية البيانات.',
          'عدم استخدام صور الأعضاء في حملات دعائية للمنصة دون موافقة مناسبة.',
        ],
        outroEn: ['Personal data processing is governed by the platform’s separate Privacy Policy and applicable laws.'],
        outroAr: ['وتخضع معالجة البيانات الشخصية لسياسة الخصوصية المستقلة للمنصة والقوانين واجبة التطبيق.'],
      },
    ],
  },
  {
    id: 'section-8',
    titleEn: 'Section Eight: Intellectual Property Rights of the Platform and Members',
    titleAr: 'القسم الثامن: حقوق الملكية الفكرية للمنصة والأعضاء',
    blocks: [
      {
        headingEn: '1. Platform Intellectual Property',
        headingAr: '1. حقوق المنصة',
        outroEn: [
          'The Influencer Planet name, logo, brand identity, design elements, and original platform content are assets protected by applicable intellectual property laws.',
          'The platform’s name, logo, or brand identity may not be used commercially without prior written authorization from the management.',
        ],
        outroAr: [
          'يُعد اسم وشعار وهوية كوكب المؤثرين والعناصر التصميمية والمحتوى الأصلي الخاص بالمنصة من الأصول التي تتمتع بالحماية القانونية وفقاً للقوانين المنظمة لحقوق الملكية الفكرية.',
          'ولا يجوز استخدام اسم المنصة أو شعارها أو هويتها تجارياً دون الحصول على تصريح كتابي مسبق من الإدارة.',
        ],
      },
      {
        headingEn: '2. Influencer Intellectual Property',
        headingAr: '2. حقوق المؤثرين',
        bulletsEn: [
          'Influencer retain ownership of their original content unless a separate agreement provides otherwise.',
          'Membership does not transfer ownership of influencer content to the platform.',
          'The platform may not reuse member content for promotional or commercial purposes beyond the authorized scope without appropriate consent.',
          'Membership does not grant influencers the right to officially represent Influencer Planet without written authorization.',
        ],
        bulletsAr: [
          'يحتفظ المؤثر بحقوق الملكية الفكرية لمحتواه الأصلي، ما لم يوجد اتفاق مستقل ينص على خلاف ذلك.',
          'لا تمنح العضوية المنصة ملكية محتوى المؤثر.',
          'لا يجوز للمنصة إعادة استخدام محتوى العضو لأغراض دعائية أو تجارية خارج نطاق الاستخدام المصرح به دون موافقة مناسبة.',
          'لا تمنح العضوية المؤثر حق تمثيل المنصة رسمياً دون تفويض كتابي.',
        ],
      },
    ],
  },
  {
    id: 'section-9',
    titleEn: 'Section Nine: Membership Fees and Subscription Policy',
    titleAr: 'القسم التاسع: الرسوم والاشتراكات',
    introEn: 'Influencer Planet aims to provide a flexible membership model that encourages participation from influencers at all levels. The following model is proposed for the initial launch phase:',
    introAr: 'تسعى كوكب المؤثرين إلى توفير نموذج عضوية مرن يدعم مشاركة المؤثرين بمختلف مستوياتهم. ويُقترح في مرحلة الإطلاق اعتماد النموذج التالي:',
    blocks: [],
    table: {
      headersEn: ['Membership or Service Type', 'Proposed Policy'],
      headersAr: ['نوع العضوية أو الخدمة', 'السياسة المقترحة'],
      rowsEn: [
        ['Basic influencer registration', 'Free during the launch phase'],
        ['Premium profile', 'Optional paid service in the future'],
        ['Brand services', 'According to the applicable subscription or service model'],
        ['Advertising campaign management', 'Subject to a separate agreement'],
        ['Consulting and promotional services', 'Fees disclosed in advance'],
      ],
      rowsAr: [
        ['التسجيل الأساسي للمؤثرين', 'مجاني في مرحلة الإطلاق'],
        ['الملف التعريفي المميز', 'خدمة اختيارية مدفوعة مستقبلاً'],
        ['خدمات العلامات التجارية', 'وفق نظام الاشتراك أو الخدمة المعتمد'],
        ['إدارة الحملات الإعلانية', 'وفق اتفاق مستقل'],
        ['الخدمات الاستشارية والترويجية', 'بمقابل يُعلن عنه مسبقاً'],
      ],
    },
    closingEn: [
      'No undisclosed fees or commissions will be imposed. Any changes to the fee structure will be communicated to users in advance. All applicable fees, paid services, and commissions must be clearly disclosed before any financial commitment is made.',
    ],
    closingAr: [
      'ولا تُفرض أي رسوم أو عمولات غير معلنة، ولا يتم تغيير سياسة الرسوم دون إخطار المستخدمين مسبقاً. ويجب توضيح جميع الرسوم والخدمات المدفوعة والعمولات قبل إتمام أي التزام مالي.',
    ],
  },
  {
    id: 'section-10',
    titleEn: 'Section Ten: Platform Disclaimer and Limitation of Liability',
    titleAr: 'القسم العاشر: حدود مسؤولية المنصة',
    blocks: [
      {
        introEn: 'Influencer Planet operates as a platform designed to showcase influencers and content creators and facilitate professional communication and collaboration, within the scope of services expressly provided by the platform. Accordingly:',
        introAr: 'تعمل كوكب المؤثرين كمنصة للتعريف بالمؤثرين وصناع المحتوى وتيسير فرص التواصل والتعاون المهني، وذلك في حدود الخدمات التي تعلن المنصة عن تقديمها. وبناءً عليه:',
        bulletsEn: [
          'The platform does not guarantee marketing results, sales, or specific engagement rates.',
          'The platform does not guarantee that any commercial agreement between an influencer and a brand will be successfully concluded.',
          'The platform is not responsible for independent commercial agreements entered into by parties outside the scope of services it undertakes to provide, without prejudice to any legal liability that cannot lawfully be excluded.',
          'Each party remains responsible for its own legal and contractual obligations.',
          'The publication of a member’s profile does not constitute unconditional endorsement or guarantee of their conduct or future performance.',
          'The platform is not responsible for inaccurate information submitted by members, while retaining the right to take appropriate action when such inaccuracies are identified.',
        ],
        bulletsAr: [
          'لا تضمن المنصة تحقيق نتائج تسويقية أو مبيعات أو نسب تفاعل معينة.',
          'لا تضمن المنصة إتمام أي اتفاق تجاري بين المؤثر والعلامة التجارية.',
          'لا تتحمل المنصة مسؤولية الاتفاقات التجارية المستقلة التي يبرمها الأطراف خارج نطاق الخدمات التي تتعهد بتقديمها، وذلك دون الإخلال بأي مسؤولية قانونية لا يجوز استبعادها.',
          'يتحمل كل طرف مسؤولية التزاماته القانونية والتعاقدية.',
          'لا تعني إتاحة الملف التعريفي لأي عضو تزكية مطلقة له أو ضماناً لسلوكه أو أدائه المستقبلي.',
          'لا تتحمل المنصة مسؤولية أي بيانات غير صحيحة يقدمها الأعضاء، مع احتفاظها بحق اتخاذ الإجراءات المناسبة عند اكتشافها.',
        ],
      },
    ],
  },
  {
    id: 'section-11',
    titleEn: 'Section Eleven: Membership Cancellation and Termination',
    titleAr: 'القسم الحادي عشر: إلغاء العضوية وإنهاؤها',
    blocks: [
      {
        introEn: 'Members may request cancellation of their membership through the procedures made available on the platform. Influencer Planet reserves the right to suspend or terminate membership in cases including:',
        introAr: 'يحق للعضو طلب إلغاء عضويته وفقاً للإجراءات المتاحة على المنصة. كما يحق لإدارة كوكب المؤثرين تعليق أو إنهاء العضوية في حالات تشمل:',
        bulletsEn: [
          'Submission of false or misleading information.',
          'Repeated violations of the Professional Code of Conduct.',
          'Use of the platform for fraudulent or unlawful activities.',
          'Infringement of third-party rights or misuse of personal data.',
          'Deliberate manipulation of performance metrics.',
          'Deliberate harm to the platform or its members through unlawful practices.',
        ],
        bulletsAr: [
          'تقديم معلومات مزيفة أو مضللة.',
          'المخالفة المتكررة لميثاق السلوك المهني.',
          'استخدام المنصة في أنشطة احتيالية أو غير قانونية.',
          'انتهاك حقوق الآخرين أو إساءة استخدام بياناتهم.',
          'التلاعب المتعمد بمؤشرات الأداء.',
          'الإضرار المتعمد بسمعة المنصة أو أعضائها من خلال ممارسات غير مشروعة.',
        ],
        outroEn: [
          'Where appropriate, the member will be notified and given an opportunity to respond or appeal, except where urgent action is necessary to protect users or comply with legal obligations.',
          'Membership cancellation does not affect obligations arising before the cancellation date or the legal rights of the parties.',
        ],
        outroAr: [
          'مع مراعاة إخطار العضو وإتاحة فرصة للرد أو التظلم متى كان ذلك مناسباً، باستثناء الحالات التي تستدعي إجراءً عاجلاً لحماية المستخدمين أو الامتثال للقانون.',
          'ولا يؤثر إلغاء العضوية على الالتزامات التي نشأت قبل تاريخ الإلغاء، أو على الحقوق القانونية المستحقة للأطراف.',
        ],
      },
    ],
  },
  {
    id: 'section-12',
    titleEn: 'Section Twelve: Amendments and Governing Law',
    titleAr: 'القسم الثاني عشر: التعديلات القانونية والتنظيمية',
    blocks: [
      {
        outroEn: [
          'Influencer Planet reserves the right to amend or update these Membership and Usage Terms whenever necessary.',
          'The platform will publish updated versions with their effective dates and notify users of material changes through appropriate communication channels.',
          'Continued use of the platform after the effective date of amendments constitutes acceptance of the updated terms to the extent permitted by applicable law.',
          'These Terms & Conditions are governed by the laws and regulations of the Arab Republic of Egypt, without prejudice to mandatory legal provisions applicable to users in other jurisdictions.',
        ],
        outroAr: [
          'تحتفظ إدارة كوكب المؤثرين بحق تحديث شروط العضوية وقواعد الاستخدام كلما اقتضت الحاجة.',
          'وتلتزم المنصة بنشر النسخة المحدثة وتاريخ سريانها، وإخطار المستخدمين بالتعديلات الجوهرية وفقاً للآليات المناسبة.',
          'ويُعد استمرار استخدام المنصة بعد سريان التعديلات قبولاً بها، بالقدر الذي يسمح به القانون واجب التطبيق.',
          'وتخضع هذه الشروط للقوانين واللوائح المعمول بها في جمهورية مصر العربية، مع مراعاة القواعد القانونية واجبة التطبيق على المستخدمين من الدول الأخرى.',
        ],
      },
    ],
  },
];
