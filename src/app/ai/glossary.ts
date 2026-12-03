/*
 * Offline glossary FR / EN / AR (+ Hassaniya when the team knows a common form).
 * Translation in NEXORA AI is term-by-term from this glossary: it never pretends to translate full sentences.
 * Unknown words are shown between brackets and the coverage is displayed.
 */
import { normalize } from './text';

export interface Term { fr: string; en: string; ar: string; hsn?: string }

const T = (fr: string, en: string, ar: string, hsn?: string): Term => ({ fr, en, ar, hsn });

export const GLOSSARY: Term[] = [
  // science & health
  T('vaccin', 'vaccine', 'لقاح'), T('maladie', 'disease', 'مرض', 'مرض'), T('médecin', 'doctor', 'طبيب', 'طبيب'), T('santé', 'health', 'صحة', 'صحة'),
  T('hôpital', 'hospital', 'مستشفى', 'سبيطار'), T('médicament', 'medicine', 'دواء', 'دوا'), T('cellule', 'cell', 'خلية'), T('gène', 'gene', 'جين'),
  T('ADN', 'DNA', 'الحمض النووي'), T('ARN messager', 'messenger RNA', 'الحمض النووي الريبي المرسال'), T('protéine', 'protein', 'بروتين'), T('cancer', 'cancer', 'سرطان'),
  T('paludisme', 'malaria', 'ملاريا'), T('sang', 'blood', 'دم', 'دم'), T('cerveau', 'brain', 'دماغ'), T('virus', 'virus', 'فيروس'),
  T('traitement', 'treatment', 'علاج', 'دوا'), T('découverte', 'discovery', 'اكتشاف'), T('invention', 'invention', 'اختراع'), T('innovation', 'innovation', 'ابتكار'),
  T('science', 'science', 'علم', 'علم'), T('scientifique', 'scientist', 'عالِم'), T('chercheur', 'researcher', 'باحث'), T('expérience', 'experiment', 'تجربة'),
  T('énergie', 'energy', 'طاقة'), T('électricité', 'electricity', 'كهرباء', 'كهرباء'), T('soleil', 'sun', 'شمس', 'شمس'), T('solaire', 'solar', 'شمسي'),
  T('eau', 'water', 'ماء', 'الما'), T('air', 'air', 'هواء', 'هوا'), T('climat', 'climate', 'مناخ'), T('planète', 'planet', 'كوكب'),
  T('environnement', 'environment', 'بيئة'), T('plastique', 'plastic', 'بلاستيك'), T('recyclage', 'recycling', 'إعادة التدوير'), T('pollution', 'pollution', 'تلوث'),
  T('fusion nucléaire', 'nuclear fusion', 'الاندماج النووي'), T('particule', 'particle', 'جسيم'), T('physique', 'physics', 'فيزياء'), T('chimie', 'chemistry', 'كيمياء'),
  // space
  T('espace', 'space', 'فضاء'), T('lune', 'moon', 'القمر', 'الگمرة'), T('terre', 'earth', 'الأرض', 'الأرض'), T('étoile', 'star', 'نجم', 'نجمة'),
  T('télescope', 'telescope', 'تلسكوب'), T('astronaute', 'astronaut', 'رائد فضاء'), T('fusée', 'rocket', 'صاروخ'), T('trou noir', 'black hole', 'ثقب أسود'),
  T('galaxie', 'galaxy', 'مجرة'), T('astéroïde', 'asteroid', 'كويكب'), T('Mars', 'Mars', 'المريخ'), T('satellite', 'satellite', 'قمر صناعي'),
  // digital
  T('ordinateur', 'computer', 'حاسوب', 'لورديناتير'), T('téléphone', 'phone', 'هاتف', 'تلفون'), T('internet', 'internet', 'الإنترنت', 'الإنترنت'),
  T('réseau', 'network', 'شبكة', 'رزو'), T('connexion', 'connection', 'اتصال'), T('hors ligne', 'offline', 'دون اتصال', 'بلا إنترنت'), T('en ligne', 'online', 'متصل'),
  T('application', 'application', 'تطبيق'), T('site web', 'website', 'موقع إلكتروني'), T('données', 'data', 'بيانات'), T('mot de passe', 'password', 'كلمة المرور'),
  T('intelligence artificielle', 'artificial intelligence', 'الذكاء الاصطناعي', 'الذكاء الاصطناعي'), T('algorithme', 'algorithm', 'خوارزمية'), T('logiciel', 'software', 'برمجية'),
  T('modèle', 'model', 'نموذج'), T('recherche', 'search', 'بحث', 'تفتيش'), T('document', 'document', 'وثيقة', 'وثيقة'), T('fichier', 'file', 'ملف'),
  T('écran', 'screen', 'شاشة'), T('batterie', 'battery', 'بطارية'), T('mémoire', 'memory', 'ذاكرة'), T('stockage', 'storage', 'تخزين'),
  T('sécurité', 'security', 'أمان'), T('vie privée', 'privacy', 'الخصوصية'), T('traduction', 'translation', 'ترجمة'), T('langue', 'language', 'لغة', 'لغة'),
  T('argent', 'money', 'مال', 'فلوس'), T('banque', 'bank', 'بنك', 'بنك'),
  // museum & learning
  T('musée', 'museum', 'متحف'), T('salle', 'room', 'قاعة'), T('collection', 'collection', 'مجموعة'), T('visite guidée', 'guided tour', 'زيارة موجهة'),
  T('exposition', 'exhibition', 'معرض'), T('œuvre', 'work', 'عمل'), T('source', 'source', 'مصدر'), T('avenir', 'future', 'المستقبل', 'المستقبل'),
  T('passé', 'past', 'الماضي'), T('histoire', 'history', 'تاريخ'), T('humanité', 'humanity', 'البشرية'), T('réussite', 'achievement', 'إنجاز'),
  T('scénario', 'scenario', 'سيناريو'), T('fait', 'fact', 'حقيقة'), T('hypothèse', 'hypothesis', 'فرضية'), T('étudiant', 'student', 'طالب', 'طالب'),
  T('école', 'school', 'مدرسة', 'لكول'), T('université', 'university', 'جامعة'), T('professeur', 'teacher', 'أستاذ', 'استاذ'), T('cours', 'lesson', 'درس', 'درس'),
  T('examen', 'exam', 'امتحان', 'امتحان'), T('question', 'question', 'سؤال', 'سؤال'), T('réponse', 'answer', 'جواب', 'جواب'), T('résumé', 'summary', 'ملخص'),
  T('livre', 'book', 'كتاب', 'كتاب'), T('apprendre', 'to learn', 'يتعلم', 'يگرا'), T('comprendre', 'to understand', 'يفهم', 'يفهم'),
  // everyday
  T('bonjour', 'hello', 'مرحبا', 'السلام عليكم'), T('merci', 'thank you', 'شكرا', 'شكرا'), T('oui', 'yes', 'نعم', 'آه'), T('non', 'no', 'لا', 'لا'),
  T('aide', 'help', 'مساعدة', 'عاون'), T('famille', 'family', 'عائلة', 'أهل'), T('enfant', 'child', 'طفل', 'ذري'), T('femme', 'woman', 'امرأة', 'مرة'),
  T('homme', 'man', 'رجل', 'راجل'), T('ville', 'city', 'مدينة', 'مدينة'), T('pays', 'country', 'بلد', 'بلاد'), T('travail', 'work', 'عمل', 'خدمة'),
  T('aujourd’hui', 'today', 'اليوم', 'اليوم'), T('demain', 'tomorrow', 'غدا', 'غدوة'), T('jour', 'day', 'يوم', 'نهار'), T('année', 'year', 'سنة', 'عام'),
  T('grand', 'big', 'كبير', 'كبير'), T('petit', 'small', 'صغير', 'صغير'), T('nouveau', 'new', 'جديد', 'جديد'), T('important', 'important', 'مهم', 'مهم'),
  T('accessible', 'accessible', 'في المتناول'), T('gratuit', 'free', 'مجاني', 'بلاش'), T('rapide', 'fast', 'سريع', 'خفيف'), T('lent', 'slow', 'بطيء', 'ثگيل'),
];

