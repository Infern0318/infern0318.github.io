# Partiels L1

App de révision pour la L1 sciences : cours, flashcards, exercices corrigés, examens blancs. Elle s'installe sur l'écran d'accueil et marche hors ligne.

Par ThaRatLord38.

## Mes cahiers

Le dossier `cahiers/` contient l'app de notes manuscrites. Elle est reliée à Partiels L1 par `notes.js`.

À garder à chaque mise à jour de Partiels L1 : la balise `<script src="notes.js"></script>` après `app.js` dans `index.html`, et `notes.js` dans la liste `FICHIERS` de `sw.js`.

Pour les cartes créées dans Mes cahiers, garder aussi dans `app.js` : `CARTES_NOTES` dans `cartesDe`, `sc.n` dans `lancer`, `n:d.n` dans l'action `session`, et `window.majCartes`.

Pour les transferts entre appareils, garder aussi `importe` et son appel dans `pretes` (`app.js`).

`cours-plus.js` ajoute des chapitres (chimie ch7 à ch14, bi7, ig5, ma7) à leur place dans chaque matière, plus les exercices des polys et TD. Il se charge après les autres `cours-*.js` et doit rester dans `index.html` et `sw.js`.

**Schémas vivants (Mes cahiers).** Un schéma animé est un seul élément `{t:'a',k:nom,x,y,X,Y,n,v,pz}` dessiné par `ANIM.D[nom].f(t)` sur le calque `#vie`. Tout autre élément peut porter `an:{k,v,b,i,n}` (mouvement donné par le bouton Animer). La boucle s'arrête seule quand rien ne bouge à l'écran.

## Annales

`annales.js` contient les sujets corrigés : un `annale(matière, identifiant, titre, minutes, cours, exercices)` par sujet, avec ses explications et ses schémas. Il se charge après `schemas.js` et avant `app.js`, et doit rester dans `FICHIERS` de `sw.js`. Ajouter aussi le chapitre dans `cahiers/chapitres.js`.

## Explications et vidéos

- `explic.js` : pour chaque exercice, `[méthode, [pourquoi de chaque étape], à retenir]`, rangé par identifiant (`chapitre-hash(énoncé)`). Changer un énoncé change son identifiant : il faut alors changer aussi la clé ici. Il doit y avoir autant de « pourquoi » que d'étapes.
- `videos.js` : liens YouTube, placés à la fin de la section dont le titre commence par le premier champ.
- Les deux se chargent avant `app.js` et doivent rester dans `FICHIERS` de `sw.js`.

## Carbone

Le dossier `carbone/` contient l'éditeur de code (Python, JavaScript, React, sites web). Il a son propre `sw.js` et ne dépend pas des deux autres apps. À chaque modification d'un fichier, changer la version `APP` en tête de `carbone/sw.js`, sinon l'iPad garde l'ancienne.

L'assistant (`carbone/ai.js`) parle à Claude, ChatGPT ou Nexus avec les clés que chacun enregistre dans son navigateur : ne jamais mettre de clé dans ce dépôt, il est public. `carbone/github.js` ouvre un dépôt, envoie les changements et compile un mod avec GitHub Actions.
