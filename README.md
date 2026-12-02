# Humanity — Beyond Time

Musée numérique immersif des réussites de l'Humanité, en deux mondes :

- **Le Passé (2006–2026)** : 48 réalisations réelles, datées (invention, découverte, lancement, autorisation ou jalon) et sourcées.
- **Le Futur (2027–2046)** : 22 concepts imaginés, toujours signalés comme tels, avec hologrammes 3D, bénéfices, risques et niveau de maturité.

Fonctions : portail temporel animé (son synthétisé, coupure du son, option « passer »), mémoire du futur, défi « passé ou futur ? », plan holographique interactif, chronologies, laboratoire d'innovation modéré, guide Nyx (IA côté serveur + moteur local), favoris et notes, panneau d'accessibilité, tableau d'administration protégé.

## Pile technique
- Vite + React + TypeScript, react-router, three.js (chargé seulement dans l'aile du futur)
- Supabase : Postgres + RLS, Auth, Storage (`supabase/migrations/`)
- Vercel : site statique + fonction serveur `api/nyx.ts`

## Développement
```bash
npm install
npm run dev
```

## Configuration
| Variable | Où | Rôle |
|---|---|---|
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` | facultatif (valeurs publiques par défaut dans `src/lib/supabase.ts`) | client Supabase |
| `ANTHROPIC_API_KEY` | Vercel → Environment Variables (**serveur uniquement**) | réponses IA de Nyx ; sans clé, Nyx utilise son moteur local |

Aucune clé secrète n'est présente dans le frontend : la clé publiable Supabase est protégée par RLS, la clé `service_role` n'est jamais utilisée.

## Administration
1. Créer un compte sur `/admin`.
2. Ajouter son identifiant à `public.admins` (SQL Editor) : `insert into public.admins (user_id) values ('<uuid>');`
3. Toutes les écritures sont vérifiées par `public.is_admin()` dans les politiques RLS.

## Contenu
`src/data/seed.js` contient le contenu initial (copie de secours hors ligne). `npm run seed:sql` régénère les lots SQL d'import (`supabase/seed-batches/`, idempotents).
