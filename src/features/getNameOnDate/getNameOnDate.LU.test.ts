import { describe, expect, test } from 'bun:test';

import namedays_lu_f from '../../data/11/f/LU.json' with { type: 'json' };
import namedays_lu_m from '../../data/11/m/LU.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Luxembourg', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'LU' })).toEqual(['Peter', 'Paul']);
    expect(await getNameOnDate('11-7', { lang: 'LU' })).toEqual(['Willibrord']);
    expect(await getNameOnDate(new Date(2024, 2, 3), { lang: 'LU' })).toEqual(['Kunigunde']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('11-19', { lang: 'LU', sex: 'female' })).toEqual(namedays_lu_f['11-19']);
    expect(await getNameOnDate('11-3', { lang: 'LU', sex: 'male' })).toEqual(namedays_lu_m['11-3']);
    expect(await getNameOnDate('7-26', { lang: 'LU', sex: 'female' })).toEqual(['Anna']);
    expect(await getNameOnDate('7-26', { lang: 'LU', sex: 'male' })).toEqual(['Joachim']);
  });
  test('returns undefined for a day without a name', async () => {
    expect(await getNameOnDate('12-25', { lang: 'LU' })).toBeUndefined();
  });
});
