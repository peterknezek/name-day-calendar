// Loads the built package with Node, as its users do: imported as ESM, and through require(esm) from CommonJS
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const esm = await import('../dist/index.js');
const cjs = require('../dist/index.js');

// Some names in data/countries are stored decomposed (e.g. 'a' + U+0301), so compare them normalized
const names = async (result) => (await result)?.map((name) => name.normalize('NFC'));

for (const [format, lib] of Object.entries({ cjs, esm })) {
  assert.deepEqual(await names(lib.getNameOnDate('6-24', { lang: 'SK' })), ['Ján'], `${format}: getNameOnDate`);
  assert.deepEqual(
    await names(lib.getNameOnDate(new Date(2026, 5, 24), { lang: 'CZ' })),
    ['Jan'],
    `${format}: Date input`,
  );
  const june = await lib.getNamesByMonth({ month: 6, lang: 'SK' });
  assert.deepEqual((await names(Promise.resolve(june['6-24'])))?.sort(), ['Ján'], `${format}: getNamesByMonth`);
  console.log(`${format}: OK`);
}
