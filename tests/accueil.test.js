import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lire } from './outils.js';

const accueil = () => lire('index.html');

test('la bannière est l’étiquette', () => {
  assert.match(accueil(), /<div class="bandeau" style="background-image: url\('\/ruchers-de-loree\/images\/bandeau\.jpg'\)"/);
});

test('l’accroche', () => {
  const html = accueil();
  assert.match(html, /<p class="manuscrit">bienvenue à l’orée…<\/p>/);
  assert.match(html, /<h1>Une petite miellerie familiale, perchée dans les Cévennes<\/h1>/);
  assert.match(html, /<a class="btn btn--plein" href="\/ruchers-de-loree\/products\.html">/);
  assert.match(html, /<a class="btn btn--contour" href="\/ruchers-de-loree\/elevage\.html">/);
});

test('le récit', () => {
  const recit = accueil().split('<section class="recit')[1].split('</section>')[0];
  assert.match(recit, /<img class="recit__image" src="\/ruchers-de-loree\/images\/gallery4\.jpg" alt="Nos ruchers dans les Cévennes"/);
  assert.match(recit, /<p class="surtitre">Haute vallée cévenole<\/p>/);
  assert.match(recit, /<h2>À propos de nos ruchers<\/h2>/);
  assert.equal(recit.match(/<p>/g).length, 2);
});

test('les miels à la une', () => {
  const titres = [...accueil().matchAll(/<article class="carte"[\s\S]*?<h3>([^<]*)<\/h3>/g)].map(m => m[1]);
  assert.deepEqual(titres, ['Miel de Fleurs Sauvages', 'Miel du Causse de Blandas', 'Miel de Printemps']);
});

test('la vie au rucher', () => {
  const bande = accueil().split('<div class="photos">')[1].split('</div>')[0];
  const images = [...bande.matchAll(/<img src="([^"]*)"/g)].map(m => m[1]);
  assert.equal(images.length, 4);
  assert.equal(images[0], '/ruchers-de-loree/images/homepage.jpg');
});

test('les sections facultatives dépendent de leur contenu', () => {
  const gabarit = readFileSync('index.html', 'utf8');
  assert.match(gabarit, /{%-? if d\.recit_image and d\.recit_image != "" %}/);
  assert.match(gabarit, /{%-? if une\.size > 0 %}/);
});

test('la bannière ne dépasse pas la taille de son image', () => {
  const css = readFileSync('css/style.css', 'utf8');
  const bandeau = css.split('\n.bandeau {')[1].split('}')[0];
  assert.match(bandeau, /max-width: 1150px;/);
  assert.doesNotMatch(bandeau, /max-height/);
});
