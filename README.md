# Les Ruchers de l’Orée

Site de la miellerie, publié avec GitHub Pages sur
<https://benoitmarie09.github.io/ruchers-de-loree/> et modifiable avec
Pages CMS.

## 1. Publication

Chaque modification poussée sur `main` est publiée automatiquement par
GitHub Pages (*Settings → Pages* : *Deploy from a branch*, branche
`main`, dossier `/ (root)`).

Le site est servi dans le sous-dossier `/ruchers-de-loree/`, indiqué par
`baseurl` dans `_config.yml`. Pour passer plus tard sur un nom de
domaine propre, ajouter un fichier `CNAME` contenant ce domaine, mettre
`baseurl` à `""` et `url` à l'adresse du domaine.

### Aperçu des liens (Facebook, e-mail, messageries)

Quand un lien vers le site est partagé, Facebook et les messageries
affichent un aperçu : image, titre et description.

- **Titre** : « Les Ruchers de l’Orée », suivi du nom de la page.
- **Description** : *Page Accueil → Description du site*. La page
  « Notre élevage » a sa propre description, dans `elevage.html`.
- **Image** : `images/partage.jpg` par défaut. Elle se remplace dans
  *Page Accueil → Image d'aperçu des liens* (JPEG ou PNG de
  1200 × 630 px).

L'aperçu ne fonctionne qu'une fois le site en ligne. Facebook garde les
aperçus en mémoire quelques jours ; après une modification, l'outil
<https://developers.facebook.com/tools/debug/> permet de forcer la mise
à jour.

### Icône d'onglet

L'icône affichée dans l'onglet du navigateur est `favicon.svg` (et
`favicon-32.png` pour les navigateurs qui ne lisent pas le SVG), à la
racine du projet. `apple-touch-icon.png` (180 × 180 px) sert quand le
site est ajouté à l'écran d'accueil d'un téléphone. Pour les changer,
remplacer ces trois fichiers sur GitHub en gardant les mêmes noms. Si
la miellerie a un logo, le décliner pour ces icônes.

## 2. Connecter Pages CMS

1. Aller sur <https://app.pagescms.org> et se connecter avec GitHub.
2. Autoriser l'accès au dépôt `ruchers-de-loree`, puis le sélectionner.
3. Le menu affiche :
   - **Produits** : un produit par entrée ;
   - **Page Accueil**, **Page Nos produits**, **Page Notre élevage**,
     **Page Contact** : les textes de chaque page ;
   - **Galerie photos** : les photos et leurs légendes.

### Page Accueil

De haut en bas, l'accueil affiche :

- la **bannière** : l'illustration de l'étiquette Causse de Blandas
  (`images/bandeau.jpg`), dont le bas s'efface dans le fond. Elle se
  remplace dans *Bannière* (environ 1150 × 320 px) ;
- l'**accroche** : *Phrase manuscrite*, *Titre*, *Introduction* ;
- le **récit** : *Surtitre*, *Titre*, *Texte* (un paragraphe par
  élément) et *Photo du récit*. Sans photo, le texte est centré ;
- **Nos miels** : les produits cochés « À la une » (voir plus bas) ;
- **La vie au rucher** : les 4 premières photos de la galerie.

Le **logo**, facultatif, s'affiche à gauche du nom dans l'en-tête
(*Page Accueil → Logo*, SVG ou PNG à fond transparent, carré).

Le pied de page reprend la *Description du site*, l'adresse, le
téléphone et l'e-mail de **Page Contact** (une ligne vide n'est pas
affichée) et le lien de la boutique en ligne.

Chaque enregistrement dans Pages CMS crée un commit sur GitHub. Le site
est republié quelques minutes plus tard.

## 3. Gérer les produits

| Champ | Obligatoire | Remarque |
|---|---|---|
| Nom du produit | oui | Sert aussi de nom de fichier |
| Catégorie | oui | Miel, Produit de la ruche ou Produit transformé. Les miels apparaissent aussi dans le filtre « Produit de la ruche » |
| Photo | oui | Recadrée automatiquement dans la carte |
| Description | non | Les retours à la ligne sont conservés |
| Étiquettes | non | Contenances, saison, goût… une par ligne |
| À la une | non | Affiché sur l'accueil, dans « Nos miels » |
| Ordre d'affichage | non | Voir ci-dessous |

Les produits sont triés par **Ordre d'affichage**, du plus petit nombre
au plus grand. Les produits sans ordre apparaissent en dernier. Numéroter
de 10 en 10 (10, 20, 30…) permet d'insérer un produit sans tout
renuméroter.

L'accueil montre au plus **3 produits à la une**, dans l'ordre
d'affichage. Sans produit coché, la section disparaît.

Le lien des boutons « Acheter en ligne » se règle une seule fois, dans
**Page Nos produits → Adresse de la boutique en ligne**.

## 4. Galerie photos

Dans **Galerie photos**, ajouter, retirer ou glisser les photos pour les
réordonner. La légende s'affiche sous la photo agrandie et sert de
description pour les lecteurs d'écran.

