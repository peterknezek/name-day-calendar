import { describe, expect, test } from 'bun:test';

import namedays_lv_f from '../../data/6/f/LV.json' with { type: 'json' };
import namedays_lv_m from '../../data/6/m/LV.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Latvia', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'LV' })).toEqual(['Pēteris', 'Pāvils', 'Pauls', 'Paulis']);
    expect(await getNameOnDate('6-24', { lang: 'LV' })).toEqual(['Jānis']);
    expect(await getNameOnDate(new Date(2024, 5, 23), { lang: 'LV' })).toEqual(['Līga']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('6-26', { lang: 'LV', sex: 'female' })).toEqual(namedays_lv_f['6-26']);
    expect(await getNameOnDate('6-26', { lang: 'LV', sex: 'male' })).toEqual(namedays_lv_m['6-26']);
    expect(await getNameOnDate('6-26', { lang: 'LV', sex: 'female' })).toEqual(['Ausma', 'Inguna', 'Ingūna']);
    expect(await getNameOnDate('6-26', { lang: 'LV', sex: 'male' })).toEqual(['Inguns', 'Ausmis']);
    expect(await getNameOnDate('11-17', { lang: 'LV', sex: 'male' })).toEqual(['Hugo', 'Uga', 'Uģis']);
  });
  test('without the feast note on 22 May', async () => {
    expect(await getNameOnDate('5-22', { lang: 'LV' })).toEqual(['Emīlija']);
  });
});
