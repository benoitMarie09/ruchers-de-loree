import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lire } from './outils.js';

const pages = ['index.html', 'products.html', 'elevage.html', 'gallery.html', 'contact.html'];

test('aucune page n’a de style en ligne hors bannière', () => {
  for (const page of pages) {
    const html = lire(page).replace(/<div class="bandeau" style="[^"]*"/, '');
    assert.doesNotMatch(html, /style="/, page);
  }
});

test('l’élevage liste valeurs et méthodes', () => {
  const html = lire('elevage.html');
  assert.equal(html.match(/<li class="valeur">/g).length, 4);
  assert.equal(html.match(/<article class="methode">/g).length, 6);
});

test('la galerie affiche toutes les photos', () => {
  const photos = readFileSync('_data/galerie.yml', 'utf8').match(/- image:/g).length;
  assert.equal(lire('gallery.html').match(/<div class="gallery-item"/g).length, photos);
});

test('le contact propose l’e-mail et le téléphone en liens', () => {
  const html = lire('contact.html').split('<footer')[0];
  assert.match(html, /href="mailto:contact@lesruchersdeloree\.fr"/);
  assert.match(html, /href="tel:XXXXXXXXXX"/);
});

test('la feuille n’a plus l’ancien thème', () => {
  const css = readFileSync('css/style.css', 'utf8');
  for (const ancien of ['--primary-gold', '--dark-brown', 'homepage.jpg', 'ruchers.jpg', '.container', 'elevage-hero', 'contact-info']) {
    assert.ok(!css.includes(ancien), ancien);
  }
});

test('les grilles tiennent dans un écran de 320 px', () => {
  const css = readFileSync('css/style.css', 'utf8');
  assert.doesNotMatch(css, /minmax\(\d+px, 1fr\)/);
});
