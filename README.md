# name-day-calendar

Module for providing lists of the official names in a calendar by specific country. Name by day with additional options (e.g.by sex). It contains the name's database, the handlers, and the types for TypeScript.

[![Version](https://img.shields.io/npm/v/name-day-calendar.svg)](https://npmjs.org/package/name-day-calendar)
[![Downloads/week](https://img.shields.io/npm/dw/name-day-calendar.svg)](https://npmjs.org/package/name-day-calendar)
[![License](https://img.shields.io/npm/l/name-day-calendar.svg)](https://github.com/peterknezek/name-day-calendar/blob/master/package.json)

## Install

```
npm install name-day-calendar
```

_"name-day-calendar"_ is published as an ES module only and needs Node.js 20.19+ or 22.12+. On those versions CommonJS code can still load it with `require("name-day-calendar")`.

## Supported Countries

If you are missing name days from your country please consider [CONTRIBUTING](https://github.com/peterknezek/name-day-calendar/blob/main/CONTRIBUTING.md).

<!-- One line per country, separated by blank lines, so that pull requests adding different countries don't conflict. -->

- **AT**: Österreich (495 names)

- **BE**: België / Belgique (702 names)

- **BG**: България (142 names)

- **CY**: Κύπρος (392 names)

- **CZ**: Česká republika (445 names)

- **DE**: Deutschland (707 names)

- **DK**: Danmark (350 names)

- **EE**: Eesti (1111 names)

- **ES**: España (647 names)

- **FI**: Suomi (826 names)

- **FR**: France (356 names)

- **GR**: Ελλάδα (388 names)

- **HR**: Hrvatska (592 names)

- **HU**: Magyarország (487 names)

- **IE**: Éire / Ireland (299 names)

- **IT**: Italia (520 names)

- **LT**: Lietuva (1551 names)

- **LU**: Lëtzebuerg (277 names)

- **LV**: Latvija (1032 names)

- **MT**: Malta (82 names)

- **NL**: Nederland (399 names)

- **PL**: Polska (1059 names)

- **PT**: Portugal (500 names)

- **RO**: România (233 names)

- **SE**: Sverige (627 names)

- **SI**: Slovenija (492 names)

- **SK**: Slovenská republika (467 names)

## Usage

To avoid big bundle size. Data are splited by a country, month, and sex to support the tree shaking.

# API

## `getNameOnDate`

- Return the array of names related to the provided date.

Function's parameters:

```ts
async function getNameOnDate(
  date: `${Month}-${Day}` | Date,
  options?: {
    lang?: CountryCode; // e.g. 'SK', 'CZ', 'PL' (see Supported Countries)
    sex?: 'male' | 'female';
  },
);
```

Examples:

```ts
import { getNameOnDate } from 'name-day-calendar';

// get all name days for a specific date (don’t forget the months are 0-indexed in JS)
const name: string[] = await getNameOnDate(new Date(1988, 5, 29));

// get all name days on a specific date and just for Slovakia.
const name: string[] = await getNameOnDate('6-30', { lang: 'SK' });

// get all name days on a specific date and just for the Czech Republic.
const name: string[] = await getNameOnDate('6-29', { lang: 'CZ' }); // ['Petr', 'Pavel']

// get all name days on a specific date and just for Spain.
const name: string[] = await getNameOnDate('10-12', { lang: 'ES' }); // ['Serafín', 'Pilar']

// get all name days on a specific date and just for Hungary.
const name: string[] = await getNameOnDate('8-20', { lang: 'HU' }); // ['István']

// get all name days on a specific date and just for Austria.
const name: string[] = await getNameOnDate('11-15', { lang: 'AT' }); // ['Leopold', 'Albert']

// get all name days on a specific date and just for Poland.
const name: string[] = await getNameOnDate('6-29', { lang: 'PL' }); // ['Piotr', 'Paweł']

// get all name days on a specific date, just for Slovakia, and just male-specific names
const name: string[] = await getNameOnDate('6-30', { sex: 'male', lang: 'SK' });
```

Response:

```
['Peter', 'Pavol', 'Petra']
```

## `getNamesByMonth`

- Returns an object with dates and names related to the provided month.

Function parameters:

```ts
async function getNamesByMonth(options: {
  month: number; // 1-12
  lang?: CountryCode; // e.g. 'SK', 'CZ', 'PL' (see Supported Countries)
  sex?: 'male' | 'female';
});
```

Examples:

```ts
import { getNamesByMonth } from 'name-day-calendar';

// get all names for a specific month
const names = await getNamesByMonth({ month: 6 });

// get all names for a specific month, but just for Slovakia
const names = await getNamesByMonth({ month: 6, lang: 'SK' });

// get all names for a specific month, just for Slovakia and the male gender
const names = await getNamesByMonth({ month: 6, sex: 'male', lang: 'SK' });
```

Response:

```
{
  '6-1': [...],
  ...
  '6-30': ['Peter', 'Pavol', 'Petra'],
}
```

## Contribution and License Agreement

You like to contribute please read [CONTRIBUTING.md](https://github.com/peterknezek/name-day-calendar/blob/main/CONTRIBUTING.md).

If you contribute code to this project, you are implicitly allowing your
code to be distributed under the MIT license. You are also implicitly
verifying that all code is your original work or correctly attributed
with the source of its origin and license.

See [LICENSE](https://github.com/peterknezek/name-day-calendar/blob/main/LICENSE) for more information.
