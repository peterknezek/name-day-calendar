import { describe, expect, test } from 'bun:test';

import namedays_nl_f_11 from '../../data/11/f/NL.json' with { type: 'json' };
import namedays_nl_m_11 from '../../data/11/m/NL.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for the Netherlands', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'NL' })).toEqual(['Petrus', 'Paulus']);
    expect(await getNameOnDate('11-7', { lang: 'NL' })).toEqual(['Willibrord', 'Engelbert']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('11-17', { lang: 'NL', sex: 'female' })).toEqual(namedays_nl_f_11['11-17']);
    expect(await getNameOnDate('11-11', { lang: 'NL', sex: 'male' })).toEqual(namedays_nl_m_11['11-11']);
    expect(await getNameOnDate('11-17', { lang: 'NL', sex: 'female' })).toEqual(['Elisabeth', 'Hilda']);
    expect(await getNameOnDate('11-11', { lang: 'NL', sex: 'male' })).toEqual(['Maarten']);
    expect(await getNameOnDate('11-11', { lang: 'NL', sex: 'female' })).toEqual([]);
  });
  test('with a date in date format', async () => {
    // Months are 0-indexed in JS
    expect(await getNameOnDate(new Date(2024, 4, 13), { lang: 'NL' })).toEqual(['Servaas']);
  });
});
