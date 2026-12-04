# HUMANITY 2046 — Musée des réussites humaines (2006–2046)

Un musée numérique simple : on comprend l'idée en quelques secondes, chaque information a une source,
et les scénarios d'avenir ne sont jamais présentés comme des faits.

## Le musée

| Espace | Contenu |
|---|---|
| **Accueil** `#/` | un parcours en 6 étapes (barre de progression collante) : **1 le récit** (clé des trois époques, portail du temps et voyage de 60 s), **2 The Lost Archive** (fiction signalée : 29 fragments à sauver ; barres séparées faits / scénarios, récompense quand une salle est complète, « passer le récit », raccourci seulement après 5 fragments, écran final qui résume ce que l'on a découvert ; `sessionStorage`), **3 les salles**, **4 les réussites** (sélection + carte), **5 le futur** (deux futurs), **6 construire l'avenir**. Le fil de l'humanité est dans Explorer (vue Fil) et la carte des souvenirs. |
| **Carte des souvenirs** `#/map`, `#/map/<id>` | une entrée au centre, ses voisines avant / après ; trait plein ambré = lien cité (avec la phrase citée), pointillés = même fil d'impact (éditorial, aucune causalité) ; sources de la fiche ; vue Liste équivalente (mobile, lecteurs d'écran). SVG maison, aucune bibliothèque de graphes. |
| **Salles** `#/rooms`, `#/rooms/<id>` | 5 salles (sciences, santé, espace, technologies, environnement) construites à partir des fils d'impact ; une entrée peut être dans deux salles. Chaque salle : photo d'ouverture créditée, couleur propre, pièce maîtresse, liens cités internes, toutes les pièces, salle précédente / suivante. |
| **Collections insolites** `#/collections`, `#/collections/<id>` | 6 angles (voir l'invisible, minuscules et décisifs, machines très loin de nous, apprendre du Soleil, dans la poche, une idée deux époques) ; chaque angle reprend le texte des fiches ; visionneuse pièce par pièce (flèches, clavier, vignettes), fils partagés. |
| **Visites guidées** `#/tours`, `#/tours/1|3|5|7` | 1 min (3 étapes × 20 s), 3 min (6 × 30 s), 5 min (10 × 30 s), 7 min (14 × 30 s) ; pause, clavier, quitter à tout moment, jamais d'avance automatique avec `prefers-reduced-motion` ; visite d'1 min recommandée aux nouveaux visiteurs, étape et temps restant, sources de chaque étape, récapitulatif final. |
| **Galerie du futur** `#/future`, `#/future/<id>` | les 8 scénarios, tri par année ou maturité (estimation éditoriale), « ce qui existe aujourd'hui » à côté de « ce que nous imaginons », sources de la science actuelle, limites, deux futurs, scénario précédent / suivant ; bandeau « hypothèses ». |
| **Explorer** `#/explore` | vue **Index** (recherche sans accents, filtres époque / fil d'impact) et vue **Fil** (`?view=thread`) ; fiche `#/exhibit/<id>`. |
| **Contribuer** `#/build` et `#/suggest` | *Construire l'avenir* : une idée pour 2027–2046 (source facultative, toujours publiée comme hypothèse de visiteur) ; *Une réussite qui manque* : 2006–2026 avec source obligatoire. Les deux passent par la relecture. |
| **Méthode & sources** `#/method` | choix des œuvres, faits vs scénarios, récit et salles, maturité, sources, droits, vie privée. |

Données des salles, collections, visites et du récit : `src/app/data/museum.ts` (vérifiées par `npm test`).

### Identité visuelle

React + **Tailwind CSS v4** (`@tailwindcss/vite`, jetons dans `src/app/styles.css` → `@theme`), animations **Motion** (`motion/react`, via `LazyMotion` : les fonctions d'animation sont chargées à part, `src/app/lib/motion-features.ts`), icônes **Lucide** (`lucide-react`).
Palette : Midnight Navy `#0B1726`, Museum Ivory `#F5F0E7`, Emerald `#138477` (documenté), Amber `#D77A36` (2026), Future Blue `#4C55D9` (scénario, pointillés).
Pour le petit texte, des teintes plus foncées (`emerald-700`, `amber-700`) gardent un contraste AA.
Animations : apparition au défilement, transitions de page, indicateur de navigation animé, parallaxe légère, zoom des images au survol ;
toutes suivent `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`), et rien n'exige le survol sur mobile.

### Le fil de l'humanité, les liens, les deux futurs (`src/app/data/thread.ts`)

- Chaque entrée est placée sur 1 ou 2 **fils d'impact** (santé, science, technologie, environnement, communication, exploration, société) :
  un **classement éditorial**, affiché comme tel, pas une relation de cause à effet.
- Un **lien cité** (arc ambre) n'existe que si le texte d'une entrée nomme l'autre ; `npm test` vérifie que la phrase citée existe dans les 2 langues.
- **Deux futurs, une humanité** : pour 4 scénarios, un chemin prometteur et un chemin difficile, toujours marqués « hypothèse ».

Chaque œuvre répond à : *que s'est-il passé · comment ça marche · pourquoi c'est important · effet sur les gens · limites · sources*, plus une **question humaine**.
Les scénarios (2027–2046) ajoutent « ce qui existe déjà aujourd'hui » et une maturité sur 5, avec un avertissement :
les sources soutiennent la science actuelle, pas la réalisation future.

## Contenu

- `src/app/data/exhibits.ts` — **29 entrées** en **français et anglais** :
  - **21 réussites documentées** : 20 historiques (2006–2025) + 1 de 2026 (Artemis II, mission accomplie le 10 avril 2026) ;
  - **8 scénarios d'avenir** (2027–2046), signalés comme tels.
- `src/app/data/sources.ts` — 46 sources vérifiées le 3 décembre 2026 (DOI résolus via doi.org/Crossref, pages officielles ouvertes).
  Auteur uniquement s'il est indiqué (sinon `null` → « auteur non précisé » + éditeur). Types : institutionnelle / article évalué par des pairs / secondaire. Aucune encyclopédie comme source unique.
- Les chiffres impossibles à vérifier dans la source ont été retirés.

## Images, icônes, polices — licences

| Élément | Origine | Licence |
|---|---|---|
| Photographies documentaires (`public/images/*.webp`, `src/app/data/images.ts`) | fichiers Wikimedia Commons (NASA, ESO/EHT, CERN/CMS, LIGO, LLNL, NREL, ISRO…, ou leurs auteurs) ; auteur, licence et page d'origine copiés depuis la page du fichier, affichés sous chaque photo et dans *Méthode & sources* | domaine public, CC BY ou CC BY-SA (selon le fichier) |
| Illustrations des scénarios et des entrées sans photo libre | dessins SVG originaux (`src/app/art/motifs.tsx`) | créations du projet |
| Image de partage `public/og.png`, favicon | créations du projet | — |
| Icônes | [Lucide](https://lucide.dev) (`lucide-react`), une seule famille | ISC |
| Polices | Fraunces (titres) et Inter (texte), variables, empaquetées depuis npm (`@fontsource-variable/*`) et servies avec le site ; aucune requête vers un service de polices | SIL Open Font License 1.1 |
| Code | React, Vite, Tailwind CSS, Motion | MIT |

Les photos sont réencodées en WebP (800 et 1 600 px), chargées à la demande (`loading="lazy"`, `srcset`) avec des dimensions fixes (pas de décalage de mise en page).

## Idées des visiteurs (Supabase, projet `musee-2046`)

Table existante `public.submissions`, appelée en REST avec la **clé publishable** uniquement (jamais `service_role`).
La sécurité est assurée par la base (RLS) :

- tout visiteur peut **ajouter** une proposition → forcée à `pending` (politique `submissions_insert`) ;
- le public ne **lit** que les idées `approved`, et seulement les colonnes publiques (`supabase/migrations/20261203022814_public_read_approved_ideas.sql`) ;
- lire les idées en attente, valider ou refuser exige un compte présent dans `public.admins` (`is_admin()`).

La table n'a pas de colonnes pour l'année, l'effet, la source, l'auteur/institution ni la langue. **Sans modifier le schéma**,
ces champs sont rangés en lignes balisées dans `description` (≤ 1 200 caractères, limite de la base) — voir `src/app/lib/proposal.ts` :

```
{ce qui a été accompli}
[impact] …
[year] 2021
[source] https://…
[by] …
[lang] fr
```

`problem` contient « pourquoi c'est important », `world = 'past'` (réussite proposée) ou `'future'` (idée « Construire l'avenir », année 2027–2046, ligne `[source]` facultative) — colonne et contrainte déjà présentes, aucune modification du schéma. Les anciennes idées sans balises restent lisibles.
Une proposition acceptée est toujours affichée comme « proposition de visiteur », jamais comme une entrée sourcée du musée.
*Option future (non appliquée)* : ajouter des colonnes dédiées (`year`, `source_url`, `impact`, `by`, `lang`) par une migration additive.

Page de modération : `#/admin` (non liée dans le menu ; la protection vient de la base, pas du lien caché).
Pour ajouter un modérateur : créer l'utilisateur dans Supabase Auth, puis

```sql
insert into public.admins (user_id) values ('<uuid de auth.users>');
```

Variables optionnelles : `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (valeurs publiques par défaut dans `src/app/lib/api.ts`).

## Développement

```bash
npm install
npm test         # contrôles : 2 langues (FR/EN), crédits photo, absence d'arabe et de références à l'événement, époques, scénarios, sources, icônes, fils, liens cités, relations de la carte (uniquement liens cités ou fils partagés), deux futurs, format des propositions, routes
npm run build    # TypeScript + build
npm run e2e      # contrôles navigateur sur dist/ (portail, parcours, archive, carte, salles, collections, visites, futur, fil, deux futurs, formulaire, FR/EN, icônes, navigation, animations, images, desktop/tablette/mobile) — nécessite Playwright + Chromium sur la machine
```

Accessibilité : clavier, lien d'évitement, focus visible, `prefers-reduced-motion`, `prefers-contrast`, cibles tactiles ≥ 40 px, visualisations chargées seulement à l'approche (fil, deux futurs).

## Déploiement

Vercel, projet `nexora-2026` (intégration Git) : toute branche → Preview, `main` → Production. Site statique, routage `#/…`.
Les anciens liens (`#/work/<id>`, `#/years/…`, `#/3d`…) redirigent vers les nouvelles pages.
Version précédente conservée : branche Git `backup/pre-lean-2046` (commit 4dc3549) et l'ancien déploiement de production sur Vercel.

## 🐧 PINGU : HTML Adventure (défi « Le pingouin prend la page ! », Kernel Panic Systems)

Le site lui-même devient le niveau : Pingu, la mascotte de KPS, marche sur les vrais éléments HTML du musée.
Lancement : bouton **🐧 Libérer Pingu** (en bas à gauche), le code Konami, ou l'adresse `/?pingu`.

| Élément HTML | Rôle dans le jeu |
|---|---|
| titres, `<p>`, cartes, images | plateformes (on traverse par-dessous, on atterrit dessus) |
| `<button>` | trampolines |
| `<a>` + ↓ | portails vers un lien plus bas |
| `<ul>` / `<ol>` + ↑↓ | échelles |
| `<input>` | glace (ça glisse) |
| `<span>` lumineux | bits corrompus à ramasser |
| `<form>` | coffre du noyau : taper la clé pour gagner |

Histoire : le virus *404-Glitch* a infecté la page. 3 zones, chacune fermée par un firewall qui tombe quand on a ramassé ses 5 bits ;
chaque zone révèle 2 lettres de la clé (mélangées). En bas, le coffre demande la clé remise dans l'ordre.
Score, chrono (5 min), 3 vies, bugs à écraser, pause / recommencer / quitter, écran de victoire, meilleur score (`localStorage`),
contrôles clavier (flèches, WASD/ZQSD selon la position physique des touches) et tactiles, neige, `prefers-reduced-motion` respecté.
Quitter remet la page exactement comme avant.

Code : `public/pingu/pingu.js` et `public/pingu/pingu.css`, HTML5 + CSS3 + JavaScript natif, sans moteur ni framework.
Le pingouin est un dessin SVG original ; pour utiliser l'image officielle de la mascotte KPS, remplacer `PENGUIN_SVG` dans `pingu.js`.
