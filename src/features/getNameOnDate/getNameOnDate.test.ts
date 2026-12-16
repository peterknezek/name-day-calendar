import { describe, expect, test } from 'bun:test';

import namedays_hu_f_3 from '../../data/3/f/HU.json' with { type: 'json' };
import namedays_hu_m_3 from '../../data/3/m/HU.json' with { type: 'json' };
import namedays_cz_f from '../../data/6/f/CZ.json' with { type: 'json' };
import namedays_pl_f from '../../data/6/f/PL.json' with { type: 'json' };
import namedays_f from '../../data/6/f/SK.json' with { type: 'json' };
import namedays_cz_m from '../../data/6/m/CZ.json' with { type: 'json' };
import namedays_pl_m from '../../data/6/m/PL.json' with { type: 'json' };
import namedays_m from '../../data/6/m/SK.json' with { type: 'json' };
import namedays_es_f_10 from '../../data/10/f/ES.json' with { type: 'json' };
import namedays_es_m_10 from '../../data/10/m/ES.json' with { type: 'json' };
import namedays_at_f_11 from '../../data/11/f/AT.json' with { type: 'json' };
import namedays_at_m_11 from '../../data/11/m/AT.json' with { type: 'json' };
import { ECountryCode, type TStringDate } from '../../types/index.js';
import { getNameOnDate } from './getNameOnDate.js';

/**
 * Names of every supported country for a date, in the order the data loader merges them
 * (countries in reverse order, male names before female names). Country-specific tests live in
 * `getNameOnDate.<country code>.test.ts`, so adding a country doesn't touch this file.
 */
const namesOfAllCountries = async (date: TStringDate | Date) => {
  const perCountry = await Promise.all(
    Object.values(ECountryCode).map(async (lang) => [
      ...((await getNameOnDate(date, { lang, sex: 'male' })) ?? []),
      ...((await getNameOnDate(date, { lang, sex: 'female' })) ?? []),
    ]),
  );
  return perCountry.reverse().flat();
};

describe('Should return name if date is provided as string', () => {
  test('without options', async () => {
    expect(await getNameOnDate('6-29')).toEqual(await namesOfAllCountries('6-29'));
    expect(await getNameOnDate('6-29')).toEqual(expect.arrayContaining(['Peter', 'Pavol', 'Petra']));
  });
  test('with option defined specific language and sex', async () => {
    expect(await getNameOnDate('6-29', { lang: 'SK', sex: 'female' })).toEqual(namedays_f['6-29']);
  });
});

describe('Should return date if in date format', () => {
  test('without options', async () => {
    // Months are 0-indexed in JS
    const date = new Date(1988, 5, 29);
    expect(await getNameOnDate(date)).toEqual(await namesOfAllCountries(date));
  });
  test('with option defined specific language and sex', async () => {
    // Months are 0-indexed in JS
    const date = new Date(1988, 5, 29);
    expect(await getNameOnDate(date, { lang: 'SK', sex: 'male' })).toEqual(namedays_m['6-29']);
  });
});

describe('Should return names for Czech Republic', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'CZ' })).toEqual(['Petr', 'Pavel']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('6-18', { lang: 'CZ', sex: 'female' })).toEqual(namedays_cz_f['6-18']);
    expect(await getNameOnDate('6-18', { lang: 'CZ', sex: 'male' })).toEqual(namedays_cz_m['6-18']);
    expect(await getNameOnDate('6-18', { lang: 'CZ', sex: 'female' })).toEqual(['Milana']);
    expect(await getNameOnDate('6-18', { lang: 'CZ', sex: 'male' })).toEqual(['Milan']);
  });
});

