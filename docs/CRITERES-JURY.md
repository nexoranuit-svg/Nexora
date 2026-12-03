# NEXORA AI face aux critères du Frugal AI Challenge 2026

Chaque point renvoie à ce qui est **réellement** implémenté et vérifiable (fichier, page ou test). Aucune mesure n’est estimée : elles sont affichées par `#/ai/demo`.

| Critère (points) | Ce que NEXORA AI apporte | Où le vérifier |
|---|---|---|
| **Fonctionnalité et intégration au sujet national (25)** | Sujet national vérifié (musée des réussites de l’Humanité 2006–2046) ; l’assistant est le guide du musée : explique les 29 œuvres avec leurs sources, oriente vers salles / visites / collections, résume, traduit des termes, fait réviser par quiz, répond aux questions fréquentes, interroge les documents de l’utilisateur. Pack « sujet national » modulaire. | `#/ai`, `src/app/ai/kb/national.ts`, `npm run e2e:ai` |
| **Frugalité et efficacité (20)** | Aucun modèle téléchargé ; moteur + base = ~110 Ko (≈42 Ko gzip), chargé seulement sur `#/ai` ; index de ~155 documents construit en ~10–20 ms ; réponse en quelques ms ; zéro requête vers un serveur pour répondre ; aucune dépendance ajoutée ; polices auto-hébergées. | `#/ai/demo` (temps, taille, mémoire, requêtes externes), `package.json` |
| **Robustesse et hors ligne (20)** | PWA + Service Worker (rechargement en mode avion), IndexedDB (historique, documents), file d’envoi avec synchronisation au retour du réseau, messages clairs, repli mémoire si IndexedDB indisponible, tableau honnête de ce qui marche hors ligne, auto-test 5/5. | `#/ai/modes`, `#/ai/demo`, `npm run e2e:ai` (coupure réseau réelle) |
| **Accessibilité, ergonomie, inclusion (15)** | 4 langues dont arabe RTL et hassaniya (signalée approximative) ; lecture vocale ; clavier (Entrée pour envoyer, lien d’évitement, focus visible) ; ARIA (`aria-live`, libellés, tableaux avec en-têtes) ; cibles tactiles ≥ 36 px ; contraste or/nuit 11:1 ; `prefers-reduced-motion`, `prefers-reduced-transparency`. | `npm run e2e:ai` (a11y, mobile, RTL) |
| **Innovation et impact social (10)** | IA utile là où le réseau est faible ou absent (Mauritanie, zones rurales), sur téléphones modestes, sans coût ni collecte de données ; aide aux étudiants (résumé, quiz, rappel actif) ; refus d’inventer : fiabilité et sources affichées. | `#/ai`, guide « Bien apprendre » |
| **Qualité technique et documentation (10)** | TypeScript strict, tests de données (`npm test`, 4 langues + moteur), 221 contrôles e2e du musée + 61 de NEXORA AI, documentation technique et scénario de démonstration reproductible. | `docs/NEXORA-AI.md`, `scripts/` |

## Bonus du défi couverts

- Interface multilingue FR / EN / AR + **hassaniya** (approximation déclarée).
- Lecture vocale (`speechSynthesis`, selon les voix installées).
- Fonctionnement **entièrement hors ligne** pour l’assistant après la première visite.
- Optimisation pour appareils peu puissants (aucun calcul lourd, pas de modèle).
- **Sources vérifiables** dans chaque réponse sur une œuvre.
- **Mesures** de ressources et de réduction réseau affichées en direct.

## Limites connues (dites au jury)

- Traduction : termes du glossaire seulement, pas de phrases.
- Hassaniya : textes rédigés par l’équipe, à relire par un locuteur natif.
- Contenu long du musée en français et anglais ; en arabe, résumés des 29 œuvres + interface et assistant.
- Tests automatisés sur Chromium seulement (Firefox / Safari : à vérifier à la main ; Safari n’a pas Background Sync).
