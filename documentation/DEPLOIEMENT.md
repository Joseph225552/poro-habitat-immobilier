# Publier la démonstration sur Cloudflare Pages

Le site est un **export statique** (HTML, CSS, JS, images) : aucun serveur, aucune base de données,
aucun abonnement. L’offre gratuite de Cloudflare Pages suffit. **Aucun nom de domaine n’est nécessaire**
(une adresse `*.pages.dev` est fournie gratuitement).

> Rien n’a été publié à ce jour. Les étapes ci-dessous sont à suivre lorsque la démonstration est validée.

## Option A — depuis GitHub (recommandée, fonctionne aussi depuis un téléphone)

1. Se connecter sur <https://dash.cloudflare.com> (compte gratuit).
2. **Workers & Pages → Créer → Pages → Connecter à Git**, choisir le dépôt.
3. Paramètres de build :
   - **Framework preset** : `None` (ou `Next.js (Static HTML Export)`)
   - **Root directory** : `poro-habitat`
   - **Build command** : `npm run build`
   - **Build output directory** : `out`
   - **Variables d’environnement** :
     - `NODE_VERSION` = `22`
     - `NEXT_PUBLIC_SITE_URL` = l’adresse attribuée (ex. `https://poro-habitat-demo.pages.dev`)
     - `NEXT_PUBLIC_ALLOW_INDEXING` = `false` (laisser ainsi tant que le site n’est pas officiel)
4. **Enregistrer et déployer**. Chaque nouveau commit redéploie automatiquement.

## Option B — envoi direct du dossier (ordinateur)

```bash
cd poro-habitat
npm install && npm run build
npx wrangler pages deploy out --project-name poro-habitat-demo
```

## Avant une mise en ligne officielle

1. Confirmer le numéro dans `src/config/business.ts` puis passer `contactVerified` à `true`.
2. Remplacer les biens, visuels et textes de démonstration par les contenus réels.
3. Retirer les mentions de démonstration (`DemoBar`, `demoNotice`, `DemoTag`).
4. Autoriser l’indexation : `NEXT_PUBLIC_ALLOW_INDEXING=true` **et** supprimer la ligne
   `X-Robots-Tag` de `public/_headers`.
5. Brancher le formulaire de contact sur un service d’envoi choisi par l’entreprise (non inclus).
