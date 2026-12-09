import mergeWith from 'lodash.mergewith';
import { describe, expect, test } from 'vitest';

import namedays_at_f from '../../data/6/f/AT.json';
import namedays_cz_f from '../../data/6/f/CZ.json';
import namedays_es_f from '../../data/6/f/ES.json';
import namedays_hu_f from '../../data/6/f/HU.json';
import namedays_pl_f from '../../data/6/f/PL.json';
import namedays_f from '../../data/6/f/SK.json';
import namedays_at_m from '../../data/6/m/AT.json';
import namedays_cz_m from '../../data/6/m/CZ.json';
import namedays_es_m from '../../data/6/m/ES.json';
import namedays_hu_m from '../../data/6/m/HU.json';
import namedays_pl_m from '../../data/6/m/PL.json';
import namedays_m from '../../data/6/m/SK.json';
import { customizerMergeOfCalendars } from '../../utils';
import { getNamesByMonth } from './getNamesByMonth';

/**
 * Merge calendars without mutating the imported JSON modules (they are shared with the data loader).
 */
const merge = (...calendars: object[]) =>
  calendars.reduce((acc, curr) => mergeWith(acc, structuredClone(curr), customizerMergeOfCalendars), {});

describe('Feature getNamesByMonth()', () => {
  describe('Should return names', () => {
    test('with all options', async () => {
      expect(await getNamesByMonth({ lang: 'SK', month: 6, sex: 'male' })).toEqual(namedays_m);
      expect(await getNamesByMonth({ lang: 'SK', month: 6, sex: 'female' })).toEqual(namedays_f);
      expect(await getNamesByMonth({ lang: 'CZ', month: 6, sex: 'male' })).toEqual(namedays_cz_m);
      expect(await getNamesByMonth({ lang: 'CZ', month: 6, sex: 'female' })).toEqual(namedays_cz_f);
      expect(await getNamesByMonth({ lang: 'ES', month: 6, sex: 'male' })).toEqual(namedays_es_m);
      expect(await getNamesByMonth({ lang: 'ES', month: 6, sex: 'female' })).toEqual(namedays_es_f);
      expect(await getNamesByMonth({ lang: 'HU', month: 6, sex: 'male' })).toEqual(namedays_hu_m);
      expect(await getNamesByMonth({ lang: 'HU', month: 6, sex: 'female' })).toEqual(namedays_hu_f);
      expect(await getNamesByMonth({ lang: 'AT', month: 6, sex: 'male' })).toEqual(namedays_at_m);
      expect(await getNamesByMonth({ lang: 'AT', month: 6, sex: 'female' })).toEqual(namedays_at_f);
      expect(await getNamesByMonth({ lang: 'PL', month: 6, sex: 'male' })).toEqual(namedays_pl_m);
      expect(await getNamesByMonth({ lang: 'PL', month: 6, sex: 'female' })).toEqual(namedays_pl_f);
    });
    test('without a gender', async () => {
      expect(await getNamesByMonth({ lang: 'SK', month: 6 })).toEqual(merge(namedays_f, namedays_m));
      expect(await getNamesByMonth({ lang: 'CZ', month: 6 })).toEqual(merge(namedays_cz_f, namedays_cz_m));
      expect(await getNamesByMonth({ lang: 'ES', month: 6 })).toEqual(merge(namedays_es_f, namedays_es_m));
      expect(await getNamesByMonth({ lang: 'HU', month: 6 })).toEqual(merge(namedays_hu_f, namedays_hu_m));
      expect(await getNamesByMonth({ lang: 'AT', month: 6 })).toEqual(merge(namedays_at_f, namedays_at_m));
      expect(await getNamesByMonth({ lang: 'PL', month: 6 })).toEqual(merge(namedays_pl_f, namedays_pl_m));
    });
    test('without a gender and language', async () => {
      expect(await getNamesByMonth({ month: 6 })).toEqual(
        merge(
          namedays_at_f,
          namedays_at_m,
          namedays_cz_f,
          namedays_cz_m,
          namedays_es_f,
          namedays_es_m,
          namedays_hu_f,
          namedays_hu_m,
          namedays_pl_f,
          namedays_pl_m,
          namedays_f,
          namedays_m,
        ),
      );
    });
  });
});
