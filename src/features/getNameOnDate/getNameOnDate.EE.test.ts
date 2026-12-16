import { describe, expect, test } from 'bun:test';

import namedays_ee_f from '../../data/6/f/EE.json' with { type: 'json' };
import namedays_ee_m from '../../data/6/m/EE.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Estonia', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'EE' })).toEqual(['Peeter', 'Peep', 'Peet']);
    expect(await getNameOnDate('6-24', { lang: 'EE' })).toEqual(['Jaan', 'Juhan', 'Johannes', 'Hannes']);
    expect(await getNameOnDate(new Date(2024, 0, 17), { lang: 'EE' })).toEqual(['Tõnis', 'Tõnu', 'Anton', 'Hando']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('6-25', { lang: 'EE', sex: 'female' })).toEqual(namedays_ee_f['6-25']);
    expect(await getNameOnDate('6-28', { lang: 'EE', sex: 'male' })).toEqual(namedays_ee_m['6-28']);
    expect(await getNameOnDate('8-24', { lang: 'EE', sex: 'female' })).toEqual(['Berta']);
    expect(await getNameOnDate('8-24', { lang: 'EE', sex: 'male' })).toEqual(['Albert', 'Pärt', 'Pärtel']);
  });
  test('on leap day', async () => {
    expect(await getNameOnDate('2-29', { lang: 'EE' })).toEqual(['Ulmi', 'Une']);
  });
});
