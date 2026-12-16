import { describe, expect, test } from 'bun:test';

import namedays_ro_f from '../../data/11/f/RO.json' with { type: 'json' };
import namedays_ro_m from '../../data/11/m/RO.json' with { type: 'json' };
import { getNameOnDate } from './getNameOnDate.js';

describe('Should return names for Romania', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'RO' })).toEqual(['Petru', 'Pavel', 'Petre', 'Paul']);
    expect(await getNameOnDate('12-27', { lang: 'RO' })).toEqual(['Ștefan', 'Ștefania']);
    expect(await getNameOnDate('11-8', { lang: 'RO' })).toEqual(['Mihai', 'Mihail', 'Gabriel', 'Mihaela', 'Gabriela']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('11-8', { lang: 'RO', sex: 'female' })).toEqual(namedays_ro_f['11-8']);
    expect(await getNameOnDate('11-8', { lang: 'RO', sex: 'male' })).toEqual(namedays_ro_m['11-8']);
    expect(await getNameOnDate('11-8', { lang: 'RO', sex: 'female' })).toEqual(['Mihaela', 'Gabriela']);
    expect(await getNameOnDate('11-8', { lang: 'RO', sex: 'male' })).toEqual(['Mihai', 'Mihail', 'Gabriel']);
  });
});
