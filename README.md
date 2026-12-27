# Partiels L1

App de révision pour la L1 sciences : cours, flashcards, exercices corrigés, examens blancs. Elle s'installe sur l'écran d'accueil et marche hors ligne.

Par ThaRatLord38.

## Mes cahiers

Le dossier `cahiers/` contient l'app de notes manuscrites. Elle est reliée à Partiels L1 par `notes.js`.

À garder à chaque mise à jour de Partiels L1 : la balise `<script src="notes.js"></script>` après `app.js` dans `index.html`, et `notes.js` dans la liste `FICHIERS` de `sw.js`.

Pour les cartes créées dans Mes cahiers, garder aussi dans `app.js` : `CARTES_NOTES` dans `cartesDe`, `sc.n` dans `lancer`, `n:d.n` dans l'action `session`, et `window.majCartes`.

Pour les transferts entre appareils, garder aussi `importe` et son appel dans `pretes` (`app.js`).

`cours-plus.js` ajoute des chapitres (chimie ch7 à ch14, bi7, ig5, ma7) à leur place dans chaque matière, plus les exercices des polys et TD. Il se charge après les autres `cours-*.js` et doit rester dans `index.html` et `sw.js`.
