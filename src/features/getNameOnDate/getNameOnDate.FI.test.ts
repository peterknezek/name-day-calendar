import { describe, expect, test } from 'bun:test';

import namedays_fi_f from '../../data/6/f/FI.json' with { type: 'json' };
import namedays_fi_m from '../../data/6/m/FI.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Finland', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'FI' })).toEqual(['Pekka', 'Petri', 'Peetu', 'Petra']);
    expect(await getNameOnDate('12-9', { lang: 'FI' })).toEqual(['Anna', 'Anne', 'Anni', 'Anu']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('6-16', { lang: 'FI', sex: 'female' })).toEqual(namedays_fi_f['6-16']);
    expect(await getNameOnDate('6-30', { lang: 'FI', sex: 'male' })).toEqual(namedays_fi_m['6-30']);
    expect(await getNameOnDate('6-16', { lang: 'FI', sex: 'female' })).toEqual(['Päivi', 'Päivikki', 'Päivä']);
    expect(await getNameOnDate('6-30', { lang: 'FI', sex: 'male' })).toEqual(['Päiviö', 'Päivö']);
  });
  test('unisex names are returned for both sexes', async () => {
    expect(await getNameOnDate('6-15', { lang: 'FI', sex: 'male' })).toEqual(['Vieno']);
    expect(await getNameOnDate('6-15', { lang: 'FI', sex: 'female' })).toEqual(['Mona', 'Vieno', 'Moona', 'Viena']);
  });
  test('day without a name', async () => {
    expect(await getNameOnDate('12-25', { lang: 'FI' })).toBeUndefined();
  });
});
