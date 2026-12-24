export const parties = [
  {
    titleEn: 'First Party: The Advertising Agency',
    titleAr: 'الطرف الأول: الوكالة الإعلانية',
    textEn:
      'Agency Name: (ـــــ), represented by (Name of Legal Representative), Correspondence Address: (ـــــ), hereinafter referred to as the “Agency.”',
    textAr:
      '(اسم الوكالة)، ويمثلها (اسم الممثل القانوني)، عنوان المراسلة: (ـــ)، ويشار إليها لاحقًا بـ "الوكالة".',
  },
  {
    titleEn: 'Second Party: The Influencer',
    titleAr: 'الطرف الثاني: الإنفلونسر',
    textEn:
      'Full Name: (ـــــ), publicly known as: (ـــــ), Social Media Account Name(s): (ـــــ), Residential Address: (ـــــ), hereinafter referred to as the “Influencer.”',
    textAr:
      'الاسم الكامل: (ـــ)، والشهير بـ: (ـــ)، اسم الحساب على منصات التواصل: (ـــ)، عنوان الإقامة: (ـــ)، ويشار إليه لاحقًا بـ "المؤثر".',
  },
  {
    titleEn: 'Third Party (Where Applicable): The Client / Advertiser',
    titleAr: 'الطرف الثالث (عند الحاجة): العميل (الشركة المعلنة)',
    textEn:
      'Company Name: (ـــــ), represented by (Name of Legal Representative), Business Activity: (Brief description of the product or service), hereinafter referred to as the “Client” or the “Company.”',
    textAr:
      'اسم الشركة: (ـــ)، ويمثلها (اسم الممثل القانوني)، نوع النشاط: (وصف مختصر للخدمة أو المنتج)، ويشار إليها لاحقًا بـ "العميل" أو "الشركة".',
  },
] as const;

