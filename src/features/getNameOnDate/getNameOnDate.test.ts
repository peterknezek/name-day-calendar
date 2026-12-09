import { describe, expect, test } from 'vitest';

import namedays_cz_f from '../../data/6/f/CZ.json';
import namedays_f from '../../data/6/f/SK.json';
import namedays_cz_m from '../../data/6/m/CZ.json';
import namedays_m from '../../data/6/m/SK.json';
import namedays_es_f_10 from '../../data/10/f/ES.json';
import namedays_es_m_10 from '../../data/10/m/ES.json';
import { getNameOnDate } from './getNameOnDate';

describe('Should return name if date is provided as string', () => {
  test('without options', async () => {
    expect(await getNameOnDate('6-29')).toEqual(['Peter', 'Pavol', 'Petra', 'Pedro', 'Pablo', 'Petr', 'Pavel']);
  });
  test('with option defined specific language and sex', async () => {
    expect(await getNameOnDate('6-29', { lang: 'SK', sex: 'female' })).toEqual(namedays_f['6-29']);
  });
});

describe('Should return date if in date format', () => {
  test('without options', async () => {
    // Months are 0-indexed in JS
    const date = new Date(1988, 5, 29);
    expect(await getNameOnDate(date)).toEqual(['Peter', 'Pavol', 'Petra', 'Pedro', 'Pablo', 'Petr', 'Pavel']);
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
