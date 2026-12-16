import { describe, expect, test } from 'bun:test';

import namedays_dk_f from '../../data/6/f/DK.json' with { type: 'json' };
import namedays_dk_m from '../../data/6/m/DK.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Denmark', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'DK' })).toEqual(['Petrus', 'Paulus']);
    expect(await getNameOnDate('10-23', { lang: 'DK' })).toEqual(['Søren']);
    expect(await getNameOnDate(new Date(2026, 1, 28), { lang: 'DK' })).toEqual(['Øllegaard']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('6-28', { lang: 'DK', sex: 'female' })).toEqual(namedays_dk_f['6-28']);
    expect(await getNameOnDate('6-28', { lang: 'DK', sex: 'male' })).toEqual(namedays_dk_m['6-28']);
    expect(await getNameOnDate('6-28', { lang: 'DK', sex: 'female' })).toEqual(['Eleonora']);
    expect(await getNameOnDate('6-28', { lang: 'DK', sex: 'male' })).toEqual([]);
    expect(await getNameOnDate('10-30', { lang: 'DK', sex: 'male' })).toEqual(['Absalon']);
    expect(await getNameOnDate('10-30', { lang: 'DK', sex: 'female' })).toEqual(['Elsa']);
  });
  test('feast days without a name are empty', async () => {
    expect(await getNameOnDate('6-24', { lang: 'DK' })).toBeUndefined();
  });
});
