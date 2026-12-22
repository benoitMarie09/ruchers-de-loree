# Les Ruchers de l’Orée

Site de la miellerie, publié avec GitHub Pages sur
<https://www.lesruchersdeloree.fr> et modifiable avec Pages CMS.

## 1. Publication

Chaque modification poussée sur `main` est publiée automatiquement par
GitHub Pages (*Settings → Pages* : *Deploy from a branch*, branche
`main`, dossier `/ (root)`). Le nom de domaine est indiqué dans le
fichier `CNAME`.

## 2. Connecter Pages CMS

1. Aller sur <https://app.pagescms.org> et se connecter avec GitHub.
2. Autoriser l'accès au dépôt `ruchers-de-loree`, puis le sélectionner.
3. Le menu affiche :
   - **Produits** : un produit par entrée ;
   - **Page Accueil**, **Page Nos produits**, **Page Notre élevage**,
     **Page Contact** : les textes de chaque page ;
   - **Galerie photos** : les photos et leurs légendes.

Le logo affiché au-dessus du titre de l'accueil se dépose dans
**Page Accueil → Logo** (SVG ou PNG à fond transparent, carré). Laissé
vide, rien ne s'affiche.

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
| Ordre d'affichage | non | Voir ci-dessous |

Les produits sont triés par **Ordre d'affichage**, du plus petit nombre
au plus grand. Les produits sans ordre apparaissent en dernier. Numéroter
de 10 en 10 (10, 20, 30…) permet d'insérer un produit sans tout
renuméroter.

Le lien des boutons « Acheter en ligne » se règle une seule fois, dans
**Page Nos produits → Adresse de la boutique en ligne**.

## 4. Galerie photos

Dans **Galerie photos**, ajouter, retirer ou glisser les photos pour les
réordonner. La légende s'affiche sous la photo agrandie et sert de
description pour les lecteurs d'écran.

Les photos envoyées restent dans le dossier `images/` après leur retrait
de la galerie. On peut les supprimer depuis la bibliothèque de médias de
Pages CMS.

## 5. Préparer les images

GitHub Pages ne redimensionne pas les images. Pour un site rapide :

- largeur : **1600 px au maximum** ;
- format : **JPEG qualité 80 %** ;
- poids : **500 Ko au maximum** par image ;
- nom de fichier : sans espace ni accent (`miel-de-chataignier.jpg`).

Les vignettes des produits et de la galerie sont recadrées au centre.

## 6. Prévisualiser en local (facultatif)

Il faut Ruby et Bundler :

```bash
sudo apt install ruby-full ruby-bundler build-essential
```

Lancer le serveur depuis ce dossier :

```bash
scripts/serve.sh
```

Le site s'affiche à l'adresse <http://localhost:4000/> et se met à jour à
chaque modification.

Pour vérifier que la configuration de Pages CMS couvre tous les champs
du contenu (Node.js requis) :

```bash
npm test
```
