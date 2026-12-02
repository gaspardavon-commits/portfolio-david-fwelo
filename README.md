# Portfolio de David Fwelo · ESDHEM

Site statique en français (GitHub Pages), sans compilation.

| Fichier | Rôle |
| --- | --- |
| `index.html` | Accueil : parcours, compétences, langues, prestations, bilan |
| `contact.html` | Page de contact : envoie la demande au webhook et affiche la référence |
| `style.css` | Mise en page, adaptée aux mobiles |
| `config.js` | URL du webhook (`webhookUrl`), sans clé secrète |
| `contact.js` | Validation, envoi JSON, affichage de la référence, erreurs |
| `patagonie.webp` | Image d’illustration |

## Brancher la page de contact
Dans `config.js`, mettez l'URL de production du webhook dans `webhookUrl`. Le webhook reçoit en JSON : `nom`, `email`, `prestation`, `langue` (cours de langue), `creneau`, `message`, et doit répondre `{"reference":"PF-…"}`.
Autorisez l'origine de votre site GitHub Pages dans les réglages CORS du webhook.

## Publier
Dépôt public → tous les fichiers à la racine → Settings → Pages → Deploy from a branch → main → /(root).
