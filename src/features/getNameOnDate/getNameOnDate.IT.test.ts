import { describe, expect, test } from 'bun:test';

import namedays_it_f from '../../data/6/f/IT.json' with { type: 'json' };
import namedays_it_m from '../../data/6/m/IT.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Italy', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'IT' })).toEqual(['Pietro', 'Paolo']);
    expect(await getNameOnDate('3-19', { lang: 'IT' })).toEqual(['Giuseppe', 'Giuseppina']);
    expect(await getNameOnDate(new Date(2024, 9, 4), { lang: 'IT' })).toEqual(['Francesco']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('6-18', { lang: 'IT', sex: 'female' })).toEqual(namedays_it_f['6-18']);
    expect(await getNameOnDate('6-18', { lang: 'IT', sex: 'male' })).toEqual(namedays_it_m['6-18']);
    expect(await getNameOnDate('6-18', { lang: 'IT', sex: 'female' })).toEqual(['Marina']);
    expect(await getNameOnDate('6-18', { lang: 'IT', sex: 'male' })).toEqual(['Gregorio']);
    expect(await getNameOnDate('3-19', { lang: 'IT', sex: 'male' })).toEqual(['Giuseppe']);
  });
  test('day without a name', async () => {
    expect(await getNameOnDate('11-1', { lang: 'IT' })).toBeUndefined();
  });
});
