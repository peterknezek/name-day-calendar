import { describe, expect, test } from 'bun:test';

import namedays_gr_f from '../../data/8/f/GR.json' with { type: 'json' };
import namedays_gr_m from '../../data/8/m/GR.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Greece', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'GR' })).toEqual(['Πέτρος', 'Παύλος']);
    expect(await getNameOnDate('5-21', { lang: 'GR' })).toEqual(['Κωνσταντίνος', 'Ελένη', 'Κωνσταντίνα']);
    expect(await getNameOnDate(new Date(2024, 3, 23), { lang: 'GR' })).toEqual(['Γεώργιος', 'Γεωργία']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('8-15', { lang: 'GR', sex: 'female' })).toEqual(namedays_gr_f['8-15']);
    expect(await getNameOnDate('8-15', { lang: 'GR', sex: 'male' })).toEqual(namedays_gr_m['8-15']);
    expect(await getNameOnDate('8-15', { lang: 'GR', sex: 'female' })).toEqual(['Μαρία', 'Παναγιώτα', 'Δέσποινα']);
    expect(await getNameOnDate('8-15', { lang: 'GR', sex: 'male' })).toEqual(['Παναγιώτης']);
  });
  test('on a leap day', async () => {
    expect(await getNameOnDate('2-29', { lang: 'GR' })).toEqual(['Κασσιανός']);
  });
});
