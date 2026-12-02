# NEXORA — Le Musée de l'Humanité (2006 — 2046)

Musée immersif en 3D (React + React Three Fiber + GSAP), en **français** (par défaut), **العربية** (RTL complet) et **English**.

## Parcours
1. **Entrée** : choix de la langue (FR | Français · AR | العربية · EN | English), entrée ou reprise de la visite.
2. **Musée historique (2006–2026)** : 5 salles (Révolution numérique, Médecine et santé, Exploration spatiale, Énergie et durabilité, Réussites humaines), 28 réalisations **réelles, datées et sourcées**, exposées en vitrine ou sur plateforme avec un cartel physique. Le cartel complet affiche la photo de l'article Wikipédia correspondant (avec crédit), le contexte, le fonctionnement, l'apport et les sources.
3. **Porte du Temps** : porte mécanique monumentale (charnières, engrenages, verrous, gravures 2026 / 2046) qui s'ouvre réellement.
4. **Couloir temporel** : 2026 → 2030 → 2035 → 2040 → 2046, anneaux, particules, fragments, porte-iris finale (« WELCOME TO 2046 »).
5. **Musée de 2046** : atrium-jardin, 6 galeries, 19 **scénarios imaginés** (étiquetés comme tels), chacun avec problème, principe, fondements de 2026, bénéfices et limites.
6. **Salle finale « L'avenir est entre vos mains »** : proposition d'idée (modérée), mur des idées, passeport temporel téléchargeable.

**ECHO**, le guide holographique : explications, recommandations, questions libres, visite guidée narrée (voix du navigateur, sous-titres, pause / étape suivante / arrêt).

## Accessibilité et performance
Mode « visite accessible » sans 3D (même contenu, même parcours), navigation clavier (flèches dans le sens de lecture, Entrée, M, P), lecteurs d'écran, sous-titres, réduction des animations, 3 tailles de texte, son désactivé par défaut. Qualité 3D automatique (basse sur mobile, abaissée si la fluidité chute), seul le monde visité est chargé, retour automatique au mode 2D si WebGL est indisponible.

## Architecture
- `src/i18n/` — système de traduction centralisé (aucun texte d'interface codé en dur).
- `src/museum/` — contenus trilingues (`history.ts`, `future.ts`), plan et arrêts (`layout.ts`), état de visite (`state.tsx`, indépendant de la langue), idées (`ideas.tsx`), moteur d'ECHO (`echo.ts`).
- `src/three/` — scènes 3D (musée historique, porte, couloir, musée 2046), modèles procéduraux, textures dessinées sur canvas (le texte arabe y est correctement façonné).
- `src/ui/` — interface HTML (cartels, plan, passeport, réglages, ECHO, salle finale).
- `api/echo.ts` — fonction serveur Vercel optionnelle (clé `ANTHROPIC_API_KEY` côté serveur uniquement). Sans clé, ECHO répond avec ses cartels locaux.
- `/admin` — tableau de bord protégé par Supabase Auth + RLS (`public.is_admin()`) : statistiques et modération des idées.

## Supabase
Aucune clé secrète dans le front : seule la clé *publishable* est utilisée, toutes les tables sont sous RLS. Les idées sont insérées avec le statut `pending` et ne deviennent publiques (via la fonction `approved_ideas()`) qu'après approbation d'un administrateur.

## Développement
```bash
npm install
npm run dev
npm run build
```
