# Refonte « Vipérine » Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Appliquer au site Jekyll l'identité « Vipérine » validée en maquette, sur toutes les pages, avec les nouveaux champs Pages CMS de l'accueil.

**Architecture:** Jekyll publié par GitHub Pages, contenu dans `_data/` et `_produits/`, édité par Pages CMS (`.pages.yml`). Gabarit unique `_layouts/defaut.html`. La feuille `css/style.css` est réécrite ; polices hébergées dans `assets/fonts/`.

**Tech Stack:** Jekyll (gem `github-pages`), Liquid, CSS, tests `node --test` sur `_site/` (`npm test` construit puis teste).

**Spec:** `docs/superpowers/specs/2026-12-22-refonte-viperine-design.md`. Maquette de référence : `.superpowers/brainstorm/9917-1797954687/content/viperine-accueil.html` (non versionnée).

## Global Constraints

- Couleurs : `--papier: #f9f8f6`, `--encre: #2c2f45`, `--encre-douce: #5d6075`, `--viperine: #5b5f99`, `--viperine-fonce: #43467a`, `--miel: #e1a63f`, `--miel-clair: #f6e7c4`, `--miel-fonce: #8a5f12`, `--sauge: #6e8a58`, `--trait: #e7e4dc`.
- Polices : Fraunces (titres), Inter (texte), Caveat (manuscrit), servies depuis `assets/fonts/*.woff2`, aucun appel externe.
- Toute valeur venant du CMS passe par `| escape` (et `| newline_to_br` pour les champs `text`).
- Aucun texte inventé de la maquette n'est repris ; seuls les textes de `_data/` et `_produits/`.
- Pas de styles en ligne dans les pages ; pas de classe CSS orpheline laissée dans `style.css`.
- Adresses des pages inchangées (`/`, `/products.html`, `/elevage.html`, `/gallery.html`, `/contact.html`).
- Commits atomiques, messages Conventional Commits en anglais, sans trailer `Co-Authored-By`.

## Review Focus

- Champ CMS vide (récit sans photo, phrase manuscrite vide, téléphone vide) : la section ou la ligne disparaît, pas de balise vide ni d'image cassée. Test : accueil sans `recit_image` (Task 3), pied de page sans téléphone (Task 2).
- Aucun produit coché « À la une » : la section « Nos miels » de l'accueil n'apparaît pas (Task 3).
- Plus de 3 produits à la une : seuls les 3 premiers par `ordre` (Task 3).
- Galerie de moins de 4 photos : la bande affiche ce qu'il y a (Task 3, couvert par `limit`).
- Téléphone (≤ 600 px) : menu et grilles passent sur une colonne ; vérification visuelle en Task 5.

---

### Task 1: Polices et socle de la feuille de style

**Files:**
- Create: `assets/fonts/fraunces.woff2`, `assets/fonts/inter.woff2`, `assets/fonts/caveat.woff2`, `assets/fonts/OFL.txt`
- Modify: `css/style.css` (réécriture complète du début : `@font-face`, `:root`, base, typographie, boutons, pastilles)
- Test: `tests/theme.test.js`

Sources (Fontsource, sous-ensemble latin, graisse variable) : `https://cdn.jsdelivr.net/fontsource/fonts/<nom>:vf@latest/latin-wght-normal.woff2`.

- [ ] **Step 1: Test** `tests/theme.test.js` : `la feuille déclare la palette Vipérine` (lit `css/style.css`, vérifie chaque variable des Global Constraints) et `les polices sont publiées` (`_site/assets/fonts/{fraunces,inter,caveat}.woff2` commencent par `wOF2`).
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Télécharger les polices, écrire `@font-face` (`font-display: swap`), `:root` avec les variables et `--police-titres`, `--police-texte`, `--police-manuscrite`, `--rayon`, `--largeur-max: 1120px`, base (`body`, liens, `h1`–`h3`), classes utilitaires `.manuscrit`, `.surtitre`, `.btn`, `.btn--plein`, `.btn--contour`, `.lien`, `.tag`, `.conteneur`. Les anciennes règles restent pour l'instant sous ce socle.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat(ui): add viperine palette and fonts`.

### Task 2: En-tête et pied de page

**Files:**
- Modify: `_layouts/defaut.html`, `css/style.css` (en-tête, menu, pied de page ; supprimer `header`, `.navbar*`, `.footer` anciens)
- Test: `tests/partage.test.js` (adapter le test des droits), `tests/gabarit.test.js`

**Interfaces:** Produces les classes `.entete`, `.entete__nom`, `.entete__nav`, `.pied`.

