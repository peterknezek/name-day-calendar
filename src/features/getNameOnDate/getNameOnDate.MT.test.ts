import { describe, expect, test } from 'bun:test';

import namedays_mt_f from '../../data/6/f/MT.json' with { type: 'json' };
import namedays_mt_m from '../../data/6/m/MT.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Malta', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'MT' })).toEqual(['Pietru']);
    expect(await getNameOnDate('3-19', { lang: 'MT' })).toEqual(['Ġużeppi', 'Ġużeppina']);
    expect(await getNameOnDate(new Date(2024, 7, 15), { lang: 'MT' })).toEqual(['Marija']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('6-24', { lang: 'MT', sex: 'female' })).toEqual(namedays_mt_f['6-24']);
    expect(await getNameOnDate('6-24', { lang: 'MT', sex: 'male' })).toEqual(namedays_mt_m['6-24']);
    expect(await getNameOnDate('6-24', { lang: 'MT', sex: 'female' })).toEqual(['Ġwanna']);
    expect(await getNameOnDate('6-24', { lang: 'MT', sex: 'male' })).toEqual(['Ġwann']);
  });
  test('without names on a day', async () => {
    expect(await getNameOnDate('6-30', { lang: 'MT' })).toBeUndefined();
  });
});
