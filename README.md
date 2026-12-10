# AMATOS · landing page

Landing page du test AMATOS (Challenge Lean Startup MyDigitalSchool 2026), d'après la maquette Figma « Maquette Amatos ».
Next.js (App Router), TypeScript, Tailwind CSS. Pas de back-end : les formulaires sont gérés par Tally.

## Lancer en local

```bash
npm install
cp .env.example .env.local   # puis colle la vraie URL Tally dans .env.local
npm run dev                  # http://localhost:3000
```

Avant de mettre en ligne : `npm run build` doit passer sans erreur.

## Variable d'environnement

| Variable                | Exemple                     | Rôle                                   |
| ----------------------- | --------------------------- | -------------------------------------- |
| `NEXT_PUBLIC_TALLY_URL` | `https://tally.so/r/XXXXXX` | Formulaire ouvert par tous les boutons |

La valeur est intégrée au moment du build : après l'avoir changée sur Vercel, redéploie.

## Le formulaire Tally

Tous les boutons, cartes et liens d'action ouvrent le même formulaire dans un nouvel onglet, avec des paramètres dans l'URL. Dans Tally, crée ces **champs cachés** (bloc « Hidden fields »), avec exactement ces noms :

| Champ       | Valeurs                                                                                                          |
| ----------- | ---------------------------------------------------------------------------------------------------------------- |
| `intent`    | `louer` (catégories, spécialités, « Voir tout », recherche, « Je suis étudiant »), `proposer` (« Déposer une annonce », « Je ne suis pas étudiant »), `reserver` (clic sur une annonce) |
| `item`      | identifiant de l'annonce cliquée (avec `reserver`)                                                               |
| `categorie` | catégorie ou spécialité cliquée : `medecine`, `audiovisuel`, `sciences-politiques`…                              |
| `profil`    | boutons sous le titre principal : `etudiant` ou `non-etudiant`                                                   |
| `recherche` | texte tapé dans « Rechercher un produit »                                                                        |
| `src`       | canal d'arrivée : `promo`, `insta`, `bde`… ou `direct`                                                           |

Champs visibles à prévoir : prénom, e-mail, école, demande (ce sont ceux annoncés sur la page `/donnees`).

## Modifier le contenu

- **Annonces** : `data/annonces.ts`. Une annonce = un bloc `{ … }` avec `id`, `titre`, `type` (`"Location"` ou `"Vente"`), `prix`, `unite` (`"/ mois"`, `"/ jour"`… rien pour une vente), `lieu`, `niveau` (facultatif), `image` et `cadrage` (facultatif).
  - `id` : unique, sans espace ni accent. Il est envoyé à Tally (`item=…`).
  - Photo : dépose le fichier dans `public/annonces/` (ex. `public/annonces/canon.jpg`) et écris `image: "/annonces/canon.jpg"`. Sans image, ou si le fichier est introuvable, l'image par défaut s'affiche.
  - `cadrage` : par défaut la photo remplit la carte (les bords peuvent être coupés). `cadrage: "contenir"` montre la photo entière : pratique pour un livre ou un objet sur fond blanc.
- **Catégories et spécialités** : `data/categories.ts` (menu sous l'en-tête, « De quel matos… », « Explore par spécialité »). Photos dans `public/categories/` et `public/specialites/`. Les valeurs `cadrage` (position, taille, `rotation`, `miroir`) reprennent exactement la maquette Figma : si tu changes une photo, supprime son `cadrage`.
- **Modes de retrait** (« Récupère près de chez toi… ») : tableau `modesDeRetrait` en haut de `app/page.tsx`, photos dans `public/retrait/`.
- **Réglages** : `data/site.ts` : e-mail de l'équipe, liens Instagram / TikTok / WhatsApp / Discord (un réseau sans lien n'est pas affiché), photo d'accueil (`public/accueil.jpg`, marquée « à remplacer » dans la maquette).
- **Logo** : `public/logo.png` (en-tête) et `public/logo-pied.png` (pied de page), exportés de la maquette.
- Pages annexes : `/donnees` (utilisation des données) et `/mentions-legales` (éditeur, hébergeur, conditions d'utilisation).

Pour ajouter une image dans le code, utilise `components/Img.tsx` (mêmes réglages que `<Image>` de Next.js) ou `components/Photo.tsx` (image qui remplit un cadre), plutôt que `<Image>` : ces composants s'affichent sans JavaScript, ce qui accélère le chargement sur mobile.

## Polices

La maquette utilise **Sofia Pro** (texte) et **Normalidad Wide** (titres), deux polices payantes. En attendant, le site utilise les polices libres les plus proches :

- texte : **Figtree** (Google Fonts, chargée par `next/font/google` dans `app/layout.tsx`) ;
- titres : **Mona Sans**, en largeur 125 % et graisse 600 : fichier `app/fonts/mona-sans-125-600-latin.woff2` (21 Ko), licence libre SIL OFL dans `app/fonts/OFL-Mona-Sans.txt`, à garder à côté du fichier.

Pour passer aux vraies polices (licence « web » nécessaire) : dépose leurs fichiers `.woff2` dans `app/fonts/`, puis remplace dans `app/layout.tsx` `Figtree(…)` et `localFont(…)` par `localFont({ src: "./fonts/…woff2", variable: "--font-texte" })` (texte) et `localFont({ src: "./fonts/…woff2", variable: "--font-titres" })` (titres). La graisse et l'interlettrage des titres se règlent dans `components/styles.ts` (et pour le grand titre, dans `app/page.tsx`).

## Images de la maquette

Les photos (produits, livres, photo d'accueil, modes de retrait) viennent de la maquette Figma. Avant une diffusion large, vérifiez que vous avez le droit de les utiliser, ou remplacez-les par vos propres photos.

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