- [ ] **Step 1: Tests** `tests/gabarit.test.js` : `l'en-tête affiche le nom en manuscrit` (`<a class="entete__nom" href="/">Les Ruchers de l’Orée</a>`), `la page active est marquée` (`aria-current="page"` sur `/products.html` dans `products.html`), `le pied de page reprend les coordonnées` (contient `contact@lesruchersdeloree.fr`, `123 Route des Abeilles`, lien `https://commande.kuupanda.com/producteur/7842/pro`), `une coordonnée vide n'est pas affichée` (construire avec un `_data/contact.yml` sans téléphone n'est pas pratique : tester que le gabarit entoure chaque coordonnée d'un `{% if %}` en lisant `_layouts/defaut.html`).
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** En-tête : nom en Caveat violet à gauche, menu à droite, page active soulignée `--miel`. Pied : fond `--viperine-fonce`, trois colonnes (nom + phrase `site.data.accueil.sous_titre` ; « Nous trouver » : adresse, téléphone, e-mail de `site.data.contact` ; « Commander » : boutique `site.data.produits.boutique`, lien contact), ligne des droits inchangée. ≤ 600 px : menu sur deux lignes centré, colonnes empilées.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat(ui): restyle header and footer`.

### Task 3: Accueil

**Files:**
- Modify: `index.html`, `_data/accueil.yml`, `_data/galerie.yml`, `.pages.yml`, `_produits/*.md` (champ `une`), `css/style.css` (supprimer `.hero*`, `.logo`, `.presentation*`, `#scroll-to-products`)
- Create: `images/bandeau.jpg` (haut de l'étiquette Causse : `magick images/miel-causses.jpg -crop 1150x318+0+0 +repage -quality 85 images/bandeau.jpg`)
- Test: `tests/accueil.test.js`

**Interfaces:**
- `_data/accueil.yml` : clés `logo`, `description`, `image_partage`, `bandeau` (image), `manuscrit` (« bienvenue à l’orée… »), `titre`, `sous_titre`, `introduction`, `recit_surtitre`, `recit_titre` (ex-`presentation_titre`), `recit_texte` (liste, ex-`presentation`), `recit_image` (ex-`image`), `recit_legende` (ex-`image_legende`). Supprimer `presentation_titre`, `presentation`, `image`, `image_legende`.
- Produit : booléen `une` (label « À la une »). Cocher Causse de Blandas, Fleurs sauvages, Printemps.
- `_data/galerie.yml` : ajouter `/images/homepage.jpg` en tête (photo des apiculteurs, sinon orpheline).

- [ ] **Step 1: Tests** `tests/accueil.test.js` : `la bannière est l'étiquette` (`src="/images/bandeau.jpg"`), `l'accroche` (h1 = `titre`, `.manuscrit` = `manuscrit`, deux liens `/products.html` et `/elevage.html`), `le récit` (image `recit_image`, titre `recit_titre`, chaque paragraphe), `les miels à la une` (exactement 3 `<article class="carte">`, dans l'ordre Causse, Sauvages, Printemps), `la vie au rucher` (exactement 4 images, la première `/images/homepage.jpg`), `récit sans photo` (le gabarit conditionne l'`<img>` du récit : lire `index.html`, `{% if d.recit_image` présent).
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Données, `.pages.yml` (nouveaux champs avec labels français, suppression des anciens), gabarit selon la maquette (`site.produits | where: "une", true | sort: "ordre", "last"`, `limit: 3` ; `site.data.galerie.photos limit: 4`). Section « Nos miels » entourée d'un `{% if %}` sur la liste. Les cartes produits sont dans `_includes/carte-produit.html` (réutilisée en Task 4). Photo du récit en forme organique, empilée sous 800 px.
- [ ] **Step 4:** `npm test` → PASS (dont `pages-cms.test.js`).
- [ ] **Step 5:** Commits séparés : `feat(ui): add featured flag to products` (champ `une` + CMS), `feat(ui): restyle home page` (reste).

### Task 4: Page Nos produits

**Files:**
- Modify: `products.html`, `css/style.css` (supprimer `.products-*`, `.product-*`, `.filter-*`, `.contact-btn*`)
- Test: `tests/produits.test.js`

**Interfaces:** Consumes `_includes/carte-produit.html` (paramètre `produit`) de la Task 3.

- [ ] **Step 1: Tests** : 8 `<article class="carte"`, chacun avec `data-category`, 4 boutons de filtre, aucun attribut `style="` dans `products.html`, encadré « Comment commander ? » avec les textes `achat_en_ligne` et `contact_direct`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** En-tête de page (`.manuscrit` + `h1` + intro), filtres en pastilles (`.tag` active = `--viperine`), grille 3 colonnes des cartes, encadré de commande en deux colonnes sur fond blanc. Garder le script de filtrage, adapté aux nouvelles classes.
- [ ] **Step 4:** `npm test` → PASS ; vérifier un filtre dans le navigateur.
- [ ] **Step 5:** Commit `feat(ui): restyle products page`.

### Task 5: Élevage, galerie, contact, nettoyage et guide

**Files:**
- Modify: `elevage.html`, `gallery.html`, `contact.html`, `css/style.css` (supprimer `.elevage-*`, `.section-*`, `.values-list`, `.method-*`, `.gallery*` anciens, `.contact-info`, toute règle orpheline), `README.md` (section 7 « Modifier le thème », champs de l'accueil, « À la une »)
- Delete: `images/ruchers.jpg` (plus utilisée une fois l'en-tête d'élevage refait)
- Test: `tests/pages.test.js`

- [ ] **Step 1: Tests** : aucune page publiée ne contient `style="` ; `elevage.html` a 4 valeurs et 6 méthodes ; `gallery.html` a autant d'images que `_data/galerie.yml` ; `contact.html` a un lien `mailto:` ; `css/style.css` ne contient plus `--primary-gold` ni `homepage.jpg`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Même en-tête de page sobre partout. Élevage : philosophie en texte large, valeurs en liste à puces abeille, méthodes en cartes. Galerie : grille carrée arrondie, visionneuse conservée. Contact : carte centrée, e-mail en `mailto:`. README mis à jour.
- [ ] **Step 4:** `npm test` → PASS ; contrôle visuel des 5 pages à 1280 px et 375 px.
- [ ] **Step 5:** Commits : `feat(ui): restyle breeding, gallery and contact pages`, `docs: describe viperine theme and home fields`.
