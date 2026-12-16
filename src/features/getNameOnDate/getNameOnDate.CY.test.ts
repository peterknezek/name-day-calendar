import { describe, expect, test } from 'bun:test';

import namedays_cy_f from '../../data/8/f/CY.json' with { type: 'json' };
import namedays_cy_m from '../../data/8/m/CY.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Cyprus', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'CY' })).toEqual(['Πέτρος', 'Παύλος']);
    expect(await getNameOnDate('11-30', { lang: 'CY' })).toEqual(['Ανδρέας']);
    expect(await getNameOnDate(new Date(2024, 3, 23), { lang: 'CY' })).toEqual(['Γεώργιος', 'Γεωργία']);
  });
  test('with Cypriot saints', async () => {
    expect(await getNameOnDate('6-11', { lang: 'CY' })).toEqual(['Βαρνάβας', 'Βαρθολομαίος']);
    expect(await getNameOnDate('1-24', { lang: 'CY' })).toEqual(['Νεόφυτος', 'Βαβύλας', 'Ξένη']);
    expect(await getNameOnDate('10-17', { lang: 'CY' })).toEqual(['Λάζαρος']);
    expect(await getNameOnDate('5-12', { lang: 'CY' })).toEqual(['Επιφάνιος', 'Γερμανός']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('8-15', { lang: 'CY', sex: 'female' })).toEqual(namedays_cy_f['8-15']);
    expect(await getNameOnDate('8-15', { lang: 'CY', sex: 'male' })).toEqual(namedays_cy_m['8-15']);
    expect(await getNameOnDate('8-15', { lang: 'CY', sex: 'female' })).toEqual(['Μαρία', 'Παναγιώτα', 'Δέσποινα']);
    expect(await getNameOnDate('8-15', { lang: 'CY', sex: 'male' })).toEqual(['Παναγιώτης']);
  });
  test('on a leap day', async () => {
    expect(await getNameOnDate('2-29', { lang: 'CY' })).toEqual(['Κασσιανός']);
  });
});
