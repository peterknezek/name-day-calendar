import { describe, expect, test } from 'bun:test';

import namedays_se_f from '../../data/6/f/SE.json' with { type: 'json' };
import namedays_se_m from '../../data/6/m/SE.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Sweden', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'SE' })).toEqual(['Peter', 'Petra']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('6-29', { lang: 'SE', sex: 'female' })).toEqual(namedays_se_f['6-29']);
    expect(await getNameOnDate('6-29', { lang: 'SE', sex: 'male' })).toEqual(namedays_se_m['6-29']);
    expect(await getNameOnDate('1-3', { lang: 'SE', sex: 'female' })).toEqual(['Alfrida']);
    expect(await getNameOnDate('1-3', { lang: 'SE', sex: 'male' })).toEqual(['Alfred']);
    expect(await getNameOnDate('12-23', { lang: 'SE', sex: 'male' })).toEqual(['Adam']);
    expect(await getNameOnDate('12-24', { lang: 'SE', sex: 'female' })).toEqual(['Eva']);
  });
  test('with Swedish diacritics', async () => {
    expect(await getNameOnDate('11-11', { lang: 'SE' })).toEqual(['Mårten']);
    expect(await getNameOnDate('9-12', { lang: 'SE', sex: 'female' })).toContain('Åsa');
  });
  test('without names on a feast day', async () => {
    expect(await getNameOnDate('6-24', { lang: 'SE' })).toBeUndefined();
  });
});
