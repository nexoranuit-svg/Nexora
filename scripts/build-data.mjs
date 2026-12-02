// Transforme les JSON bruts de l'API Decathlon (data/raw/*.json) en un format
// compact et structuré (src/data/products.json).
// Ajouter un produit = déposer son JSON dans data/raw/ puis `npm run data`.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, basename } from 'node:path';

const RAW = 'data/raw';
const OUT = 'src/data/products.json';

const stripHtml = (s = '') =>
  s.replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n').replace(/<[^>]+>/g, '')
   .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\n{2,}/g, '\n').trim();

const lines = (s = '') => s.split('\n').map((l) => l.trim()).filter(Boolean);

// "XS : 154 - 165 cm" -> guide des tailles par stature
function detectSizeGuide(fns) {
  for (const f of fns) {
    const rows = lines(f.functionalityValue)
      .map((l) => l.match(/^([A-Z]{1,3}|\d{2}\/\d{2})\s*:\s*(\d{2,3})\s*-\s*(\d{2,3})\s*cm/i))
      .filter(Boolean)
      .map(([, size, min, max]) => ({ size, min: +min, max: +max }));
    if (rows.length >= 2) {
      const advice = lines(f.functionalityValue).filter((l) => !/\d+\s*-\s*\d+\s*cm/.test(l));
      return { title: f.functionalityTitle, rows, advice };
    }
  }
  return null;
}

// Lignes "- xxx" -> contenu de la boîte
function detectBoxContents(fns) {
  for (const f of fns) {
    const items = lines(f.functionalityValue).filter((l) => l.startsWith('- ')).map((l) => l.slice(2));
    if (items.length >= 3) return { title: f.functionalityTitle, items };
  }
  return null;
}

// Chaque fonctionnalité -> { intro, specs:[{k,v}], bullets }
function structureFunctionality(f) {
  const out = { title: f.functionalityTitle, intro: [], specs: [], bullets: [] };
  for (const l of lines(f.functionalityValue)) {
    const kv = l.match(/^([^:]{1,40}?)\s*:\s*(.+)$/);
    if (l.startsWith('- ')) out.bullets.push(l.slice(2));
    else if (kv) out.specs.push({ k: kv[1], v: kv[2] });
    else if (l.length < 70 && !/[.!?]$/.test(l)) out.bullets.push(l);
    else out.intro.push(l);
  }
  return out;
}

// "2\nGarantie à vie pour le cadre, 5 ans pour ..." -> liste
function parseWarranty(g = '') {
  const [years, ...rest] = lines(g);
  const parts = rest.join(' ').replace(/\.$/, '').split(/,\s*/).filter(Boolean)
    .map((p) => {
      const m = p.match(/(?:Garantie\s+)?(à vie|\d+\s*ans?)\s+pour\s+(?:le |la |les )?(.+)/i);
      return m ? { duration: m[1], part: m[2] } : { duration: '', part: p };
    });
  return { years: Number(years) || null, lifetime: /à vie/i.test(g), parts };
}

function normalize(raw, id) {
  // Variante mise en avant : la première qui a du stock
  const model = raw.models.find((m) => m.skus.some((s) => s.availability)) || raw.models[0];
  const skus = model.skus;
  const sku = skus.find((s) => s.availability) || skus[0];
  const fns = raw.functionalities || [];
  return {
    id,
    name: raw.webLabel,
    brand: raw.brandLabel,
    nature: raw.commercialProductNature?.label,
    catchline: raw.catchline,
    designedFor: raw.designedFor,
    description: stripHtml(raw.description),
    url: `https://www.decathlon.fr/${model.url}`,
    color: { label: model.colors[0]?.colorLabel, hex: model.colors[0]?.colorHexa },
    variants: raw.models.map((m) => ({
      label: m.colors[0]?.colorLabel, hex: m.colors[0]?.colorHexa,
      image: m.medias?.images?.product?.[0]?.url,
    })),
    images: (model.medias?.images?.product || []).map((i) => i.url).slice(0, 8),
    price: sku.price,
    previousPrice: sku.previousPrice ?? null,
    discountRate: sku.discountRate ?? null,
    discountEnd: sku.discountEndDate ?? null,
    currency: sku.currency,
    quantity: sku.itemQuantity ?? 1,
    sizes: skus.map((s) => ({ label: s.size, available: !!s.availability })),
    inStock: skus.some((s) => s.availability),
    stores: (sku.availableInStores || []).length,
    weight: raw.communicationWeight,
    composition: model.composition,
    reviews: raw.reviews || { notation: null, count: 0 },
    sports: (raw.sports || []).map((s) => s.sportLabel),
    benefits: (raw.productBenefits || []).map((b) => ({ label: b.productBenefitLabel, value: b.productBenefitValue })),
    functionalities: fns.map(structureFunctionality),
    sizeGuide: detectSizeGuide(fns),
    boxContents: detectBoxContents(fns),
    warranty: parseWarranty(raw.guarantee),
    labTests: lines(raw.labTests),
    care: lines(raw.maintenanceAdv),
    storage: raw.storageAdv ? lines(raw.storageAdv) : [],
    usageRestriction: raw.usageRestriction || null,
    manualUrl: raw.notice || null,
    climate: raw.climateImpactKgCO2e
      ? Object.fromEntries(Object.entries(raw.climateImpactKgCO2e).map(([k, v]) => [k, Math.round(+v * 100) / 100]))
      : null,
  };
}

const files = readdirSync(RAW).filter((f) => f.endsWith('.json')).sort();
const products = files.map((f) => normalize(JSON.parse(readFileSync(join(RAW, f), 'utf8')), basename(f, '.json')));
writeFileSync(OUT, JSON.stringify(products, null, 2));
console.log(`✔ ${products.length} produits -> ${OUT}`);
