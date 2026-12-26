/**
 * Facts about how applications are handled. The consent box, the Privacy Policy,
 * the membership steps and the FAQs all read from here, so a change to a
 * retention period or an access rule is made once.
 */
type Text = { en: string; ar: string };

/** Months an unsuccessful application is kept after the decision. */
const REJECTED_MONTHS = { en: '6 months', ar: '٦ أشهر' };
/** Months member records are kept after the membership ends. */
const FORMER_MEMBER_MONTHS = { en: '12 months', ar: '١٢ شهراً' };

export const PRIVACY_UPDATED = '2026-12-26';

export const applicationPrivacy = {
  access: {
    en: 'Only authorized Influencer Planet staff who review memberships can open your application and any introduction video you send. They are not shown publicly or passed to brands without your permission.',
    ar: 'لا يطّلع على طلبك أو على أي فيديو تعريفي ترسله سوى فريق كوكب المؤثرين المخوّل بمراجعة العضويات، ولا يُعرضان للجمهور أو يُشاركان مع العلامات التجارية دون إذنك.',
  },
  video: {
    en: 'The online forms do not ask for a video. If the team requests a 60–90 second introduction video during the review, it is used only to assess your application. We never use it in promotion unless you give separate written consent, and you can withdraw that consent at any time. Refusing does not affect your application.',
    ar: 'لا تطلب النماذج الإلكترونية إرفاق فيديو. وإذا طلب الفريق فيديو تعريفياً مدته من ٦٠ إلى ٩٠ ثانية أثناء المراجعة، فإنه يُستخدم لتقييم طلبك فقط. ولا نستخدمه في أي مواد ترويجية إلا بموافقة كتابية منفصلة منك يمكنك سحبها في أي وقت، ولا يؤثر رفضك على طلبك.',
  },
  rejected: {
    en: `Unsuccessful applications, including any video, are deleted ${REJECTED_MONTHS.en} after the decision.`,
    ar: `تُحذف الطلبات غير المقبولة، بما فيها أي فيديو، بعد ${REJECTED_MONTHS.ar} من تاريخ القرار.`,
  },
  members: {
    en: `Member data is kept while the membership is active and for ${FORMER_MEMBER_MONTHS.en} after it ends, then deleted unless the law requires us to keep it longer.`,
    ar: `تُحفظ بيانات الأعضاء طوال مدة العضوية ولمدة ${FORMER_MEMBER_MONTHS.ar} بعد انتهائها، ثم تُحذف ما لم يُلزمنا القانون بالاحتفاظ بها مدة أطول.`,
  },
  rights: {
    en: 'You can ask to see, correct or delete your data, or withdraw your consent, at any time by emailing info@influencer-planet.com.',
    ar: 'يمكنك في أي وقت طلب الاطلاع على بياناتك أو تصحيحها أو حذفها، أو سحب موافقتك، عبر مراسلتنا على info@influencer-planet.com.',
  },
} as const satisfies Record<string, Text>;
