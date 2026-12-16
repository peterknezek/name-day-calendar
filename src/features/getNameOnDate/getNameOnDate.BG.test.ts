import { describe, expect, test } from 'bun:test';

import namedays_bg_f from '../../data/6/f/BG.json' with { type: 'json' };
import namedays_bg_m from '../../data/6/m/BG.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Bulgaria', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'BG' })).toEqual(['Петър', 'Павел', 'Петра', 'Павлина']);
    expect(await getNameOnDate('5-6', { lang: 'BG' })).toEqual(['Георги', 'Гергана', 'Георгина']);
    expect(await getNameOnDate('12-6', { lang: 'BG' })).toEqual(['Никола', 'Николай', 'Николина']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('6-29', { lang: 'BG', sex: 'female' })).toEqual(namedays_bg_f['6-29']);
    expect(await getNameOnDate('6-29', { lang: 'BG', sex: 'male' })).toEqual(namedays_bg_m['6-29']);
    expect(await getNameOnDate('5-21', { lang: 'BG', sex: 'female' })).toEqual(['Елена', 'Костадинка']);
    expect(await getNameOnDate('5-21', { lang: 'BG', sex: 'male' })).toEqual(['Константин', 'Костадин']);
    expect(await getNameOnDate('10-26', { lang: 'BG', sex: 'male' })).toEqual(['Димитър']);
    expect(await getNameOnDate('8-15', { lang: 'BG', sex: 'female' })).toContain('Мария');
  });
  test('with Bulgarian Cyrillic letters', async () => {
    expect(await getNameOnDate('1-6', { lang: 'BG', sex: 'male' })).toContain('Йордан');
    expect(await getNameOnDate('12-27', { lang: 'BG' })).toEqual(['Стефан', 'Стоян', 'Стефка', 'Стоянка']);
  });
  test('without names on a feast day', async () => {
    expect(await getNameOnDate('1-8', { lang: 'BG' })).toBeUndefined();
    expect(await getNameOnDate('3-3', { lang: 'BG' })).toBeUndefined();
  });
});
