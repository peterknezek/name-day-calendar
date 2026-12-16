import { describe, expect, test } from 'bun:test';

import namedays_de_m from '../../data/6/m/DE.json' with { type: 'json' };
import namedays_de_f from '../../data/11/f/DE.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Germany', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'DE' })).toEqual(['Peter', 'Paul']);
    expect(await getNameOnDate('6-5', { lang: 'DE' })).toEqual(['Bonifatius']);
    expect(await getNameOnDate('1-6', { lang: 'DE' })).toEqual(['Kaspar', 'Melchior', 'Balthasar']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('6-5', { lang: 'DE', sex: 'male' })).toEqual(namedays_de_m['6-5']);
    expect(await getNameOnDate('11-19', { lang: 'DE', sex: 'female' })).toEqual(namedays_de_f['11-19']);
    expect(await getNameOnDate('10-16', { lang: 'DE', sex: 'female' })).toEqual(['Hedwig']);
    expect(await getNameOnDate('10-16', { lang: 'DE', sex: 'male' })).toEqual(['Gallus']);
  });
  test('with diacritics', async () => {
    expect(await getNameOnDate('8-24', { lang: 'DE', sex: 'male' })).toEqual(['Bartholomäus']);
    expect(await getNameOnDate('11-22', { lang: 'DE', sex: 'female' })).toEqual(['Cäcilia']);
  });
});