describe('Should return names for Spain', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'ES' })).toEqual(['Pedro', 'Pablo']);
    expect(await getNameOnDate('3-19', { lang: 'ES' })).toEqual(['José', 'Josefa']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('10-12', { lang: 'ES', sex: 'female' })).toEqual(namedays_es_f_10['10-12']);
    expect(await getNameOnDate('10-12', { lang: 'ES', sex: 'male' })).toEqual(namedays_es_m_10['10-12']);
    expect(await getNameOnDate('10-12', { lang: 'ES', sex: 'female' })).toEqual(['Pilar']);
    expect(await getNameOnDate('10-12', { lang: 'ES', sex: 'male' })).toEqual(['Serafín']);
  });
  test('Marian feast names', async () => {
    expect(await getNameOnDate(new Date(2024, 6, 16), { lang: 'ES' })).toEqual(['Carmelo', 'Carmen']);
    expect(await getNameOnDate('9-24', { lang: 'ES', sex: 'female' })).toEqual(['Mercedes']);
  });
});

describe('Should return names for Hungary', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'HU' })).toEqual(['Péter', 'Pál']);
    expect(await getNameOnDate('8-20', { lang: 'HU' })).toEqual(['István']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('3-24', { lang: 'HU', sex: 'female' })).toEqual(namedays_hu_f_3['3-24']);
    expect(await getNameOnDate('3-24', { lang: 'HU', sex: 'male' })).toEqual(namedays_hu_m_3['3-24']);
    expect(await getNameOnDate('3-24', { lang: 'HU', sex: 'female' })).toEqual(['Karina']);
    expect(await getNameOnDate('3-24', { lang: 'HU', sex: 'male' })).toEqual(['Gábor']);
  });
  test('uses regular (non-leap) year dates', async () => {
    expect(await getNameOnDate(new Date(2024, 1, 24), { lang: 'HU' })).toEqual(['Mátyás']);
    expect(await getNameOnDate('2-29', { lang: 'HU' })).toBeUndefined();
  });
});

describe('Should return names for Austria', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'AT' })).toEqual(['Peter', 'Paul']);
    expect(await getNameOnDate('5-4', { lang: 'AT' })).toEqual(['Florian']);
    expect(await getNameOnDate('9-24', { lang: 'AT' })).toEqual(['Rupert', 'Virgil']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('11-15', { lang: 'AT', sex: 'male' })).toEqual(namedays_at_m_11['11-15']);
    expect(await getNameOnDate('11-15', { lang: 'AT', sex: 'female' })).toEqual(namedays_at_f_11['11-15']);
    expect(await getNameOnDate('11-15', { lang: 'AT', sex: 'male' })).toEqual(['Leopold', 'Albert']);
    expect(await getNameOnDate('11-15', { lang: 'AT', sex: 'female' })).toEqual([]);
    expect(await getNameOnDate('11-16', { lang: 'AT', sex: 'female' })).toEqual(['Margarete']);
  });
  test('in date format', async () => {
    // Months are 0-indexed in JS
    expect(await getNameOnDate(new Date(2024, 9, 13), { lang: 'AT' })).toEqual(['Koloman', 'Eduard']);
  });
});

describe('Should return names for Poland', () => {
  test('with language only', async () => {
    expect(await getNameOnDate('6-29', { lang: 'PL' })).toEqual(['Piotr', 'Paweł']);
    expect(await getNameOnDate(new Date(1988, 11, 24), { lang: 'PL' })).toEqual(['Adam', 'Ewa', 'Irmina']);
  });
  test('with language and sex', async () => {
    expect(await getNameOnDate('6-15', { lang: 'PL', sex: 'female' })).toEqual(namedays_pl_f['6-15']);
    expect(await getNameOnDate('6-15', { lang: 'PL', sex: 'male' })).toEqual(namedays_pl_m['6-15']);
    expect(await getNameOnDate('6-15', { lang: 'PL', sex: 'female' })).toEqual(['Jolanta']);
    expect(await getNameOnDate('6-15', { lang: 'PL', sex: 'male' })).toEqual(['Wit', 'Witold']);
  });
  test('on leap day', async () => {
    expect(await getNameOnDate('2-29', { lang: 'PL' })).toEqual(['Dobronieg', 'Roman']);
  });
});
