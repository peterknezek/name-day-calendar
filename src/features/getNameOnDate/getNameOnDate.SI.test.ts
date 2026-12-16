import { describe, expect, test } from 'bun:test';

import namedays_si_f from '../../data/6/f/SI.json' with { type: 'json' };
import namedays_si_m from '../../data/6/m/SI.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Slovenia', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'SI' })).toEqual(['Peter', 'Pavel']);
    expect(await getNameOnDate(new Date(2024, 6, 5), { lang: 'SI' })).toEqual(['Ciril', 'Metod']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('6-27', { lang: 'SI', sex: 'female' })).toEqual(namedays_si_f['6-27']);
    expect(await getNameOnDate('6-27', { lang: 'SI', sex: 'male' })).toEqual(namedays_si_m['6-27']);
    expect(await getNameOnDate('6-27', { lang: 'SI', sex: 'female' })).toEqual(['Ema']);
    expect(await getNameOnDate('6-27', { lang: 'SI', sex: 'male' })).toEqual(['Ladislav']);
  });
  test('with diacritics', async () => {
    expect(await getNameOnDate('1-6', { lang: 'SI' })).toEqual(['Gašper', 'Miha', 'Boltežar']);
    expect(await getNameOnDate('12-26', { lang: 'SI' })).toEqual(['Štefan']);
  });
  test('feast day without a name', async () => {
    expect(await getNameOnDate('11-1', { lang: 'SI' })).toBeUndefined();
  });
});
