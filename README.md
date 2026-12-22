# Les Ruchers de l’Orée

Site de la miellerie, publié avec GitHub Pages sur
<https://www.lesruchersdeloree.fr> et modifiable avec Pages CMS.

## 1. Publication

Chaque modification poussée sur `main` est publiée automatiquement par
GitHub Pages (*Settings → Pages* : *Deploy from a branch*, branche
`main`, dossier `/ (root)`). Le nom de domaine est indiqué dans le
fichier `CNAME`.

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

## 5. Remplacer les textes provisoires

Le site contient encore des textes factices (« Lorem ipsum… »,
« aspernatur aut odit… »). Les remplacer dans :

- **Page Accueil** : introduction et présentation ;
- **Page Nos produits** : sous-titre, introduction, textes « Achat en
  ligne » et « Contact direct » ;
- **Page Notre élevage** : introduction, philosophie, valeurs et
  méthodes ;
- **Produits** : la description de chaque produit ;
- **Galerie photos** : la légende de chaque photo ;
- **Page Contact** : téléphone et adresse.

## 6. Préparer les images

GitHub Pages ne redimensionne pas les images. Pour un site rapide :

- largeur : **1600 px au maximum** ;
- format : **JPEG qualité 80 %** ;
- poids : **500 Ko au maximum** par image ;
- nom de fichier : sans espace ni accent (`miel-de-chataignier.jpg`).

Les vignettes des produits et de la galerie sont recadrées au centre.

### Protéger les photos contre l'entraînement d'IA

Aucune mesure n'empêche totalement la copie d'une image publiée. Deux
protections sont en place :

1. **La balise `noai`**, présente sur toutes les pages. Elle demande aux
   robots de ne pas utiliser le contenu pour entraîner des IA. Seuls
   certains robots la respectent.
2. **Le fichier `robots.txt`**, à la racine du projet. Il interdit le
   site aux principaux robots d'IA (GPTBot, ClaudeBot, CCBot…). Les
   moteurs de recherche classiques (Google, Bing) continuent d'indexer
   le site. La liste des robots évolue : la vérifier de temps en temps.

Le pied de page indique « Tous droits réservés ».

## 7. Modifier le thème

L'apparence est réglée dans `css/style.css`. Les principales couleurs,
polices et arrondis sont des variables, en haut du fichier :

| Variable | Rôle |
|---|---|
| `--primary-gold` | Doré : boutons, titres de section, accents |
| `--secondary-gold` | Doré foncé : dégradés des boutons |
| `--accent-honey` | Miel clair : fonds des encadrés et étiquettes |
| `--dark-brown` | Brun foncé : texte principal, titres |
| `--medium-brown` | Brun moyen : sous-titres, pied de page |
| `--light-cream` | Crème : fond de la présentation de l'accueil |
| `--warm-white` | Blanc chaud : fond des pages |
| `--shadow-color`, `--shadow-hover` | Ombres des cartes, au repos et au survol |
| `--font-primary` | Police du texte et des titres |
| `--font-secondary` | Police des boutons |
| `--radius-sm`, `--radius-md`, `--radius-lg` | Arrondis, du plus petit au plus grand |

Une couleur s'écrit au format hexadécimal, par exemple `#b8956a`.
Certaines couleurs sont encore écrites directement dans les règles
(vert des boutons d'achat, fonds transparents) : les chercher dans le
fichier pour les changer.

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

Le site s'affiche à l'adresse <http://localhost:4000/> et se met à jour à
chaque modification.

Pour lancer les tests (Node.js requis). Ils vérifient notamment que la
configuration de Pages CMS couvre tous les champs du contenu, et les
balises d'aperçu des liens :

```bash
npm test
```
