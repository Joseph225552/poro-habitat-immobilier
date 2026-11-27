# Mettre la démonstration en ligne sur Cloudflare Pages (gratuit)

Ce guide vous permet de publier la démonstration Poro Habitat à une adresse du type
**`https://poro-habitat-immobilier.vercel.app`**, sans rien payer et sans acheter de nom de domaine.
Comptez environ 15 minutes. Tout se fait dans un navigateur, depuis un ordinateur ou un téléphone.

> **Rien n’a été publié à ce jour.** La publication se fait uniquement quand vous suivez ces étapes.
> Le site restera marqué « Démonstration conceptuelle — site non officiel » et ne sera pas
> référencé sur Google (c’est voulu, et vérifié automatiquement à chaque publication).

## Ce qu’il faut savoir avant de commencer

- **Coût : 0 F CFA.** L’offre gratuite de Cloudflare Pages suffit largement (le site pèse environ 13 Mo).
  Cloudflare ne demande pas de carte bancaire pour cette offre. **Si une page vous demande un moyen de paiement,
  arrêtez-vous et prévenez-moi** : ce n’est pas nécessaire.
- **Le site n’a pas de serveur ni de base de données.** Le formulaire de contact est une démonstration :
  il n’envoie aucun message et ne collecte aucune donnée.
- **Avant de commencer**, les pull requests de la démonstration doivent être fusionnées dans la branche
  principale (`main`) sur GitHub. Sinon Cloudflare ne trouvera pas le dossier du site et la publication échouera.

## Étape 1 — Créer votre compte Cloudflare (si vous n’en avez pas)

1. Ouvrez <https://dash.cloudflare.com/sign-up>.
2. Entrez votre adresse e-mail et choisissez un mot de passe, puis cliquez sur **Sign up** (S’inscrire).
3. Ouvrez l’e-mail de confirmation envoyé par Cloudflare et cliquez sur le lien qu’il contient.
4. Si Cloudflare vous propose d’ajouter un domaine ou de choisir une offre, ignorez ces écrans
   (cliquez sur le logo Cloudflare en haut à gauche pour revenir au tableau de bord).

## Étape 2 — Créer le projet et connecter GitHub

1. Dans le menu de gauche du tableau de bord, cliquez sur **Workers & Pages**
   (sur téléphone, ouvrez d’abord le menu avec l’icône ☰ en haut à gauche).
   Si vous ne le voyez pas, il peut se trouver dans la rubrique **Compute** (ou **Build**).
2. Cliquez sur le bouton bleu **Create application** (Créer une application).
3. Cliquez sur l’onglet **Pages** (attention : pas « Workers »).
   Si l’onglet n’apparaît pas, cherchez en bas de page le lien *« Looking to deploy Pages? Get started »*.
4. Cliquez sur **Import an existing Git repository** (Importer un dépôt Git existant), puis **Get started**.
5. Cliquez sur **Connect GitHub** (Connecter GitHub). Une page GitHub s’ouvre :
   - connectez-vous à GitHub si on vous le demande ;
   - choisissez votre compte **Joseph225552** ;
   - cochez **Only select repositories** (Seulement certains dépôts), puis dans la liste
     **Select repositories**, choisissez **imprimerieTopNord** ;
   - cliquez sur **Install & Authorize** (Installer et autoriser).

   Vous revenez automatiquement sur Cloudflare. Cette autorisation permet seulement à Cloudflare de
   **lire** ce dépôt pour construire le site ; vous pourrez la retirer à tout moment dans GitHub
   (Settings → Applications).
6. Dans la liste des dépôts, cliquez sur **imprimerieTopNord**, puis sur **Begin setup** (Commencer la configuration).

## Étape 3 — Remplir les réglages (à copier exactement)

Sur la page **Set up builds and deployments**, remplissez les champs ainsi :

| Champ sur Cloudflare | Ce qu’il faut mettre |
| --- | --- |
| **Project name** (nom du projet) | `poro-habitat-demo` |
| **Production branch** (branche de production) | `main` |
| **Framework preset** | `None` (Aucun) |
| **Build command** (commande de construction) | `npm run build` |
| **Build output directory** (dossier de sortie) | `out` |

Ensuite, cliquez sur **Root directory (advanced)** pour déplier cette partie, et remplissez :

| Champ | Ce qu’il faut mettre |
| --- | --- |
| **Path** (chemin du dossier racine) | `poro-habitat` |

Ce dernier réglage est **indispensable** : le dépôt contient aussi le site de l’Imprimerie Top Nord,
et il faut indiquer à Cloudflare que la démonstration se trouve dans le dossier `poro-habitat`.

**Variables d’environnement : vous n’avez rien à ajouter.** La version de Node.js (22) est indiquée dans le
fichier `.node-version`, l’adresse `https://poro-habitat-immobilier.vercel.app` est déjà prévue dans le code,
et l’indexation Google est désactivée par défaut.

Cliquez enfin sur **Save and Deploy** (Enregistrer et déployer).

## Étape 4 — Attendre la publication et ouvrir le site

1. Cloudflare affiche le journal de construction. Attendez 2 à 4 minutes.
   La ligne **« ✓ Export prêt pour Cloudflare Pages »** indique que les vérifications automatiques ont réussi.
2. Quand **Success! Your project is deployed** (Succès) s’affiche, cliquez sur **Continue to project**.
3. Votre adresse s’affiche en haut de la page, par exemple **`https://poro-habitat-immobilier.vercel.app`**.
   Cliquez dessus. La première ouverture peut prendre une minute le temps que l’adresse soit active.
4. Vérifiez sur votre téléphone : la bande « Démonstration conceptuelle — site non officiel » doit être visible.

