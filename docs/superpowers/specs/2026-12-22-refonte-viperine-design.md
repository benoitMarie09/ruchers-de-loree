# Refonte « Vipérine »

## Intention

Le site fait « vieillot, fait maison ». Il doit donner une image plus
professionnelle de la miellerie, tout en gardant, voire en renforçant,
son caractère : petite miellerie familiale, bio, un peu bohème, isolée
dans la montagne cévenole. Il sert à se faire connaître (le lien se
partage de bouche à oreille), à faire commander sur Kuupanda et à faire
découvrir la façon de travailler. Pas de travail de référencement.

## Objectifs et limites

- Objectif : une identité visuelle tirée des étiquettes peintes, propre
  et cohérente sur toutes les pages, lisible sur téléphone.
- Hors périmètre : référencement, nouvelles pages, boutique intégrée.
- À éviter : un site générique de « miel premium » qui perd le côté
  artisanal ; des affirmations sur les pratiques d'élevage que les
  apiculteurs n'ont pas écrites.

## Approches considérées

Trois directions ont été montrées en maquette : A « Carnet de montagne »
(sobre, éditorial), B « Aquarelle » (dans l'esprit des étiquettes),
C « Terre & ruche » (sombre, atelier). **B a été choisie**, avec
l'étiquette Causse de Blandas en bannière et la palette **Vipérine**,
tirée de cette étiquette. Côté technique, une seule voie sensée :
garder Jekyll et Pages CMS, réécrire la feuille de style et adapter les
gabarits.

## Ce qui a été décidé (maquette validée)

- Fond blanc cassé `#f9f8f6` (le papier de l'étiquette), texte encre
  `#2c2f45`, bleu-violet vipérine `#5b5f99` (boutons, touche
  manuscrite), violet foncé `#43467a` (pied de page), jaune miel
  `#e1a63f` (soulignés), pastilles miel clair `#f6e7c4` / `#8a5f12`,
  vert sauge `#56703f` (surtitres ; `#6e8a58` de l'étiquette, assombri pour la lisibilité).
- Polices : Fraunces (titres), Inter (texte), Caveat (touches
  manuscrites, nom dans l'en-tête).
- Bannière : le haut de l'étiquette Causse de Blandas (nom de la
  miellerie et fleurs), sans le nom du miel, fondue en bas dans le fond.
- Accueil, de haut en bas : en-tête, bannière, accroche (phrase
  manuscrite, titre, introduction, deux boutons), récit (photo détourée
  en forme organique, surtitre, titre, texte, lien vers l'élevage),
  « Nos miels » (cartes), « La vie au rucher » (4 photos), pied de page
  violet (nom, lieu, liens de commande et de contact, droits).
- Boutons arrondis, cartes à coins arrondis, menu avec la page active
  soulignée de jaune.

## Choix laissés au constructeur (proposés)

- **Polices hébergées dans le dépôt** (`assets/fonts/`, `.woff2`), comme
  dans le portfolio, sans appel à Google.
- **Feuille de style réécrite** en entier avec des variables en français
  (`--papier`, `--encre`, `--viperine`…), en supprimant les styles en
  ligne de `products.html` et `elevage.html`. Le README (section thème)
  suit.
- **Nouveaux champs Pages CMS** :
  - *Page Accueil* : bannière (image), phrase manuscrite, récit
    (surtitre, titre, texte, photo). Les anciens champs « présentation »
    deviennent le texte du récit.
  - *Produits* : case « À la une » ; l'accueil affiche les produits
    cochés (3 au maximum), dans l'ordre d'affichage.
  - La bande « La vie au rucher » reprend les 4 premières photos de la
    galerie.
- **Autres pages** restylées sur le même modèle : en-tête de page sobre
  (phrase manuscrite et titre), sans grande image de fond. Les cartes
  produits, la grille de méthodes, la galerie et la page contact
  reprennent cartes, pastilles et boutons de l'accueil.
- **Textes** : les textes provisoires restent ceux de `_data/` ; aucun
  texte inventé de la maquette n'est repris.
- Pied de page alimenté par *Page Contact* (adresse, téléphone, e-mail)
  et le lien boutique.
