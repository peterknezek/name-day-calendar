import { describe, expect, test } from 'bun:test';

import namedays_hr_f from '../../data/6/f/HR.json' with { type: 'json' };
import namedays_hr_m from '../../data/6/m/HR.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Croatia', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'HR' })).toEqual(['Petar', 'Pavao']);
    expect(await getNameOnDate(new Date(2024, 11, 26), { lang: 'HR' })).toEqual(['Stjepan', 'Stipe']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('6-17', { lang: 'HR', sex: 'female' })).toEqual(namedays_hr_f['6-17']);
    expect(await getNameOnDate('6-17', { lang: 'HR', sex: 'male' })).toEqual(namedays_hr_m['6-17']);
    expect(await getNameOnDate('6-17', { lang: 'HR', sex: 'female' })).toEqual(['Laura', 'Nevenka']);
    expect(await getNameOnDate('6-17', { lang: 'HR', sex: 'male' })).toEqual(['Adolf']);
  });
  test('with Croatian diacritics', async () => {
    expect(await getNameOnDate('4-23', { lang: 'HR', sex: 'male' })).toEqual(['Juraj', 'Đuro']);
    expect(await getNameOnDate('4-23', { lang: 'HR', sex: 'female' })).toEqual(['Đurđica']);
    expect(await getNameOnDate('6-13', { lang: 'HR', sex: 'male' })).toEqual(['Antun', 'Ante', 'Tonći']);
  });
});
