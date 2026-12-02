# Humanity — Beyond Time

Musée numérique immersif des réussites de l'Humanité, en deux mondes :

- **Le Passé (2006–2026)** : 48 réalisations réelles, datées (invention, découverte, lancement, autorisation ou jalon) et sourcées.
- **Le Futur (2027–2046)** : 22 concepts imaginés, toujours signalés comme tels, avec hologrammes 3D, bénéfices, risques et niveau de maturité.

Fonctions : site bilingue français / arabe (bascule FR / ع, mise en page entièrement de droite à gauche en arabe), portail temporel animé, machine à voyager dans le temps interactive (2006 → 2046), salles et galeries filtrables, vue galerie ou frise, fiches avec navigation clavier, hologrammes 3D, mémoire du futur, défi « réel ou imaginé ? », laboratoire d'innovation modéré, favoris et notes (sur l'appareil), panneau d'accessibilité, tableau d'administration protégé.

## Pile technique
- Vite + React + TypeScript, react-router, three.js (chargé seulement dans l'aile du futur)
- Supabase : Postgres + RLS, Auth, Storage (`supabase/migrations/`)
- Vercel : site statique (aucune fonction serveur, aucune clé d'API)

## Développement
```bash
npm install
npm run dev
```

## Configuration
| Variable | Où | Rôle |
|---|---|---|
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` | facultatif (valeurs publiques par défaut dans `src/lib/supabase.ts`) | client Supabase |

Aucune clé secrète n'est présente dans le frontend : la clé publiable Supabase est protégée par RLS, la clé `service_role` n'est jamais utilisée.

## Administration
1. Créer un compte sur `/admin`.
2. Ajouter son identifiant à `public.admins` (SQL Editor) : `insert into public.admins (user_id) values ('<uuid>');`
3. Toutes les écritures sont vérifiées par `public.is_admin()` dans les politiques RLS.

## Contenu
La collection (35 réalisations réelles sourcées + 19 scénarios imaginés, en français et en arabe) est dans `src/data/` (`history.ts`, `extras.ts`, `future.ts`). Les anciennes lignes de la table `inventions` sont conservées dans Supabase mais ne sont plus affichées.
