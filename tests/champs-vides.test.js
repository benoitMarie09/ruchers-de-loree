import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const racine = resolve('.');
const copie = mkdtempSync(join(tmpdir(), 'ruchers-'));
const lire = page => readFileSync(join(copie, '_site', page), 'utf8');

const vider = (fichier, cles) => {
  const chemin = join(copie, fichier);
  let yml = readFileSync(chemin, 'utf8');
  for (const cle of cles) yml = yml.replace(new RegExp(`^${cle}:.*$`, 'm'), `${cle}: ""`);
  writeFileSync(chemin, yml);
};

before(() => {
  cpSync(racine, copie, {
    recursive: true,
    filter: f => !/\/(_site|vendor|node_modules|\.git|\.superpowers|\.jekyll-cache)(\/|$)/.test(f.slice(racine.length)),
  });
  vider('_data/accueil.yml', ['manuscrit', 'recit_surtitre', 'recit_titre', 'recit_image', 'description']);
  vider('_data/contact.yml', ['telephone']);
  vider('_data/produits.yml', ['sous_titre']);
  writeFileSync(join(copie, '_data/galerie.yml'), 'photos: []\n');
  execFileSync('bundle', ['exec', 'jekyll', 'build', '--quiet'], {
    cwd: copie,
    env: { ...process.env, BUNDLE_GEMFILE: join(racine, 'Gemfile'), BUNDLE_PATH: join(racine, 'vendor/bundle') },
  });
});

test('un champ vidé dans Pages CMS ne laisse ni balise vide ni image cassée', () => {
  for (const page of ['index.html', 'products.html', 'contact.html', 'gallery.html']) {
    const html = lire(page);
    assert.doesNotMatch(html, /src=""/, page);
    assert.doesNotMatch(html, /href="tel:"/, page);
    assert.doesNotMatch(html, /<(p|h2|dd)( class="[^"]*")?>\s*<\/\1>/, page);
  }
});

test('le récit sans photo est centré', () => {
  assert.match(lire('index.html'), /<section class="recit conteneur recit--sans-image">/);
});

test('sans photo, la bande « La vie au rucher » disparaît', () => {
  assert.doesNotMatch(lire('index.html'), /class="rucher/);
});