**Si l’adresse obtenue est différente** (par exemple `poro-habitat-demo-abc.pages.dev`, quand le nom est déjà pris) :
le site fonctionne quand même. Pour que les liens de partage pointent vers la bonne adresse, allez dans
**Settings → Variables and Secrets → Add**, créez la variable `NEXT_PUBLIC_SITE_URL` avec votre adresse exacte
(avec `https://`, sans `/` à la fin), enregistrez, puis dans **Deployments** cliquez sur **⋯ → Retry deployment**.

## Étape 5 — Deux réglages conseillés (2 minutes)

Dans votre projet Cloudflare, onglet **Settings** puis **Build** :

1. **Build watch paths** (chemins surveillés) → **Edit** → dans *Include paths*, mettez `poro-habitat/*` → **Save**.
   Ainsi, une modification du site de l’Imprimerie ne relance pas inutilement la démonstration.
2. **Branch control** (contrôle des branches) → **Edit** → *Preview branch* : choisissez **None** → **Save**.
   Ainsi, seule la branche `main` est publiée : les brouillons de travail ne créent pas d’adresses supplémentaires.

## Ensuite : comment le site se met à jour

Chaque fois qu’une modification est fusionnée dans `main` sur GitHub, Cloudflare reconstruit et republie
le site automatiquement, en 2 à 4 minutes. Si une vérification échoue, la publication est annulée et
**l’ancienne version reste en ligne**. Vous pouvez aussi revenir à une version précédente :
**Deployments → ⋯ à côté d’une ancienne version → Rollback to this deployment**.

Pour retirer la démonstration d’Internet : **Settings → (tout en bas) Delete project**.

## En cas de problème

| Ce que vous voyez | Ce qu’il faut faire |
| --- | --- |
| Le journal dit `No such file or directory` ou `Could not find a package.json` | Le réglage **Root directory** n’est pas `poro-habitat`, ou les pull requests ne sont pas encore fusionnées dans `main`. Corrigez dans **Settings → Build → Build configuration**, puis **Retry deployment**. |
| Le journal dit `Output directory "out" not found` | Le **Build output directory** doit être exactement `out` et la commande `npm run build`. |
| Le journal se termine par `✗ Export non publiable` | Une vérification de sécurité a bloqué la publication. Copiez-moi les lignes qui suivent, je corrige. |
| Cloudflare demande une carte bancaire | Ne la donnez pas. L’offre gratuite suffit ; prévenez-moi. |
| L’adresse affiche une erreur juste après la publication | Attendez 1 à 2 minutes et rechargez la page. |

Pour toute autre erreur, faites une capture d’écran du journal de construction et envoyez-la-moi.

---

## Annexe technique (pour un développeur)

- Export statique Next.js (`output: 'export'`) dans `out/`, aucun runtime serveur ni Pages Functions.
- `public/_headers` : en-têtes de sécurité (CSP stricte, `X-Frame-Options`, `X-Robots-Tag: noindex`) et cache long des fichiers `/_next/static/*`.
- `npm run build` lance ensuite `scripts/check-export.mjs` (`postbuild`) : pages et fichiers requis présents,
  mention de démonstration sur l’accueil, `noindex` actif tant que `NEXT_PUBLIC_ALLOW_INDEXING` ≠ `true`,
  aucun fichier au-delà de 25 Mio, moins de 20 000 fichiers (limites Cloudflare Pages).
- Aperçu local fidèle à Cloudflare : `npm run build && npx wrangler pages dev out` (routage, `_headers`, 404).
- Envoi direct sans GitHub (alternative) : `npm run build && npx wrangler pages deploy out --project-name poro-habitat-demo`.

### Avant une mise en ligne officielle (après accord de l’entreprise et du fondateur)

1. Confirmer le numéro dans `src/config/business.ts` puis passer `contactVerified` à `true`.
2. Remplacer les biens, visuels et textes de démonstration par les contenus réels.
3. Retirer les mentions de démonstration (`DemoBar`, `demoNotice`, `DemoTag`).
4. Autoriser l’indexation : `NEXT_PUBLIC_ALLOW_INDEXING=true` **et** supprimer la ligne
   `X-Robots-Tag` de `public/_headers`.
5. Brancher le formulaire de contact sur un service d’envoi choisi par l’entreprise (non inclus).
6. Hébergement officiel et nom de domaine : à valider (coûts récurrents) avec le fondateur.

## Option Vercel (depuis l’ordinateur, sans jeton ni ligne de commande)

Le dossier contient un `vercel.json` (en-têtes de sécurité, `noindex`). Le site Poro Habitat doit être un
**projet Vercel distinct** de celui de l’Imprimerie Top Nord. Prérequis : le dossier `poro-habitat` doit être
présent sur la branche principale (`main`) du dépôt.

1. <https://vercel.com/new> → **Import** du dépôt `imprimerieTopNord`.
2. **Project Name** : `poro-habitat-immobilier`.
3. **Root Directory** : cliquer sur « Edit » et choisir **`poro-habitat`** (étape indispensable).
4. **Framework Preset** : Next.js (détecté automatiquement). Ne rien changer aux commandes.
5. **Environment Variables** : `NEXT_PUBLIC_SITE_URL` = `https://poro-habitat-immobilier.vercel.app`
   et `NEXT_PUBLIC_ALLOW_INDEXING` = `false`.
6. **Deploy**. L’adresse publique s’affiche à la fin (ex. `https://poro-habitat-immobilier.vercel.app`).

## Publication réalisée

La démonstration est publiée sur Vercel : **<https://poro-habitat-immobilier.vercel.app/>**
(projet Vercel distinct, dépôt GitHub `poro-habitat-immobilier`, branche `main` : chaque envoi sur `main`
republie automatiquement le site).
