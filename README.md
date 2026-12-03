# HUMANITY 2046 — Musée des réussites humaines (2006–2046)

Projet pour **La Nuit de l'Info 2026** — sujet : « créer votre musée des réussites de l'Humanité ».
Un musée numérique simple : on comprend l'idée en quelques secondes, chaque information a une source,
et les scénarios d'avenir ne sont jamais présentés comme des faits.

## Trois zones seulement

| Zone | Contenu |
|---|---|
| **Accueil** `#/` | l'idée, « Le voyage de l'humanité en 60 secondes » (Chandrayaan‑3 2023 → Artemis II 2026 → station lunaire, scénario 2040 ; pause, clavier, passer à tout moment), les trois temps, les idées des visiteurs. |
| **Explorer** `#/explore` | recherche (accents et voyelles arabes ignorés), filtres période / thème, cartes texte sans image ; fiche `#/exhibit/<id>`. |
| **Méthode & sources** `#/method` | choix des œuvres, faits vs scénarios, échelle de maturité, sources, droits des images, vie privée. |

Chaque œuvre répond à : *que s'est-il passé · comment ça marche · pourquoi c'est important · effet sur les gens · limites · sources*, plus une **question humaine**.
Les scénarios (2027–2046) ajoutent « ce qui existe déjà aujourd'hui » et une maturité sur 5, avec un avertissement :
les sources soutiennent la science actuelle, pas la réalisation future.

## Contenu

- `src/app/data/exhibits.ts` — **29 entrées** en **français, arabe et anglais** :
  - **21 réussites documentées** : 20 historiques (2006–2025) + 1 de 2026 (Artemis II, mission accomplie le 10 avril 2026) ;
  - **8 scénarios d'avenir** (2027–2046), signalés comme tels.
- `src/app/data/sources.ts` — 46 sources vérifiées le 3 décembre 2026 (DOI résolus via doi.org/Crossref, pages officielles ouvertes).
  Auteur uniquement s'il est indiqué (sinon `null` → « auteur non précisé » + éditeur). Types : institutionnelle / article évalué par des pairs / secondaire. Aucune encyclopédie comme source unique.
- Les chiffres impossibles à vérifier dans la source ont été retirés.

## Images, icônes, polices — licences

| Élément | Origine | Licence |
|---|---|---|
| Illustrations des œuvres | dessins SVG originaux (`src/app/art/motifs.tsx`), chargés seulement à l'ouverture d'une fiche | créations du projet |
| Image de partage `public/og.png`, favicon | créations du projet | — |
| Icônes | [Lucide](https://lucide.dev) (`lucide-react`) | ISC |
| Polices | polices système de l'appareil (piles `system-ui` latine et arabe dans `src/app/styles.css`) ; aucune requête vers un service de polices | — |
| Code | React, Vite | MIT |

Aucune photo externe n'est utilisée.

## Idées des visiteurs (Supabase, projet `musee-2046`)

Table existante `public.submissions`, appelée en REST avec la **clé publishable** uniquement (jamais `service_role`).
La sécurité est assurée par la base (RLS) :

- tout visiteur peut **ajouter** une idée → forcée à `pending` (politique `submissions_insert`) ;
- le public ne **lit** que les idées `approved`, et seulement les colonnes publiques (`supabase/migrations/20261203022814_public_read_approved_ideas.sql`) ;
- lire les idées en attente, valider ou refuser exige un compte présent dans `public.admins` (`is_admin()`).

Page de modération : `#/admin` (non liée dans le menu ; la protection vient de la base, pas du lien caché).
Pour ajouter un modérateur : créer l'utilisateur dans Supabase Auth, puis

```sql
insert into public.admins (user_id) values ('<uuid de auth.users>');
```

Variables optionnelles : `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (valeurs publiques par défaut dans `src/app/lib/api.ts`).

## Développement

```bash
npm install
npm test         # 3 700+ contrôles : 3 langues complètes, époques/dates, scénarios signalés, sources, icônes, routes
npm run build    # TypeScript + build
npm run e2e      # 42 contrôles navigateur sur dist/ (FR/AR/EN, RTL, mobile) — nécessite Playwright + Chromium sur la machine
```

Accessibilité : clavier, lien d'évitement, focus visible, RTL, `prefers-reduced-motion`, `prefers-contrast`, cibles tactiles ≥ 40 px.

## Déploiement

Vercel, projet `nexora-2026` (intégration Git) : `humanity-2046` → Preview, `main` → Production. Site statique, routage `#/…`.
Les anciens liens (`#/work/<id>`, `#/years/…`, `#/3d`…) redirigent vers les nouvelles pages.
Version précédente conservée : branche Git `backup/pre-lean-2046` (commit 4dc3549) et l'ancien déploiement de production sur Vercel.