export const articles = [
  {
    titleEn: 'Article 1: Purpose of the Agreement',
    titleAr: 'أولًا: الغرض من التعاقد',
    bulletsEn: [
      "The Parties agree that the Influencer shall promote the Client's product(s) or service(s) through content published on the Influencer's official social media accounts, in accordance with a campaign plan agreed upon with the Agency and designed to achieve the objectives of the advertising campaign.",
    ],
    bulletsAr: [
      'يتفق الأطراف على أن يقوم المؤثر بالترويج لمنتج/خدمة الشركة المعلنة من خلال محتوى يُنشر عبر حساباته الرسمية، وذلك وفق خطة يتم الاتفاق عليها مع الوكالة، وبما يخدم أهداف الحملة الإعلانية.',
    ],
  },
  {
    titleEn: 'Article 2: Contract Duration',
    titleAr: 'ثانيًا: مدة التعاقد',
    bulletsEn: [
      'This Agreement shall commence on the date of signature and remain in effect for a period of (to be specified). It may be renewed subject to the written approval of all relevant Parties.',
    ],
    bulletsAr: [
      'تبدأ مدة التعاقد من تاريخ توقيع العقد ولمدة (يتم تحديدها)، قابلة للتجديد بموافقة الأطراف كتابة.',
    ],
  },
  {
    titleEn: 'Article 3: Scope of Work',
    titleAr: 'ثالثًا: نطاق العمل',
    introEn: 'The Influencer shall undertake the following responsibilities:',
    bulletsEn: [
      'Create and publish (ـــــ) posts, stories, videos, and/or reels on (ـــــ), with the relevant social media platforms to be specified.',
      'Comply with the content scripts, messaging, and creative concepts approved by the Agency and the Client.',
      'Refrain from promoting competing products or services during the campaign period and for a period of (ـــــ) following its completion.',
      'Provide the Agency with campaign performance analytics and statistical reports, including Reach, Engagement, and Views.',
    ],
    bulletsAr: [
      'إنشاء ونشر عدد (ـــ) من المنشورات/الـ ستوري/الفيديوهات/الريل على (ـــ) تُحدد المنصات.',
      'الالتزام بنصوص وسيناريوهات المحتوى التي تعتمدها الوكالة والشركة.',
      'عدم الترويج لأي منتجات أو خدمات منافسة خلال فترة الحملة ولمدة (ـــ) من انتهائها.',
      'تزويد الوكالة بالتقارير الإحصائية (Reach - Engagement - Views).',
    ],
  },
  {
    titleEn: 'Article 4: Financial Compensation',
    titleAr: 'رابعًا: التعويضات المالية',
    bulletsEn: [
      'The Influencer shall receive a fee of (ـــــ) Egyptian Pounds / US Dollars in consideration of the full performance of the agreed contractual obligations.',
      'A (percentage/amount) advance payment shall be made upon signing this Agreement, with the remaining (percentage/amount) payable upon delivery of all agreed content or completion of the campaign.',
      'The agreed fee shall not include additional expenses, such as travel, accommodation, or production costs, unless expressly agreed upon in advance.',
    ],
    bulletsAr: [
      'يتقاضى المؤثر أجرًا قدره (ـــ) جنيه مصري/ دولار أمريكي مقابل تنفيذ كامل مهامه.',
      'يتم دفع (نسبة/دفعة) مقدمة عند التوقيع، و(نسبة/دفعة نهائية) بعد تسليم كامل المحتوى أو انتهاء الحملة.',
      'لا يشمل هذا المبلغ أي نفقات إضافية مثل (سفر – إقامة – إنتاج) إلا إذا تم الاتفاق عليها مسبقًا.',
    ],
  },
  {
    titleEn: 'Article 5: Intellectual Property Rights',
    titleAr: 'خامسًا: حقوق الملكية الفكرية',
    bulletsEn: [
      'The Agency and the Client shall retain the right to use the content produced by the Influencer for marketing purposes and republication for a period of (ـــــ).',
      'The Influencer shall not reuse the same content to promote competing brands.',
    ],
    bulletsAr: [
      'تحتفظ الوكالة والشركة بحق استخدام المحتوى المُنتج من قبل المؤثر لأغراض التسويق وإعادة النشر لمدة (ـــ).',
      'لا يجوز للمؤثر إعادة استخدام نفس المحتوى للترويج لعلامات تجارية منافسة.',
    ],
  },
  {
    titleEn: 'Article 6: Confidentiality and Non-Disclosure',
    titleAr: 'سادسًا: السرية وعدم الإفشاء',
    bulletsEn: [
      'The Influencer shall maintain the confidentiality of all campaign-related information, including strategies, data, budgets, and product details.',
      'This confidentiality obligation shall remain in effect for a period of (ـــــ) following the termination or expiration of this Agreement.',
    ],
    bulletsAr: [
      'يلتزم المؤثر بالحفاظ على سرية المعلومات المتعلقة بالحملة، بما في ذلك الاستراتيجية، والبيانات، والميزانية، وتفاصيل المنتج.',
      'يسري هذا الالتزام لمدة (ـــ) بعد انتهاء التعاقد.',
    ],
  },
  {
    titleEn: 'Article 7: Ethics and Professional Conduct',
    titleAr: 'سابعًا: الأخلاقيات والسلوك المهني',
    bulletsEn: [
      'The Influencer shall refrain from publishing any content that violates applicable laws, promotes hate speech, or negatively affects the reputation of the Company or the Agency.',
      'In the event of a breach of this provision, the Agency shall have the right to terminate the Agreement without compensation, subject to applicable contractual and legal provisions.',
    ],
    bulletsAr: [
      'يلتزم المؤثر بعدم نشر أي محتوى ينتهك القوانين، أو يتضمن خطاب كراهية، أو يؤثر سلبًا على سمعة الشركة أو الوكالة.',
      'في حال الإخلال، يحق للوكالة إلغاء التعاقد دون تعويض.',
    ],
  },
  {
    titleEn: 'Article 8: Approvals and Amendments',
    titleAr: 'ثامنًا: الموافقات والتعديلات',
    bulletsEn: [
      'The Influencer shall not publish any campaign-related content without obtaining prior written approval from the Agency.',
      'The Agency shall have the right to request one or more amendments to the content to ensure consistency with the agreed marketing strategy and campaign objectives.',
    ],
    bulletsAr: [
      'لا يجوز للمؤثر نشر أي محتوى متعلق بالحملة قبل الحصول على موافقة كتابية من الوكالة.',
      'يحق للوكالة طلب التعديل مرة أو أكثر بما يتوافق مع التوجه التسويقي.',
    ],
  },
  {
    titleEn: 'Article 9: Contract Termination',
    titleAr: 'تاسعًا: إنهاء العقد',
    bulletsEn: [
      'Either Party shall have the right to terminate this Agreement by providing prior written notice of [ـــــ] days, subject to the settlement of all outstanding financial dues and applicable compensation.',
      'In the event of a material breach of any contractual provision, the Agreement may be terminated immediately without prior notice, subject to applicable law.',
    ],
    bulletsAr: [
      'يحق لأي طرف إنهاء التعاقد بموجب إخطار كتابي مسبق بـ [ـــ] يومًا، مع تسوية المستحقات والتعويضات.',
      'في حال الإخلال الجسيم بأحد البنود، يُفسخ العقد فورًا دون حاجة لإخطار مسبق.',
    ],
  },
  {
    titleEn: 'Article 10: Dispute Resolution and Governing Law',
    titleAr: 'عاشرًا: النزاعات والقانون الواجب التطبيق',
    bulletsEn: [
      'This Agreement shall be governed by and construed in accordance with the laws of the Arab Republic of Egypt.',
      'In the event of any dispute, the Parties shall first seek to resolve the matter amicably. If an amicable settlement cannot be reached, the dispute shall be referred to the competent court of [to be specified].',
    ],
    bulletsAr: [
      'يخضع هذا العقد لقوانين جمهورية مصر العربية.',
      'في حال النزاع، تُحل الخلافات وديًا، وإن تعذر، تُحال لمحكمة [يُحدد].',
    ],
  },
] as const;

export const signatureParties = [
  { en: 'First Party: The Advertising Agency', ar: 'الطرف الأول (الوكالة)' },
  { en: 'Second Party: The Influencer', ar: 'الطرف الثاني (المؤثر)' },
  { en: 'Third Party: The Client / Company', ar: 'الطرف الثالث (الشركة)' },
] as const;
