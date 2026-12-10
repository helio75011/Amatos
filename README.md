# AMATOS · landing page

Landing page du test AMATOS (Challenge Lean Startup MyDigitalSchool 2026).
Next.js (App Router), TypeScript, Tailwind CSS. Pas de back-end : les formulaires sont gérés par Tally.

## Lancer en local

```bash
npm install
cp .env.example .env.local   # puis colle la vraie URL Tally dans .env.local
npm run dev                  # http://localhost:3000
```

Avant de mettre en ligne : `npm run build` doit passer sans erreur.

## Variable d'environnement

| Variable                | Exemple                     | Rôle                                         |
| ----------------------- | --------------------------- | -------------------------------------------- |
| `NEXT_PUBLIC_TALLY_URL` | `https://tally.so/r/XXXXXX` | Formulaire ouvert par tous les boutons       |

La valeur est intégrée au moment du build : après l'avoir changée sur Vercel, redéploie.

Chaque bouton ouvre le formulaire dans un nouvel onglet avec trois paramètres. Dans Tally, crée trois **champs cachés** (bloc « Hidden fields ») nommés exactement :

- `intent` : `louer` (« Je veux louer ou acheter »), `proposer` (« Je mets mon matériel en location ») ou `reserver` (« Je réserve ») ;
- `item` : l'identifiant de l'annonce réservée ;
- `src` : le canal d'arrivée (`promo`, `insta`, `bde`… ou `direct`).

Champs visibles à prévoir : prénom, e-mail, école, demande (ce sont ceux annoncés sur la page `/donnees`).

## Modifier les annonces

Tout est dans `data/annonces.ts` : une annonce = un bloc `{ … }` avec `id`, `titre`, `type` (`"Location"` ou `"Vente"`), `prix`, `unite` (`"/ jour"`, `"/ semestre"`, rien pour une vente), `lieu` et `image`.

- `id` : unique, sans espace ni accent. Il est envoyé à Tally (`item=…`).
- Photo : dépose le fichier dans `public/annonces/` (ex. `public/annonces/canon.jpg`) et écris `image: "/annonces/canon.jpg"`. Sans image, ou si le fichier est introuvable, l'image par défaut s'affiche.

L'offre de lancement et l'e-mail de contact sont dans `data/site.ts`.

## Déployer sur Vercel

Depuis ce dossier (`amatos-landing`) :

```bash
npx vercel link                                      # 1re fois : connexion et création du projet
npx vercel env add NEXT_PUBLIC_TALLY_URL production  # colle l'URL Tally quand elle est demandée
npx vercel --prod                                    # mise en ligne
```

Puis, dans le tableau de bord Vercel : onglet **Analytics** → **Enable**, sinon les visites ne sont pas comptées.

Si tu passes plutôt par un dépôt GitHub importé dans Vercel : ajoute la variable dans **Settings → Environment Variables**, et si le dépôt contient le dossier parent, choisis `amatos-landing` comme **Root Directory**.

## Liens à diffuser

Remplace `<ton-domaine>` par l'adresse donnée par Vercel :

- Promo : `https://<ton-domaine>.vercel.app/?src=promo`
- Instagram : `https://<ton-domaine>.vercel.app/?src=insta`
- BDE : `https://<ton-domaine>.vercel.app/?src=bde`

Le paramètre `src` est transmis au formulaire : chaque réponse Tally indique d'où vient la personne (`direct` sans paramètre). Tu peux créer d'autres canaux (`?src=whatsapp`, `?src=affiche`…) avec des lettres minuscules, des chiffres, `-` ou `_`.

Pour vérifier : ouvre un lien `?src=insta`, clique sur un bouton, et regarde que l'adresse du formulaire Tally contient `src=insta`.
