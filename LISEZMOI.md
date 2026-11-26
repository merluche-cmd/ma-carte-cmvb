# Site de la carte « Ma carte CMVB »

Deux petites pages qui affichent en plein écran les pages de la web-app Apps Script,
**sans le bandeau Google** « Cette application a été créée par un utilisateur… » :

- `index.html` : la carte du licencié (lien « Ma carte »). Une fois installée sur le téléphone,
  son icône **n'a pas la pastille Chrome** et elle s'ouvre comme une application ;
- `valider.html` : la page du commerçant, ouverte par le QR code de la carte.

Le code commerçant, les offres et les validations restent gérés par la web-app et le Google Sheet.

Elle doit être hébergée sur un site en `https` : GitHub Pages est gratuit.

## 1. Mettre à jour la web-app (une fois)

Recopier `apps_script/Code.gs` et `apps_script/Carte.html` dans l'éditeur Apps Script, puis
**Déployer → Gérer les déploiements → crayon → Nouvelle version → Déployer**.
(La carte accepte alors d'être affichée dans cette page.)

## 2. Mettre la page en ligne sur GitHub Pages (une fois)

1. Créer un compte gratuit sur <https://github.com/signup> (adresse du club conseillée).
2. En haut à droite : **+ → New repository**.
   - Repository name : `ma-carte-cmvb`
   - **Public**
   - **Create repository**
3. Sur la page du dépôt : lien **uploading an existing file**.
   Glisser **tout le contenu** du dossier `pwa/` : `index.html`, `manifest.webmanifest`, `sw.js`,
   `valider.html`, `config.js` et le dossier `icones` (glisser le dossier lui-même).
   Puis **Commit changes**.
4. **Settings → Pages** : Source **Deploy from a branch**, branche **main**, dossier **/ (root)**, **Save**.
5. Après une à deux minutes, l'adresse s'affiche en haut de cette page :
   `https://NOM-DU-COMPTE.github.io/ma-carte-cmvb/`

## 3. Utiliser la page

1. Dans l'application du club : **Paramètres → Adresse du site de la carte**, coller l'adresse
   ci-dessus, **Enregistrer**, puis **Redessiner toutes les cartes** (le QR code pointe désormais
   vers `valider.html`) et renvoyer les cartes déjà envoyées.
2. Le lien « Ma carte » des e-mails et des fiches licenciés pointe maintenant vers ce site.
3. Sur le téléphone : ouvrir le lien, toucher **Installer** (bandeau en bas) ou, dans Chrome,
   **⋮ → Installer l'application**. Supprimer l'ancien raccourci avec la pastille.

Les anciens liens (adresse `script.google.com`) continuent de fonctionner.

## À savoir

- `config.js` contient l'adresse de la web-app. Si un **nouveau déploiement** Apps Script change
  cette adresse, la modifier dans `config.js` sur GitHub (crayon ✏️, puis **Commit changes**).
- Le téléphone mémorise la carte ouverte en dernier : un parent qui a deux enfants licenciés ouvre
  le lien de l'enfant voulu, la page installée affiche alors cette carte.
- La page ne contient aucune donnée personnelle : la carte est lue dans le Google Sheet à chaque
  ouverture (connexion internet nécessaire).
