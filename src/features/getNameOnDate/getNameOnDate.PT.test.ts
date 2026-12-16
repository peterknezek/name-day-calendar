import { describe, expect, test } from 'bun:test';

import namedays_pt_f from '../../data/6/f/PT.json' with { type: 'json' };
import namedays_pt_m from '../../data/6/m/PT.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Portugal', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-13', { lang: 'PT' })).toEqual(['António']);
    expect(await getNameOnDate('6-24', { lang: 'PT' })).toEqual(['João']);
    expect(await getNameOnDate('6-29', { lang: 'PT' })).toEqual(['Pedro', 'Paulo']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('6-17', { lang: 'PT', sex: 'female' })).toEqual(namedays_pt_f['6-17']);
    expect(await getNameOnDate('6-15', { lang: 'PT', sex: 'male' })).toEqual(namedays_pt_m['6-15']);
    expect(await getNameOnDate('6-17', { lang: 'PT', sex: 'female' })).toEqual(['Teresa', 'Sancha']);
    expect(await getNameOnDate('6-15', { lang: 'PT', sex: 'male' })).toEqual(['Vito']);
    expect(await getNameOnDate('6-15', { lang: 'PT', sex: 'female' })).toEqual(['Germana']);
  });
  test('with date format', async () => {
    // Months are 0-indexed in JS
    expect(await getNameOnDate(new Date(2024, 4, 13), { lang: 'PT' })).toEqual(['Fátima']);
    expect(await getNameOnDate(new Date(2024, 10, 6), { lang: 'PT', sex: 'male' })).toEqual(['Nuno', 'Leonardo']);
  });
});