export type GLang = 'fr' | 'en' | 'ar' | 'hsn';

const keyOf = (s: string) => normalize(s).replace(/^(le|la|les|l|un|une|the|a|an|to|ال)\s+/, '').replace(/^ال/, '').trim();

const MAP = new Map<string, Term>();
for (const t of GLOSSARY) for (const l of ['fr', 'en', 'ar', 'hsn'] as const) { const v = t[l]; if (v) MAP.set(keyOf(v), t); }

export interface Translation { text: string; found: number; total: number; unknown: string[]; target: GLang; approx: boolean }

/** Term-by-term translation through the glossary; the longest known expression wins (up to 3 words). */
export function translate(input: string, target: GLang): Translation {
  const words = input.replace(/[«»"“”.,;:!?؟]/g, ' ').split(/\s+/).filter(Boolean);
  const out: string[] = [];
  const unknown: string[] = [];
  let found = 0;
  let total = 0;
  for (let i = 0; i < words.length;) {
    let hit: Term | undefined;
    let span = 0;
    for (let n = Math.min(3, words.length - i); n >= 1 && !hit; n--) {
      const k = keyOf(words.slice(i, i + n).join(' '));
      const t = MAP.get(k) ?? (k.endsWith('s') ? MAP.get(k.slice(0, -1)) : undefined);
      if (t) { hit = t; span = n; }
    }
    total++;
    if (hit) {
      found++;
      out.push((target === 'hsn' ? hit.hsn ?? hit.ar : hit[target]) as string);
      i += span;
    } else {
      const w = words[i];
      if (/^(le|la|les|l|un|une|des|de|du|the|a|an|of|و)$/i.test(w)) { total--; i++; continue; }
      unknown.push(w);
      out.push(`[${w}]`);
      i++;
    }
  }
  return { text: out.join(' '), found, total, unknown, target, approx: target === 'hsn' || words.length > 1 };
}
