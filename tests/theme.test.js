import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const palette = {
  '--papier': '#f9f8f6',
  '--encre': '#2c2f45',
  '--encre-douce': '#5d6075',
  '--viperine': '#5b5f99',
  '--viperine-fonce': '#43467a',
  '--miel': '#e1a63f',
  '--miel-clair': '#f6e7c4',
  '--miel-fonce': '#8a5f12',
  '--sauge': '#6e8a58',
  '--trait': '#e7e4dc',
};

test('la feuille déclare la palette Vipérine', () => {
  const css = readFileSync('css/style.css', 'utf8');
  for (const [nom, valeur] of Object.entries(palette)) assert.match(css, new RegExp(`${nom}: ${valeur};`), nom);
});

test('les polices sont publiées', () => {
  for (const f of ['fraunces', 'inter', 'caveat']) {
    assert.equal(readFileSync(`_site/assets/fonts/${f}.woff2`).subarray(0, 4).toString(), 'wOF2', f);
  }
});
