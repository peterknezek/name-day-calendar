import fs from 'fs';
import mergeWith from 'lodash.mergewith';
import path from 'path';
import { describe, expect, test } from 'bun:test';

import { ECountryCode, type TFileContent } from '../../types/index.js';
import { customizerMergeOfCalendars } from '../../utils/index.js';
import { getNamesByMonth } from './getNamesByMonth.js';

const MONTH = 6;
const countries = Object.values(ECountryCode);

/**
 * Read a generated data file directly, independently of the data loader.
 */
const load = (code: ECountryCode, sex: 'f' | 'm'): TFileContent =>
  JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, '../../data', `${MONTH}`, sex, `${code}.json`), 'utf8'));

/**
 * Merge calendars without mutating the inputs.
 */
const merge = (...calendars: TFileContent[]) =>
  calendars.reduce(
    (acc, curr) => mergeWith(acc, structuredClone(curr), customizerMergeOfCalendars),
    {} as TFileContent,
  );

describe('Feature getNamesByMonth()', () => {
  describe('Should return names', () => {
    test.each(countries)('with all options (%s)', async (lang) => {
      expect(await getNamesByMonth({ lang, month: MONTH, sex: 'male' })).toEqual(load(lang, 'm'));
      expect(await getNamesByMonth({ lang, month: MONTH, sex: 'female' })).toEqual(load(lang, 'f'));
    });
    test.each(countries)('without a gender (%s)', async (lang) => {
      expect(await getNamesByMonth({ lang, month: MONTH })).toEqual(merge(load(lang, 'f'), load(lang, 'm')));
    });
    test('without a gender and language', async () => {
      expect(await getNamesByMonth({ month: MONTH })).toEqual(
        merge(...countries.flatMap((code) => [load(code, 'f'), load(code, 'm')])),
      );
    });
  });
});
