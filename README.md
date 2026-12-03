# HUMANITY 2046 — Le musée des réussites de l'humanité

> « Quarante années de découvertes, d'inventions et de rêves qui ont transformé l'humanité. »

Musée numérique immersif réalisé pour **La Nuit de l'Info 2026** (sujet : « créer votre musée des réussites de l'Humanité »).
Le site existant (*TIME MUSEUM*, musée 3D Three.js) est **conservé** : il devient l'**Aile immersive 3D** (`#/3d`), chargée à la demande.

## Ce que contient le musée

| | |
|---|---|
| **Porte monumentale** | intro en 11 étapes (lumières, serrures, mécanismes, verrous, ouverture, lumière dorée, particules, poussée caméra, voyage 2006 → 2046, révélation). Sons synthétisés **uniquement après le clic**, sous-titres, bouton « Passer », version courte si « réduire les animations ». |
| **41 années (2006–2046)** | chaque année a au moins une œuvre (vérifié par `npm test`) : 51 œuvres, dont 31 faits documentés (2006–2026) et 20 fictions prospectives (2027–2046), toujours signalées « FICTION PROSPECTIVE — VISION DU FUTUR 2046 ». |
| **Fiches** | 24 rubriques (contexte, origine, inventeurs, problème, fonctionnement, technologies, étapes, innovations, importance, avantages, limites, risques, impacts économique / social / environnemental, évolution, perspectives, anecdote, sources, « Ce qu'il faut retenir », « Conseil du Guide »…). |
| **Vitrines** | ouverture cinématique (faisceau, vitres qui coulissent, révélation sonore), fermeture animée, précédent / suivant (flèches du clavier). |
| **Images** | une illustration SVG originale par œuvre (`src/h46/art/motifs.tsx`), avec 4 vues : générale, détail, plan technique, évolution. |
| **Médias** | présentation animée de chaque œuvre ; liens de recherche vers des documentaires et Wikimedia Commons. **Aucun lien vidéo n'a été inventé** (voir plus bas). |
| **8 salles** | Technologie & IA · Médecine & Sciences · Environnement · Espace · Transports · Communication & Éducation · Art, Culture & Société · Inventions du futur 2046. |
| **Navigation** | Accueil, Explorer (carte interactive), Les 41 années, Les salles, Les inventions (recherche + filtres année / catégorie / période / importance / type), Chronologie, Le Guide, À propos ; menu mobile. |
| **LE GUIDE** | personnage du musée (image fournie, 7 états : accueil, parole, écoute, réflexion, explication, surprise, indication). Masquable, rappelable, déplaçable. Visite **vocale** (speechSynthesis : démarrer, pause, reprendre, arrêter, répéter, étape suivante, quitter, vitesse) ou **écrite** (questions libres). Réponses **construites localement à partir des fiches** — aucune IA externe. |
| **Espace visiteur** | quiz généré, favoris, historique, progression, livre d'or, proposition d'invention (galerie + export JSON). Données **dans ce navigateur uniquement** (localStorage), ce qui est indiqué à l'écran. |
| **Son** | moteur WebAudio : porte, serrures, verrous, vitrines, transitions, musique d'ambiance discrète ; volume général, musique, effets, coupure. |
| **Accessibilité** | clavier, focus visibles, lien d'évitement, textes alternatifs, sous-titres des sons, réduction des animations, effets légers, contraste renforcé, taille du texte. |

## Langues (43)

Détection par les **préférences de langue du navigateur** (`navigator.languages`), jamais par géolocalisation. Fenêtre de bienvenue affichée **une seule fois** ; choix des langues de Mauritanie (arabe, français, hassaniya, pulaar, wolof, soninké) quand le navigateur l'indique (`ar-MR`, `fr-MR`…). Sélecteur dans l'en-tête : recherche, noms natifs, statut, retour au français. RTL pour l'arabe, l'hébreu, le persan et l'ourdou.

Statuts **honnêtes** (`src/h46/i18n/languages.ts`) :

- **complète** : français, anglais, arabe (interface entière) ;
- **partielle** : 32 langues — cœur de l'interface (porte, bienvenue, menu, époques, Guide) ; le reste s'affiche en anglais et un bandeau le dit ;
- **en préparation** : hassaniya, pulaar, wolof, soninké, amharique, somali, haoussa, yoruba — aucune traduction n'a été inventée ; l'interface s'affiche dans la langue de repli indiquée.

Fiches des œuvres : rédigées en français et en anglais ; en arabe pour le nom, le résumé, l'essentiel et le conseil du Guide (le reste en français, signalé). Les traductions sont assistées par machine et **non certifiées**.

### Ajouter ou compléter une langue

1. Ajouter / modifier l'entrée dans `src/h46/i18n/languages.ts` (statut, repli, voix).
2. Créer `src/h46/i18n/locales/<code>.ts` (copier les clés de `fr.ts` ; les `{variables}` doivent être conservées).
3. `npm test` vérifie les clés inconnues, les variables et la cohérence des statuts.

## Contenus et fiabilité

- Œuvres : `src/h46/data/works-*.ts` (une entrée = un objet `Work`, voir `types.ts`). Sources : Wikipédia, NobelPrize.org et sites officiels.
- 2026 = actualité susceptible d'évoluer ; 2027–2046 = fiction prospective, jalons imaginés marqués « ✦ », faisabilité estimée sur 5.
- **Vidéos** : le champ `videos` est vide car aucune vidéo n'a pu être vérifiée. Pour en ajouter une, vérifier qu'elle est intégrable légalement, puis :
  `videos: [{ provider: 'youtube', id: 'XXXXXXXXXXX', title: '…', credit: 'Chaîne / organisme' }]` — elle s'affiche alors via youtube-nocookie.

## Développement

```bash
npm install
npm run dev      # serveur local
npm test         # contrôles d'intégrité des données (41 années, fiction, sources, langues)
npm run build    # vérification TypeScript + build dans dist/
```

Structure : `src/h46/` (musée : `data/`, `i18n/`, `art/`, `audio/`, `guide/`, `pages/`, `ui/`, `styles/`), `src/App.tsx` + `src/engine/` (aile 3D d'origine).

## Déploiement (Vercel)

Site statique, routage par `#/…` : aucune réécriture nécessaire. Avec l'intégration Git de Vercel, la fusion sur la branche de production déclenche le déploiement. URL canonique et images de partage : `https://nexora-2026-orpin.vercel.app/` (modifier `index.html` si le domaine change).

Aucune clé d'API n'est nécessaire. Si un jour le Guide doit utiliser une IA externe, la clé devra rester **côté serveur** (fonction Vercel + variable d'environnement), jamais dans le code du navigateur.

## Droits

L'image du Guide a été fournie par l'équipe ; vérifier les droits d'utilisation du personnage avant une diffusion publique.

---

# Aile immersive 3D (projet d'origine : TIME MUSEUM)

A real-time 3D digital museum built for the **Brandak challenge**.
Visitors walk through a classical **Museum of the Past**, open a monumental **Time Portal**, cross an interactive time stream, and arrive in a sky-high **Museum of the Future** — then can return to the past the same way.

Everything (architecture, 25 exhibits, lighting, the portal and the time tunnel) is generated live with Three.js. There is no video, no slideshow and no chatbot.

## What's inside

| | |
|---|---|
| **Museum of the Past** | 5 halls (Computing · Communication · Transport · Medicine & Science · Astronomy & Space), 15 procedurally modelled, animated exhibits, each with documented facts and linked sources |
| **Time Portal** | a bronze-and-light door built into the end of the gallery: rings charge, the leaves swing open, the camera flies through |
| **Time tunnel** | real-time shader tunnel; the year counter runs 2026 → 2060 (or back to 1440); steer with the pointer, hold / Space to accelerate |
| **Museum of the Future** | glass rotunda above a night city: AI, robotics, smart cities, mobility, biotech, clean energy, quantum computing and space — 10 imagined concepts, each with a "reality check" and a readiness score |
| **Info cards** | date, place, people, why it matters, did-you-know, sources; previous/next; drag to rotate the object |
| **Navigation** | WASD/ZQSD/arrows + drag (desktop), joystick + drag (touch), Halls menu, Collection (searchable catalogue), deep links `#/past/eniac` |
| **Languages** | Arabic (RTL), French, English — UI *and* every 3D label/plaque |
| **Sharing** | share cards (1080×1350) with a live snapshot of the exhibit, download / native share / copy link; OG preview image |
| **About** | project, mission, team, Brandak integration |

## Brandak assets

All visual assets live in [`public/brandak/`](public/brandak) and are listed in [`manifest.json`](public/brandak/manifest.json): welcome illustration, emblem/favicon, 35-icon sprite, help-screen illustrations, share-card frame and the OG image.
**To use the official Brandak pack, replace each file with the official file of the same name.** No code change is needed.
`brandak-src/og-image.html` is the source used to render `og-image.png`.

## Development

```bash
npm install
npm run dev
```

```bash
npm run build
```

The output in `dist/` is a static site (works on Vercel, Netlify, GitHub Pages…).

## Editing content

- Exhibits: `src/content/exhibitsPast.ts`, `src/content/exhibitsFuture.ts`
- Halls: `src/content/halls.ts`
- Team (About page): `src/content/team.ts`
- UI strings (EN/FR/AR): `src/i18n/strings.ts`
- 3D models: `src/engine/models/` · worlds: `src/engine/worldPast.ts`, `src/engine/worldFuture.ts`

## Performance

- The welcome screen loads first; Three.js and the engine are lazy-loaded behind it, and the future wing is built in the background before you reach the portal.
- No 3D model or texture downloads: all geometry and textures are procedural (≈ 170 KB gzipped JS for three.js + engine).
- Adaptive quality: pixel ratio drops automatically if the frame rate is low; bloom is disabled on very slow devices.
- Without WebGL, the site falls back to the full catalogue with all information cards.
