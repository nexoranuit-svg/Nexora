# Nexora : le Musée des Réussites de l'Humanité (2006–2046)

Projet réalisé pour la **Nuit de l'Info 2026** (20ᵉ édition), sujet « Votre musée des réussites de l'Humanité ».

## Le concept
De retour d'un voyage en 2046, nos souvenirs du futur s'effacent déjà. Nexora les rassemble :
- **6 salles thématiques** : Vivant, Planète, Numérique, Cosmos, Partage, Cabinet des curiosités (inventions du concours Lépine, hasards heureux)
- **Expositions permanentes ◆** : réussites réelles entre 2006 et 2026
- **Expositions éphémères ✦** : souvenirs du futur entre 2027 et 2046
- **Visite guidée** avec Nyx, guide venue de 2046 (lecture à voix haute, navigation au clavier)
- **Frise chronologique** de 2006 à 2046, centrée sur aujourd'hui
- **Mémoire du futur** : une jauge qui baisse avec le temps. Les œuvres du futur se brouillent tant qu'on ne les a pas visitées.
- **Quiz « Passé ou futur ? »**
- **Livre d'or du futur** : les visiteurs proposent leurs propres œuvres

## Accessibilité (un musée ouvert à toutes et à tous)
HTML sémantique, lien d'évitement, navigation complète au clavier, focus visible, attributs ARIA, `prefers-reduced-motion`, ainsi qu'un panneau de réglages : contraste élevé, taille du texte, texte espacé, réduction des animations et désactivation de l'effacement.

## Technique
Site statique en HTML, CSS et JavaScript, sans dépendance ni étape de build. Déployé sur Vercel.
Pour le lancer en local : `npx serve .` ou ouvrir `index.html`.
