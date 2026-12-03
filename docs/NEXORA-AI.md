# NEXORA AI — Intelligence for Everyone

> « L’intelligence artificielle accessible à tous, partout, même sans Internet. »

NEXORA AI est l’assistant du musée HUMANITY 2046, réalisé pour le défi **Frugal AI Challenge 2026** (Nuit de l’Info, FST – Université de Nouakchott).
Il répond à partir d’une base documentaire **enregistrée sur l’appareil**, avec un moteur **local** (règles + recherche BM25), et fonctionne **en mode avion** après la première visite.

- Pages : `#/ai` (assistant), `#/ai/library` (documents), `#/ai/modes` (en ligne / hors ligne), `#/ai/demo` (mesures et démonstration).
- Langues : français, anglais, arabe (RTL), hassaniya (signalée comme approximative).
- Aucun modèle distant, aucune clé d’API, aucune donnée de conversation envoyée.

## 1. Cohérence avec le sujet national (vérifiée)

Le sujet national 2026 a été vérifié le 3 décembre 2026 sur la page officielle
[Défi de la Nuit 2026](https://nuitdelinfo.com/defis/01a23cfd-1416-712c-9e3a-658213c312ef) :
NEXORA suit le sujet 1, **« le musée des réussites de l’Humanité (2006–2046) »**
([PDF du sujet](https://www.nuitdelinfo.com/materiel_communication/2026/sujets/LaNuitDeLInfo2026-Sujet-1-Musee-2026.pdf)).
NEXORA AI est le **guide accessible hors ligne** de ce musée : il explique les 29 œuvres, oriente dans les salles et les visites guidées,
fait réviser par quiz, et rend le musée « ouvert à toutes et tous », y compris en arabe et sans réseau.

Pour changer de sujet : modifier seulement `src/app/ai/kb/national.ts` (`TOPIC`, `NATIONAL_DOCS`, `includeMuseum`).

## 2. Architecture

```
src/app/ai/
  text.ts        normalisation FR/EN/AR, tokens, mots vides, racinisation légère, détection de langue
  search.ts      index BM25 en mémoire (+ correspondance par préfixe), score de couverture
  summarize.ts   résumé extractif (phrases du texte, jamais réécrites) + mots-clés
  glossary.ts    glossaire FR/EN/AR/HSN (~130 termes) pour la traduction de termes
  engine.ts      moteur : intentions (salutation, aide, expliquer, résumer, traduire, quiz, orienter) → réponse structurée
  kb/            base documentaire : musée (29 œuvres FR/EN + AR), salles, collections, visites, guide, sujet national
  store.ts       IndexedDB sans bibliothèque (conversations, documents, file d’envoi, réglages) ; repli mémoire
  runtime.ts     instance unique : index, mesures réelles (temps de réponse), scénario A–D
  AiApp/Chat/Library/Modes/Demo.tsx   interface
src/app/lib/net.ts     état réseau réel + simulation in-app (toutes les requêtes fetch échouent)
src/app/lib/outbox.ts  file d’envoi hors ligne (idées du musée), envoi automatique au retour du réseau
src/sw/sw.js           Service Worker écrit à la main ; liste de précache injectée par vite.config.ts
```

### Le moteur « intelligent » (et ses limites, dites clairement)

1. **Intention** : règles multilingues sur le texte normalisé (ex. `résume|summarize|لخص`, `traduis|translate|ترجم`, `quiz|اختبرني`).
2. **Recherche** : BM25 sur ~155 documents (titre ×3, mots-clés ×2), préférence pour la langue de l’utilisateur.
3. **Composition** : titre du document, 2–4 phrases extraites, liens vers le musée, **sources réelles du document**, note « scénario » si besoin.
4. **Fiabilité** : couverture de la question × score BM25, affichée en %. Sous le seuil, la réponse est « je ne sais pas » + documents proches.
5. **Ce qu’il ne fait pas** : pas de génération libre, pas de traduction de phrases complètes (termes seulement), pas de connaissances hors de la base.

L’interface `Engine` (`engine.ts`) permet d’ajouter plus tard un petit modèle local (WebLLM ou ONNX Runtime Web, modèle quantifié < 500 Mo)
**en option, téléchargé seulement à la demande** ; il n’est pas inclus aujourd’hui, car le moteur actuel répond en quelques millisecondes et pèse ~42 Ko compressé.
Un Web Worker n’est pas utilisé : l’index se construit en ~10–20 ms, mesuré sur la page de démonstration.

### Base documentaire

| Type | Contenu | Sources |
|---|---|---|
| `museum` | 29 œuvres (FR, EN, résumé AR), 5 salles, 6 collections, 4 visites | sources vérifiées du musée (DOI, institutions) |
| `guide` | NEXORA AI, hors ligne, données, IA frugale, visiter, vérifier une source, IA, étudier, sécurité, PWA | texte de l’équipe, signalé comme tel |
| `national` | sujet national 2026 (FR, EN, AR) | page officielle + PDF |
| `user` | textes ajoutés par l’utilisateur (.txt, .md ou collés) | « votre document », reste sur l’appareil |

## 3. Hors ligne (Offline-First)

| Couche | Rôle |
|---|---|
| Service Worker | précache au premier chargement : HTML, tous les JS/CSS, polices latines, manifeste, icônes (~38 fichiers, ~0,9 Mo). Navigation : réseau d’abord (3 s), sinon cache. `/assets` : cache d’abord. Photos : mises en cache à l’affichage. Supabase : jamais intercepté. |
| IndexedDB | conversations, documents de l’utilisateur, file d’envoi, mesures. Repli en mémoire si indisponible (message affiché). |
| File d’envoi | une idée proposée sans réseau est gardée et envoyée automatiquement au retour de la connexion (événement `online`, ouverture de l’app ou bouton « Synchroniser »). |
| Safari / iOS | ajout à l’écran d’accueil recommandé (Safari peut effacer les données d’un site non installé après 7 jours) ; bouton `navigator.storage.persist()`. Pas de Background Sync sur Safari : l’envoi se fait à la réouverture. |

Ce qui **ne** marche **pas** hors ligne (écrit dans `#/ai/modes`) : lire les idées publiées, la modération, les photos jamais affichées.

## 4. Données personnelles

Pas de compte, pas de traceur, pas de requête vers un service tiers (polices auto-hébergées). Conversations et documents : IndexedDB, sur l’appareil uniquement.
Bouton « Effacer toutes les conversations ». Seul envoi : une idée proposée volontairement au musée (prénom facultatif).
Les réponses affichent leur fiabilité ; aucune source n’est inventée (les sources viennent des documents, vérifiées par `npm test` : https obligatoire).

## 5. Installation, lancement, tests

```bash
npm ci
npm run dev        # développement (pas de Service Worker en dev)
npm run build      # tsc + vite build + dist/sw.js (liste de précache)
npm run preview    # servir dist/ : le mode hors ligne fonctionne ici
npm test           # données, traductions 4 langues, moteur (CRISPR, question inconnue, traduction), sources https
npm run e2e        # contrôles du musée (Playwright + Chromium installés sur la machine)
npm run e2e:ai     # NEXORA AI avec coupure réseau réelle (context.setOffline) : 61 contrôles
```

## 6. Déploiement Vercel

Le projet est une application Vite statique : Vercel la détecte seule (build `npm run build`, sortie `dist`).
`vercel.json` sert `sw.js` et le manifeste sans cache (`no-cache`) pour que les mises à jour arrivent, et `/assets` en cache immuable.
Après fusion de la branche dans `main`, le déploiement de production se fait par le flux habituel du projet (aucun déploiement n’a été fait par cette PR).

## 7. Scénario de démonstration devant le jury (5 minutes)

Préparation : ouvrir le site une fois en ligne sur le téléphone, l’ajouter à l’écran d’accueil, ouvrir `#/ai/demo` (« Service Worker : actif »).

- **A · En ligne** : `#/ai` → « Explique-moi CRISPR simplement ». Montrer la source (DOI), la fiabilité et le temps (quelques ms).
- **B · Mode avion** : activer le mode avion. La puce passe à « Hors ligne », le bandeau apparaît dans l’en-tête.
- **C · Hors ligne** : recharger la page (elle s’ouvre) ; « Quelle visite guidée dure 5 minutes ? » ; coller un texte après « Résume : » ;
  « Traduis vaccin en arabe » ; « Fais-moi un quiz sur l’ARN messager » ; passer en arabe (ع) et demander « ما هو الثقب الأسود؟ » ;
  poser une question hors sujet → « Je préfère ne pas inventer ». Proposer une idée dans `#/build` → « Enregistrée hors ligne ».
- **D · Retour du réseau** : couper le mode avion → l’idée part seule ; `#/ai/demo` montre « 0 envoi en attente » et les 4 scénarios « observé ».
- Fin : bouton « Tester le fonctionnement hors ligne » (5/5) et mesures réelles (cache, stockage, mémoire si Chrome, temps de réponse).
