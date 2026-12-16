import { describe, expect, test } from 'bun:test';

import namedays_be_f from '../../data/7/f/BE.json' with { type: 'json' };
import namedays_be_m from '../../data/11/m/BE.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Belgium', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'BE' })).toEqual(['Pieter', 'Pierre', 'Paul']);
    expect(await getNameOnDate('3-19', { lang: 'BE' })).toEqual(['Jozef', 'Joseph']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('7-6', { lang: 'BE', sex: 'female' })).toEqual(namedays_be_f['7-6']);
    expect(await getNameOnDate('11-15', { lang: 'BE', sex: 'male' })).toEqual(namedays_be_m['11-15']);
    expect(await getNameOnDate('7-6', { lang: 'BE', sex: 'female' })).toEqual(['Godelieve', 'Godeliève']);
    expect(await getNameOnDate('11-15', { lang: 'BE', sex: 'male' })).toEqual(['Albert', 'Leopold', 'Léopold']);
    expect(await getNameOnDate('7-6', { lang: 'BE', sex: 'male' })).toEqual([]);
  });
  test('with date format', async () => {
    // Months are 0-indexed in JS
    expect(await getNameOnDate(new Date(2024, 11, 6), { lang: 'BE' })).toEqual(['Niklaas', 'Nicolas']);
  });
});
