# SMACKFUL — Phase 1

Ce dossier contient la première version web de SMACKFUL.

## Contenu
- `index.html` : site vitrine interactif (prototype front-end).

## Important
Cette version est une maquette front-end. Les comptes, publications, votes et commentaires ne sont pas encore reliés à une base de données. Ne collecte pas de vrais mots de passe ou données personnelles avec cette version.

## Déploiement progressif

### Option recommandée : GitHub + Cloudflare Pages
1. Décompresse ce dossier sur ton ordinateur.
2. Crée un compte GitHub si tu n'en as pas.
3. Crée un nouveau dépôt nommé `smackful`.
4. Téléverse `index.html` à la racine du dépôt.
5. Dans Cloudflare, ouvre **Workers & Pages** puis crée une application **Pages** reliée à Git.
6. Choisis le dépôt `smackful`.
7. Pour ce site HTML simple, laisse la commande de build vide et le répertoire de sortie à `/` (racine), si Cloudflare te demande ces champs.
8. Lance le déploiement. Cloudflare fournira une adresse `*.pages.dev`.

Les libellés exacts de l'interface Cloudflare peuvent évoluer.

## Étapes suivantes
- Phase 2 : authentification réelle et profils.
- Phase 3 : base de données D1.
- Phase 4 : stockage des couvertures et pages avec R2.
- Phase 5 : publication, lecture, commentaires et modération.
- Phase 6 : Premium et paiements.

Ne mets jamais de clés secrètes, mots de passe ou jetons dans `index.html` ou dans un dépôt GitHub public.
