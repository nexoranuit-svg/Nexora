import { useEffect, useState } from 'react';
import { Check, Clock, Download, HardDrive, Minus, X } from 'lucide-react';
import { as } from './strings';
import { RTL, type AiLang } from './types';

type Cell = 'yes' | 'no' | 'partial' | 'queued';
type Row = { label: Record<AiLang, string>; on: Cell; off: Cell; note?: Record<AiLang, string> };
const L = (fr: string, en: string, ar: string, hsn = ar) => ({ fr, en, ar, hsn });

/* What really works in each mode (checked by the e2e test with the network cut). */
const ROWS: Row[] = [
  { label: L('Assistant : questions, explications, FAQ', 'Assistant: questions, explanations, FAQ', 'المساعد: أسئلة وشروح وأسئلة شائعة', 'المساعد: أسئلة وشروح'), on: 'yes', off: 'yes' },
  { label: L('Résumé de textes et de documents', 'Summarising texts and documents', 'تلخيص النصوص والوثائق', 'تلخيص النصوص'), on: 'yes', off: 'yes' },
  { label: L('Traduction de termes (glossaire local)', 'Term translation (local glossary)', 'ترجمة المصطلحات (معجم محلي)', 'ترجمة الكلمات (معجم محلي)'), on: 'partial', off: 'partial', note: L('Termes seulement, pas de phrases complètes', 'Terms only, not full sentences', 'مصطلحات فقط، لا جمل كاملة', 'كلمات بس') },
  { label: L('Quiz de révision', 'Revision quiz', 'اختبار المراجعة', 'اختبار المراجعة'), on: 'yes', off: 'yes' },
  { label: L('Historique des conversations (sur l’appareil)', 'Conversation history (on the device)', 'سجل المحادثات (على الجهاز)', 'سجل المحادثات (فالجهاز)'), on: 'yes', off: 'yes' },
  { label: L('Ajouter ses propres documents', 'Adding your own documents', 'إضافة وثائقك الخاصة', 'زيد وثايقك'), on: 'yes', off: 'yes' },
  { label: L('Lecture vocale des réponses', 'Reading answers aloud', 'القراءة الصوتية للإجابات', 'القراءة بالصوت'), on: 'partial', off: 'partial', note: L('Selon les voix installées sur l’appareil', 'Depends on the voices installed on the device', 'حسب الأصوات المثبتة على الجهاز', 'على حساب الأصوات فالجهاز') },
  { label: L('Musée : salles, visites, œuvres, recherche', 'Museum: rooms, tours, works, search', 'المتحف: القاعات والزيارات والأعمال والبحث', 'المتحف: القاعات والزيارات'), on: 'yes', off: 'yes' },
  { label: L('Photos du musée', 'Museum photos', 'صور المتحف', 'صور المتحف'), on: 'yes', off: 'partial', note: L('Celles déjà affichées une fois', 'Those already displayed once', 'التي عُرضت مرة واحدة على الأقل', 'اللي تشافو مرة') },
  { label: L('Proposer une idée au musée', 'Suggesting an idea to the museum', 'اقتراح فكرة على المتحف', 'اقترح فكرة'), on: 'yes', off: 'queued' },
  { label: L('Lire les idées publiées par les visiteurs', 'Reading ideas published by visitors', 'قراءة أفكار الزوار المنشورة', 'گراية أفكار الزوار'), on: 'yes', off: 'no', note: L('Demande le serveur', 'Needs the server', 'يتطلب الخادم', 'يحتاج الخادم') },
  { label: L('Modération (administration)', 'Moderation (admin)', 'الإشراف (الإدارة)', 'الإشراف'), on: 'yes', off: 'no', note: L('Demande le serveur', 'Needs the server', 'يتطلب الخادم', 'يحتاج الخادم') },
];

interface BIP extends Event { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }

function CellView({ c, lang }: { c: Cell; lang: AiLang }) {
  const map = {
    yes: { Icon: Check, cls: 'text-emerald-300', key: 'yes' as const },
    no: { Icon: X, cls: 'text-[#ff9b8f]', key: 'no' as const },
    partial: { Icon: Minus, cls: 'text-gold-300', key: 'partial' as const },
    queued: { Icon: Clock, cls: 'text-gold-300', key: 'queued' as const },
  }[c];
  return <span className={`inline-flex items-center gap-1.5 ${map.cls}`}><map.Icon aria-hidden size={16} />{as(lang, map.key)}</span>;
}

export default function Modes({ lang }: { lang: AiLang }) {
  const [bip, setBip] = useState<BIP | null>(null);
  const [persist, setPersist] = useState('');
  useEffect(() => {
    const on = (e: Event) => { e.preventDefault(); setBip(e as BIP); };
    window.addEventListener('beforeinstallprompt', on);
    return () => window.removeEventListener('beforeinstallprompt', on);
  }, []);
  async function askPersist() {
    if (!navigator.storage?.persist) { setPersist(as(lang, 'persistNA')); return; }
    const ok = await navigator.storage.persist();
    setPersist(as(lang, ok ? 'persistYes' : 'persistNo'));
  }
  return (
    <div className="grid gap-8" dir={RTL[lang] ? 'rtl' : 'ltr'}>
      <section className="glass rounded-2xl p-6" aria-labelledby="modes-t">
        <h2 id="modes-t" className="font-display text-2xl">{as(lang, 'modesTitle')}</h2>
        <p className="mt-2 max-w-3xl text-mist">{as(lang, 'modesIntro')}</p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-start text-sm">
            <caption className="sr-only">{as(lang, 'modesTitle')}</caption>
            <thead>
              <tr className="border-b border-white/15 text-xs uppercase tracking-wider text-mist">
                <th scope="col" className="py-3 pe-4 text-start font-semibold">{as(lang, 'modeFeature')}</th>
                <th scope="col" className="py-3 pe-4 text-start font-semibold">{as(lang, 'modeOn')}</th>
                <th scope="col" className="py-3 text-start font-semibold">{as(lang, 'modeOff')}</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.label.en} className="border-b border-white/5 align-top">
                  <th scope="row" className="py-3 pe-4 text-start font-medium text-ivory">
                    {r.label[lang]}{r.note && <span className="mt-0.5 block text-xs font-normal text-mist">{r.note[lang]}</span>}
                  </th>
                  <td className="py-3 pe-4"><CellView c={r.on} lang={lang} /></td>
                  <td className="py-3"><CellView c={r.off} lang={lang} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="glass rounded-2xl p-6">
          <h2 className="font-display text-xl">{as(lang, 'install')} · {as(lang, 'safariTitle')}</h2>
          <p className="mt-2 text-sm text-mist">{as(lang, 'safariText')}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {bip && (
              <button type="button" onClick={async () => { await bip.prompt(); setBip(null); }} className="flex min-h-11 items-center gap-2 rounded-full bg-gold-300 px-5 font-semibold text-night">
                <Download aria-hidden size={18} />{as(lang, 'install')}
              </button>
            )}
            <button type="button" onClick={() => void askPersist()} className="flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 font-semibold">
              <HardDrive aria-hidden size={18} />{as(lang, 'persist')}
            </button>
          </div>
          <p role="status" aria-live="polite" className="mt-3 text-sm text-gold-300">{persist}</p>
        </div>
        <div className="glass rounded-2xl p-6">
          <h2 className="font-display text-xl">{as(lang, 'privacyTitle')}</h2>
          <p className="mt-2 text-sm text-mist">{as(lang, 'privacyLine')}</p>
          <p className="mt-2 text-sm text-mist">{as(lang, 'engineNote')}</p>
        </div>
      </section>
    </div>
  );
}
