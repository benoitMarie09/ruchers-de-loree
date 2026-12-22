import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const conf = readFileSync('.pages.yml', 'utf8');
const champs = new Set([...conf.matchAll(/^\s*-?\s*name:\s*(\S+)/gm)].map(m => m[1]));
const chemins = new Set([...conf.matchAll(/^\s*path:\s*(\S+)/gm)].map(m => m[1]));

test('chaque clé de front matter des produits est déclarée dans Pages CMS', () => {
  for (const f of readdirSync('_produits')) {
    const fm = readFileSync(`_produits/${f}`, 'utf8').split('---')[1];
    for (const [, cle] of fm.matchAll(/^(\w+):/gm)) assert.ok(champs.has(cle), `${f}: ${cle}`);
  }
});

test('chaque fichier de données est déclaré dans Pages CMS, avec toutes ses clés', () => {
  for (const f of readdirSync('_data')) {
    assert.ok(chemins.has(`_data/${f}`), f);
    const donnees = readFileSync(`_data/${f}`, 'utf8');
    for (const [, cle] of donnees.matchAll(/^\s*-?\s*(\w+):/gm)) assert.ok(champs.has(cle), `${f}: ${cle}`);
  }
});
