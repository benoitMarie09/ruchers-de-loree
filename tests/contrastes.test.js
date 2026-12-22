import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync('css/style.css', 'utf8');
const couleurs = Object.fromEntries([...css.matchAll(/(--[\w-]+):\s*(#[0-9a-f]{6});/gi)].map(m => [m[1], m[2]]));

const luminance = hex => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a, b) => {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};
const couleur = selecteur => {
  const bloc = css.split(`\n${selecteur} {`)[1];
  assert.ok(bloc, selecteur);
  const valeur = bloc.split('}')[0].match(/\scolor:\s*([^;]+);/)[1].trim();
  return valeur.startsWith('var(') ? couleurs[valeur.slice(4, -1)] : valeur;
};

const cas = [
  ['.surtitre', couleurs['--papier']],
  ['.surtitre', '#ffffff'],
  ['.carte__type', '#ffffff'],
  ['.coordonnees dt', '#ffffff'],
  ['.pied h4', couleurs['--viperine-fonce']],
  ['.pied__droits', couleurs['--viperine-fonce']],
];

for (const [selecteur, fond] of cas) {
  test(`${selecteur} lisible sur ${fond}`, () => {
    const ratio = contraste(couleur(selecteur), fond);
    assert.ok(ratio >= 4.5, `${ratio.toFixed(2)}`);
  });
}
