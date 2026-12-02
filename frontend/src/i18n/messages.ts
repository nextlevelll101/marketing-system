/**
 * Every user-facing string, in Arabic and English. Terms follow GLOSSARY.md.
 * The type makes a missing language a compile error; messages.test.ts checks
 * that neither is empty and that each is in the right script.
 */
export type Message = { ar: string; en: string }

export const messages = {
  'nav.label': { ar: 'التنقل', en: 'Navigation' },
  'nav.home': { ar: 'الرئيسية', en: 'Home' },
  'nav.clients': { ar: 'العملاء', en: 'Clients' },
  'nav.plan': { ar: 'خطة الشهر', en: 'Month plan' },
  'nav.studio': { ar: 'الاستوديو', en: 'Studio' },
  'nav.reviews': { ar: 'المراجعات', en: 'Reviews' },
  'lang.label': { ar: 'لغة الواجهة', en: 'Interface language' },
  'skip.main': { ar: 'روح للمحتوى', en: 'Skip to content' },
  'home.title': { ar: 'أهلًا بيك في ContentOS', en: 'Welcome to ContentOS' },
  'home.sub': {
    ar: 'هنا هتكتب سكريبتات عملائك وتخطط شهرهم، وبعدين تصدّرها للأداة اللي شغال عليها.',
    en: "Write your clients' scripts and plan their month here, then export them to the tool you already use.",
  },
  'health.checking': { ar: 'بنتأكد من السيرفر…', en: 'Checking the server…' },
  'health.ok': { ar: 'السيرفر شغال', en: 'Server is running' },
  'health.down': { ar: 'السيرفر مش بيرد', en: 'Server is not responding' },
  'health.downHelp': {
    ar: 'شغّل الباك إند وجرب تاني. الأوامر في ملف README.',
    en: 'Start the backend and try again. The commands are in the README.',
  },
  'soon.title': { ar: 'الصفحة دي لسه بتتبني', en: 'This page is still being built' },
  'soon.body': {
    ar: 'هتشتغل في جزء جاي من البناء.',
    en: 'It will work in a later part of the build.',
  },
  'notFound.title': { ar: 'الصفحة دي مش موجودة', en: 'This page does not exist' },
  'notFound.back': { ar: 'ارجع للرئيسية', en: 'Back to home' },
} as const satisfies Record<string, Message>

export type MessageKey = keyof typeof messages
