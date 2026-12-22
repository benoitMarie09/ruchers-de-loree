import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lire } from './outils.js';

test('l’en-tête affiche le nom en manuscrit', () => {
  assert.match(lire('index.html'), /<a class="entete__nom" href="\/ruchers-de-loree\/">Les Ruchers de l’Orée<\/a>/);
});

test('la page active est marquée', () => {
  assert.match(lire('products.html'), /<a href="\/ruchers-de-loree\/products\.html" aria-current="page">Nos produits<\/a>/);
});

test('le pied de page reprend les coordonnées et la boutique', () => {
  const pied = lire('gallery.html').split('<footer class="pied">')[1];
  assert.ok(pied);
  assert.match(pied, /href="mailto:contact@lesruchersdeloree\.fr"/);
  assert.match(pied, /123 Route des Abeilles/);
  assert.match(pied, /href="https:\/\/commande\.kuupanda\.com\/producteur\/7842\/pro"/);
});

test('une coordonnée vide n’est pas affichée', () => {
  const gabarit = readFileSync('_layouts/defaut.html', 'utf8');
  for (const champ of ['adresse', 'telephone', 'email']) assert.match(gabarit, new RegExp(`{%-? if contact\\.${champ} and contact\\.${champ} != "" %}`), champ);
});
