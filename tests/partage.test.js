import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lire } from './outils.js';

const metas = html => Object.fromEntries(
  [...html.matchAll(/<meta (?:property|name)="([^"]+)" content="([^"]*)" \/>/g)].map(m => [m[1], m[2]])
);
const pages = ['index.html', 'products.html', 'elevage.html', 'gallery.html', 'contact.html'];

test('accueil décrit le site pour les aperçus de lien', () => {
  const m = metas(lire('index.html'));
  const description = 'Miel bio des Cévennes : miels, pollen et produits de la ruche des Ruchers de l’Orée.';
  assert.equal(m['description'], description);
  assert.equal(m['og:title'], 'Les Ruchers de l’Orée');
  assert.equal(m['og:description'], description);
  assert.equal(m['og:url'], 'https://benoitmarie09.github.io/ruchers-de-loree/');
  assert.equal(m['og:image'], 'https://benoitmarie09.github.io/ruchers-de-loree/images/partage.jpg');
  assert.equal(m['og:type'], 'website');
  assert.equal(m['og:locale'], 'fr_FR');
  assert.equal(m['twitter:card'], 'summary_large_image');
});

test('une page peut avoir son propre titre et sa propre description', () => {
  const m = metas(lire('elevage.html'));
  assert.equal(m['og:title'], 'Les Ruchers de l’Orée - Notre élevage');
  assert.match(m['og:description'], /^Découvrez nos méthodes d&#39;élevage/);
  assert.equal(m['og:url'], 'https://benoitmarie09.github.io/ruchers-de-loree/elevage.html');
});

test('icônes d’onglet et d’écran d’accueil déclarées et publiées', () => {
  const html = lire('index.html');
  assert.match(html, /<link rel="icon" href="\/ruchers-de-loree\/favicon-32\.png" sizes="32x32" type="image\/png" \/>\s*<link rel="icon" href="\/ruchers-de-loree\/favicon\.svg" type="image\/svg\+xml" \/>/);
  assert.match(html, /<link rel="apple-touch-icon" href="\/ruchers-de-loree\/apple-touch-icon\.png" \/>/);
  assert.match(lire('favicon.svg'), /^<svg /);
  for (const [f, taille] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180]]) {
    const png = readFileSync(`_site/${f}`);
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [taille, taille], f);
  }
});

test('les pages demandent à ne pas servir à l’entraînement d’IA', () => {
  for (const page of pages) assert.equal(metas(lire(page))['robots'], 'noai, noimageai', page);
});

test('le pied de page réserve les droits', () => {
  for (const page of pages) assert.match(lire(page), /© \d{4} Les Ruchers de l’Orée\. Tous droits réservés\./, page);
});

test('robots.txt bloque les robots d’IA à la racine du domaine', () => {
  const robots = lire('robots.txt');
  assert.match(robots, /^User-agent: GPTBot$/m);
  assert.match(robots, /^Disallow: \/$/m);
});
