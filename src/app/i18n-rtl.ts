/*
 * Arabic (ar) and Hassaniya (hsn) for the site's shell: header, menus, footer, common messages.
 * The museum's long texts (29 works, rooms, tours) exist in French and English; in Arabic or Hassaniya
 * they are shown in French with a visible notice, and NEXORA AI answers in Arabic / Hassaniya.
 * Hassaniya is an approximation by the team, marked as such in the interface.
 */
import type { UIKey } from './i18n';

export type UiLang = 'fr' | 'en' | 'ar' | 'hsn';

export const UI_LANGS: { id: UiLang; label: string; name: string }[] = [
  { id: 'fr', label: 'FR', name: 'Français' },
  { id: 'en', label: 'EN', name: 'English' },
  { id: 'ar', label: 'ع', name: 'العربية' },
  { id: 'hsn', label: 'حس', name: 'الحسانية (تقريبية)' },
];

type Pair = { ar: string; hsn?: string };
export const UI_RTL: Partial<Record<UIKey, Pair>> = {
  skip: { ar: 'انتقل إلى المحتوى', hsn: 'امش للمحتوى' },
  brandSub: { ar: 'متحف إنجازات البشرية', hsn: 'متحف إنجازات البشرية' },
  navHome: { ar: 'الرئيسية', hsn: 'الرئيسية' },
  navExplore: { ar: 'استكشاف', hsn: 'استكشف' },
  navMethod: { ar: 'المنهج والمصادر', hsn: 'المنهج والمصادر' },
  navMethodShort: { ar: 'المنهج', hsn: 'المنهج' },
  langLabel: { ar: 'اللغة', hsn: 'اللغة' },
  loading: { ar: 'جارٍ التحميل…', hsn: 'يتحمل…' },
  notFound: { ar: 'هذه الصفحة غير موجودة.', hsn: 'ذي الصفحة ماهي موجودة.' },
  navRooms: { ar: 'القاعات', hsn: 'القاعات' },
  navCollections: { ar: 'المجموعات', hsn: 'المجموعات' },
  navTours: { ar: 'الزيارات', hsn: 'الزيارات' },
  navFuture: { ar: 'رواق المستقبل', hsn: 'رواق المستقبل' },
  navBuild: { ar: 'ساهم', hsn: 'ساهم' },
  bfTitle: { ar: 'ابنِ المستقبل', hsn: 'ابن المستقبل' },
  sgTitle: { ar: 'اقترح إنجازًا', hsn: 'اقترح إنجاز' },
  menuOpen: { ar: 'فتح القائمة', hsn: 'افتح القائمة' },
  menuClose: { ar: 'إغلاق القائمة', hsn: 'سكّر القائمة' },
  footer: {
    ar: 'نصوص أصلية. صور وثائقية بتراخيص حرة منسوبة إلى أصحابها (ويكيميديا كومنز)؛ رسوم أصلية للسيناريوهات؛ أيقونات Lucide (رخصة ISC).',
    hsn: 'نصوص أصلية. صور بتراخيص حرة منسوبة لأصحابها (ويكيميديا كومنز)؛ رسوم أصلية؛ أيقونات Lucide (رخصة ISC).',
  },
  sgQueuedTitle: { ar: 'حُفظ دون اتصال', hsn: 'تحفظ بلا إنترنت' },
  sgQueued: { ar: 'لا يوجد اتصال: اقتراحك محفوظ على هذا الجهاز وسيُرسل تلقائيًا عند عودة الشبكة.', hsn: 'ما كاين إنترنت: اقتراحك محفوظ فذا الجهاز ويتصيفط وحدو إلين يرجع.' },
};

/** The few NEXORA AI words the shell needs (kept here so the main bundle does not load the assistant's texts). */
export const SHELL: Record<'offline' | 'museumFallback' | 'askAi' | 'demo', Record<UiLang, string>> = {
  offline: { fr: 'Hors ligne', en: 'Offline', ar: 'غير متصل', hsn: 'ماهو متصل' },
  museumFallback: {
    fr: '', en: '',
    ar: 'محتوى المتحف متوفر حاليًا بالفرنسية والإنجليزية. يمكنك طرح أسئلتك بالعربية على NEXORA AI.',
    hsn: 'محتوى المتحف ذرك بالفرنسية والإنجليزية. اسأل NEXORA AI بالحسانية ولا بالعربية.',
  },
  askAi: { fr: 'Demander à NEXORA AI', en: 'Ask NEXORA AI', ar: 'اسأل NEXORA AI', hsn: 'اسأل NEXORA AI' },
  demo: { fr: 'NEXORA AI · démo hors ligne', en: 'NEXORA AI · offline demo', ar: 'NEXORA AI · عرض دون اتصال', hsn: 'NEXORA AI · عرض بلا إنترنت' },
};
