import { describe, expect, test } from 'bun:test';

import namedays_ie_m from '../../data/7/m/IE.json' with { type: 'json' };
import namedays_ie_f from '../../data/11/f/IE.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Ireland', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'IE' })).toEqual(['Peter', 'Paul']);
    expect(await getNameOnDate('3-17', { lang: 'IE' })).toEqual(['Patrick', 'Pádraig']);
    expect(await getNameOnDate('2-1', { lang: 'IE' })).toEqual(['Brigid', 'Bríd']);
    expect(await getNameOnDate('6-9', { lang: 'IE' })).toEqual(['Columba', 'Colm', 'Ephrem']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('7-26', { lang: 'IE', sex: 'male' })).toEqual(namedays_ie_m['7-26']);
    expect(await getNameOnDate('7-26', { lang: 'IE', sex: 'male' })).toEqual(['Joachim']);
    expect(await getNameOnDate('7-26', { lang: 'IE', sex: 'female' })).toEqual(['Anne']);
    expect(await getNameOnDate('11-22', { lang: 'IE', sex: 'female' })).toEqual(namedays_ie_f['11-22']);
    expect(await getNameOnDate('11-22', { lang: 'IE', sex: 'female' })).toEqual(['Cecilia', 'Síle']);
  });
  test('unisex name is returned for both sexes', async () => {
    expect(await getNameOnDate('1-13', { lang: 'IE', sex: 'male' })).toEqual(['Hilary']);
    expect(await getNameOnDate('1-13', { lang: 'IE', sex: 'female' })).toEqual(['Hilary']);
  });
});
