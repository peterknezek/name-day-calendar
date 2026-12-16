import { describe, expect, test } from 'bun:test';

import namedays_lt_f from '../../data/6/f/LT.json' with { type: 'json' };
import namedays_lt_m from '../../data/6/m/LT.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Lithuania', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'LT' })).toEqual([
      'Mantigirdas',
      'Petras',
      'Povilas',
      'Benita',
      'Gedrimė',
    ]);
    expect(await getNameOnDate('6-24', { lang: 'LT' })).toEqual(['Eiviltas', 'Jonas', 'Janina']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('6-24', { lang: 'LT', sex: 'female' })).toEqual(namedays_lt_f['6-24']);
    expect(await getNameOnDate('6-24', { lang: 'LT', sex: 'male' })).toEqual(namedays_lt_m['6-24']);
    expect(await getNameOnDate('6-24', { lang: 'LT', sex: 'female' })).toEqual(['Janina']);
    expect(await getNameOnDate('6-24', { lang: 'LT', sex: 'male' })).toEqual(['Eiviltas', 'Jonas']);
  });
  test('on a leap day', async () => {
    expect(await getNameOnDate('2-29', { lang: 'LT' })).toEqual(['Gustis', 'Tolvaldas']);
  });
});
