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

## Bug dans la matrice : anomalies volontaires

> **À lire après l'évaluation.** Cette section dévoile tout : elle gâche la découverte.

### Présentation

À l'ère de l'IA, les sites se ressemblent. HUMANITY 2046 joue contre cette uniformité : le musée, qui affirme
« Ce musée ne contient aucune erreur », a été (dans son récit) **restauré par une machine** qui a lissé, recopié et
« corrigé » ce qu'elle ne comprenait pas. Elle a laissé des traces : **7 anomalies volontaires**, discrètes mais
repérables par l'observation seule.

Règles que l'équipe s'est fixées :

- **aucune œuvre, date, chiffre ou source de la collection n'est modifié** : chaque anomalie vit dans l'interface ou dans la
  couche de fiction (le récit *The Lost Archive*) ; `npm test` vérifie toujours toutes les données ;
- chaque anomalie se trouve par l'observation, avec un **indice facultatif** ;
- le **rapport final** redonne la vraie information : personne ne repart désinformé.

### L'enquête (jouabilité)

- **Entrée** : sur *Méthode & sources*, la phrase « Ce musée ne contient aucune erreur. » et le bouton **Ouvrir une enquête** ;
  ou le lien **Signaler une anomalie** en pied de page, sur toutes les pages.
- **Mode enquête** : un viseur (même curseur partout, pour ne rien trahir) ; on touche ou on active au clavier (Tab puis Entrée)
  ce qui semble anormal. Aucune anomalie n'est marquée avant d'être trouvée ; une fois trouvée, elle est soulignée.
- **Carnet d'enquête** (bouton en bas à gauche) : progression `n/7`, anomalies trouvées, **un indice à la fois** avec un lien
  « Aller voir », pause, recommencer, « Tout révéler ».
- **Rapport du restaurateur** à 7/7 (ou en révélant tout) : où, ce qui cloche, ce qui est vrai, pourquoi.
- Accessible : clavier, lecteur d'écran (annonces `role=status`), Échap, `prefers-reduced-motion` ; progression gardée
  dans le navigateur (`localStorage`, clé `h46.matrix`). Code : `src/app/matrix/` (textes FR/EN dans `anomalies.ts`).

### Les 7 anomalies

| # | Anomalie | Où / quand | Ce qui cloche (et ce qui est vrai) | Intention |
|---|---|---|---|---|
| 1 | **La salle 6 sur 5** | *Salles* : bouton « salle suivante » de la dernière salle (environnement) | Le musée a 5 salles ; le couloir mène pourtant à `#/rooms/echo`, compteur **06/5** : une copie de la salle des sciences, photos **inversées en miroir** | Déjà-vu : la machine recopie ce qu'elle connaît au lieu d'admettre que le couloir s'arrête |
| 2 | **Cinq conservateurs, une phrase** | *Salles* : « Le mot du conservateur », en bas de chaque salle | Cinq signatures différentes, **le même texte au mot près**, creux et générique | L'uniformité des textes générés, à l'opposé des fiches écrites pour une seule œuvre |
| 3 | **La minute de 61 secondes** | *Visites* : visite d'1 min | 3 étapes × 20 s = 60 s, mais le compteur démarre à **« encore 61 s »** (les autres visites sont exactes) | Le temps du musée n'est pas le nôtre : une seconde de trop, comme un saut d'enregistrement |
| 4 | **L'horloge qui recule** | Pied de page, toutes les pages : « Heure du musée » | Part de l'heure réelle puis **recule** d'une seconde par seconde | Un musée qui voyage de 2046 vers 2026 remonte littéralement le temps |
| 5 | **La source qui se cite elle-même** | *Méthode & sources*, bloc « Les sources » | « Vérifié par HUMANITY 2046 (HUMANITY 2046, 2046), consulté le 3 décembre 2046 » : source **circulaire et datée du futur** ; les 46 vraies sources sont externes | Le piège de l'information qui ne renvoie qu'à elle-même, ce que le musée refuse partout ailleurs |
| 6 | **Le fragment de 2047** | Accueil : écran final de *The Lost Archive* (après avoir restauré les 29 fragments) | Le résumé mentionne un **fragment 30/29 daté de 2047**, hors des bornes 2006–2046 | Un souvenir d'après la fin : le récit laisse une porte ouverte, sans le présenter comme un fait |
| 7 | **Le logo dans le miroir** | En-tête et pied de page | En haut, le point ambre (2026) est à droite ; en bas, le logo est **inversé** (point à gauche, anneau dans l'autre sens) | Une identité visuelle qui ne se ressemble plus d'un bout à l'autre de la page |

Contrôles : `npm run e2e` joue l'enquête complète (souris et clavier, FR/EN, rapport, persistance), section « Bug in the matrix ».

## Développement

```bash
npm install
npm test         # contrôles : 2 langues (FR/EN), crédits photo, absence d'arabe et de références à l'événement, époques, scénarios, sources, icônes, fils, liens cités, relations de la carte (uniquement liens cités ou fils partagés), deux futurs, format des propositions, routes
npm run build    # TypeScript + build
npm run e2e      # contrôles navigateur sur dist/ (portail, parcours, archive, enquête « Bug dans la matrice », carte, salles, collections, visites, futur, fil, deux futurs, formulaire, FR/EN, icônes, navigation, animations, images, desktop/tablette/mobile) — nécessite Playwright + Chromium sur la machine
```

Accessibilité : clavier, lien d'évitement, focus visible, `prefers-reduced-motion`, `prefers-contrast`, cibles tactiles ≥ 40 px, visualisations chargées seulement à l'approche (fil, deux futurs).

## Déploiement

Vercel, projet `nexora-2026` (intégration Git) : toute branche → Preview, `main` → Production. Site statique, routage `#/…`.
Les anciens liens (`#/work/<id>`, `#/years/…`, `#/3d`…) redirigent vers les nouvelles pages.
Version précédente conservée : branche Git `backup/pre-lean-2046` (commit 4dc3549) et l'ancien déploiement de production sur Vercel.
