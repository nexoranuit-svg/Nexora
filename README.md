# Le Musée des Réussites de l'Humanité (2006–2046)

De retour d'un voyage en 2046, nos souvenirs du futur s'effacent déjà. Ce musée virtuel les rassemble :
- **6 salles thématiques** : Vivant, Planète, Numérique, Cosmos, Partage, Cabinet des curiosités
- **Expositions permanentes ◆** : réussites réelles entre 2006 et 2026
- **Expositions éphémères ✦** : souvenirs du futur entre 2027 et 2046
- **Visite guidée** avec Nyx (lecture à voix haute, navigation au clavier)
- **Frise chronologique** de 2006 à 2046
- **Mémoire du futur** : les œuvres du futur se brouillent tant qu'on ne les a pas visitées
- **Quiz « Passé ou futur ? »**
- **Livre d'or du futur**, partagé entre tous les visiteurs via Supabase

## Accessibilité
HTML sémantique, navigation au clavier, ARIA, `prefers-reduced-motion`, ainsi qu'un panneau de réglages (contraste, taille du texte, espacement, animations, effacement).

## Technique
Site statique (HTML, CSS et JavaScript, sans build), déployé sur Vercel.

### Supabase (livre d'or partagé)
1. Exécuter `supabase/migrations/001_souvenirs.sql` sur le projet.
2. Renseigner `supabaseUrl` et la clé publique (`publishable` ou `anon`) dans `config.js`.

Sans configuration, le livre d'or est enregistré dans le navigateur.