Les photos envoyées restent dans le dossier `images/` après leur retrait
de la galerie. On peut les supprimer depuis la bibliothèque de médias de
Pages CMS.

## 5. Remplacer les textes provisoires

Le site contient encore des textes factices (« Lorem ipsum… »,
« aspernatur aut odit… »). Les remplacer dans :

- **Page Accueil** : introduction et texte du récit ;
- **Page Nos produits** : sous-titre, introduction, textes « Achat en
  ligne » et « Contact direct » ;
- **Page Notre élevage** : introduction, philosophie, valeurs et
  méthodes ;
- **Produits** : la description de chaque produit ;
- **Galerie photos** : la légende de chaque photo ;
- **Page Contact** : téléphone et adresse (repris en pied de page).

## 6. Préparer les images

GitHub Pages ne redimensionne pas les images. Pour un site rapide :

- largeur : **1600 px au maximum** ;
- format : **JPEG qualité 80 %** ;
- poids : **500 Ko au maximum** par image ;
- nom de fichier : sans espace ni accent (`miel-de-chataignier.jpg`).

Les vignettes des produits et de la galerie sont recadrées au centre.

### Protéger les photos contre l'entraînement d'IA

Aucune mesure n'empêche totalement la copie d'une image publiée. Une
protection est en place, une seconde reste à ajouter :

1. **La balise `noai`**, présente sur toutes les pages. Elle demande aux
   robots de ne pas utiliser le contenu pour entraîner des IA. Seuls
   certains robots la respectent.
2. **Un fichier `robots.txt`**. GitHub Pages ne le lit qu'à la racine du
   domaine, donc pas depuis ce dépôt. Pour l'ajouter, créer sur GitHub
   un second dépôt public nommé exactement `benoitMarie09.github.io`,
   activer Pages dessus comme pour celui-ci, et y déposer un fichier
   `robots.txt` contenant :

   ```text
   User-agent: GPTBot
   User-agent: ChatGPT-User
   User-agent: CCBot
   User-agent: Google-Extended
   User-agent: ClaudeBot
   User-agent: anthropic-ai
   User-agent: PerplexityBot
   User-agent: Bytespider
   User-agent: Applebot-Extended
   User-agent: meta-externalagent
   Disallow: /
   ```

   Ce fichier vaut pour tous les sites publiés sous
   `benoitmarie09.github.io`, dont le portfolio. Les moteurs de recherche
   classiques (Google, Bing) continuent d'indexer le site. La liste des
   robots évolue : la vérifier de temps en temps.

Le pied de page indique « Tous droits réservés ».

## 7. Modifier le thème

L'apparence est réglée dans `css/style.css`. Ses couleurs viennent de
l'étiquette Causse de Blandas. Les couleurs, polices et arrondis sont des
variables, en haut du fichier :

| Variable | Rôle |
|---|---|
| `--papier` | Fond des pages (blanc cassé du papier de l'étiquette) |
| `--encre` | Texte principal et titres |
| `--encre-douce` | Texte secondaire |
| `--viperine` | Bleu-violet des fleurs de vipérine : boutons, liens, touches manuscrites |
| `--viperine-fonce` | Pied de page, boutons au survol |
| `--miel` | Jaune miel : soulignés du menu, bordures des méthodes |
| `--miel-clair`, `--miel-fonce` | Fond et texte des pastilles |
| `--sauge` | Vert sauge : petits titres en capitales |
| `--trait` | Bordures fines |
| `--police-titres` | Fraunces, pour les titres |
| `--police-texte` | Inter, pour le texte |
| `--police-manuscrite` | Caveat, pour les touches écrites à la main |
| `--rayon` | Arrondi des cartes |
| `--largeur-max` | Largeur maximale du contenu |

Une couleur s'écrit au format hexadécimal, par exemple `#5b5f99`.

Les polices sont hébergées dans `assets/fonts/` (licence libre, voir
`assets/fonts/OFL.txt`), sans appel à un service extérieur. Pour en
changer, déposer un fichier `.woff2` dans ce dossier, adapter le bloc
`@font-face` correspondant en haut de `css/style.css`, et le test
`tests/theme.test.js`.

Garder un contraste suffisant entre le texte et le fond. Un vérificateur
en ligne comme <https://webaim.org/resources/contrastchecker/> permet de
contrôler un couple de couleurs. Viser au moins 4,5.

Le fichier se modifie directement sur GitHub : ouvrir le fichier,
cliquer sur le crayon, puis **Commit changes**.

## 8. Prévisualiser en local (facultatif)

Il faut Ruby et Bundler :

```bash
sudo apt install ruby-full ruby-bundler build-essential
```

Lancer le serveur depuis ce dossier :

```bash
scripts/serve.sh
```

Le site s'affiche à l'adresse <http://localhost:4000/ruchers-de-loree/> et se met à jour à
chaque modification.

Pour lancer les tests (Node.js requis). Ils vérifient notamment que la
configuration de Pages CMS couvre tous les champs du contenu, et les
balises d'aperçu des liens :

```bash
npm test
```
