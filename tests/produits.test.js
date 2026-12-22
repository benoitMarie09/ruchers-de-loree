import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lire } from './outils.js';

const page = () => lire('products.html');

test('tous les produits sont listés avec leurs filtres', () => {
  const cartes = [...page().matchAll(/<article class="carte" data-category="([^"]+)">/g)];
  assert.equal(cartes.length, 8);
});

test('quatre filtres', () => {
  assert.equal(page().match(/<button class="filtre/g).length, 4);
});

test('pas de style en ligne', () => {
  assert.doesNotMatch(readFileSync('products.html', 'utf8'), /style="/);
});

test('l’encadré de commande reprend les textes', () => {
  const encadre = page().split('<section class="commande')[1];
  assert.match(encadre, /Commandez directement via notre\s+partenaire Kuupanda|Commandez directement via notre partenaire Kuupanda/);
  assert.match(encadre, /Contactez-nous pour des commandes spéciales/);
});
