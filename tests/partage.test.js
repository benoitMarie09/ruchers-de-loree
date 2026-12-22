import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lire } from './outils.js';

const metas = html => Object.fromEntries(
  [...html.matchAll(/<meta (?:property|name)="([^"]+)" content="([^"]*)" \/>/g)].map(m => [m[1], m[2]])
);
const pages = ['index.html', 'products.html', 'elevage.html', 'gallery.html', 'contact.html'];

test('les pages demandent à ne pas servir à l’entraînement d’IA', () => {
  for (const page of pages) assert.equal(metas(lire(page))['robots'], 'noai, noimageai', page);
});

test('le pied de page réserve les droits', () => {
  for (const page of pages) assert.match(lire(page), /<p>© \d{4} Les Ruchers de l’Orée\. Tous droits réservés\.<\/p>/, page);
});
