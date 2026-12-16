import { TStringDate } from './calendar.js';

export interface DefaultExport<Content> {
  default: Content;
}

export type TFileContent = Record<TStringDate, string[]>;
