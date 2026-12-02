# 🦎 Smart Description : la fiche produit caméléon

Défi Decathlon Digital, Nuit de l'Info 2026.

Une seule page produit qui **change d'interface, de discours et de fonctionnalités**
selon l'article affiché, sans aucun gabarit écrit à la main pour un produit précis.

## Lancer

```bash
npm install
npm run dev      # régénère les données puis lance Vite
npm run build    # build statique dans dist/
```

`?p=velo` ou `?p=chaussettes` dans l'URL ouvre directement un produit.

## Comment ça marche

```
data/raw/*.json ──(scripts/build-data.mjs)──► src/data/products.json
                                                  │
                         src/engine/profiler.js ◄─┘  signaux → archétype → modules
                         src/engine/theme.js         palette (depuis colorHexa) + typo + motion
                         src/engine/voice.js         ton du discours
                                                  │
                         src/components/*  ◄──────┘  rendu
```

1. **Normalisation** (`scripts/build-data.mjs`) : le JSON brut de l'API (≈370 Ko) est réduit
   à ≈20 Ko. Les textes libres sont analysés pour détecter automatiquement un **guide des
   tailles** (`XS : 154 - 165 cm`), le **contenu du carton** (lignes `- …`), des **specs**
   (`clé : valeur`) et le **détail de garantie**.
2. **Profilage** (`profiler.js`) : on mesure 7 signaux entre 0 et 1 : engagement (prix),
   complexité technique, preuve sociale, polyvalence sportive, enjeu de taille, urgence promo
   et données climat.
3. **Archétype** : *Essentiel malin* (chaussettes), *Investissement technique* (vélo) ou
   *Équilibré* (entre les deux).
4. **Modules** : chaque module reçoit un score de pertinence calculé depuis les signaux.
   L'ordre de la page en découle, et les modules sans données disparaissent.
5. **Mode lecteur** Auto / Débutant / Expert : même produit, discours et niveau de détail différents.
6. Le bouton **🦎 Pourquoi cette page ?** affiche le raisonnement du moteur (pratique pour la démo).

## Ajouter un produit

Déposer le JSON de l'API Decathlon dans `data/raw/`, puis lancer `npm run data`. C'est tout.

## À faire pendant la nuit

- [ ] **Thème national** : `src/theme-national/NationalTheme.jsx` (reçoit le produit et son profil).
- [ ] Ajouter un 3ᵉ produit « intermédiaire » (raquette, ballon…) pour montrer l'archétype *Équilibré*.
- [ ] Option : réécriture du discours par un LLM dans `voice.js` (garder les gabarits en secours).
- [ ] Accessibilité : vérifier les contrastes du thème sombre, navigation clavier.
