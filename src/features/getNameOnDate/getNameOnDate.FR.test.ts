import { describe, expect, test } from 'bun:test';

import namedays_fr_f from '../../data/6/f/FR.json' with { type: 'json' };
import namedays_fr_m from '../../data/6/m/FR.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for France', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'FR' })).toEqual(['Pierre', 'Paul']);
    expect(await getNameOnDate('9-29', { lang: 'FR' })).toEqual(['Michel', 'Gabriel', 'Raphaël']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('7-26', { lang: 'FR', sex: 'female' })).toEqual(['Anne']);
    expect(await getNameOnDate('7-26', { lang: 'FR', sex: 'male' })).toEqual(['Joachim']);
    expect(await getNameOnDate('6-4', { lang: 'FR', sex: 'female' })).toEqual(namedays_fr_f['6-4']);
    expect(await getNameOnDate('6-4', { lang: 'FR', sex: 'male' })).toEqual(namedays_fr_m['6-4']);
  });
  test('unisex names are returned for both sexes', async () => {
    expect(await getNameOnDate('2-15', { lang: 'FR', sex: 'female' })).toEqual(['Claude']);
    expect(await getNameOnDate('2-15', { lang: 'FR', sex: 'male' })).toEqual(['Claude']);
  });
  test('feast days without a first name have no entry', async () => {
    expect(await getNameOnDate('7-14', { lang: 'FR' })).toBeUndefined();
  });
});
