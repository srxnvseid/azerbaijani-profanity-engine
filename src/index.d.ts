export type Level = 'strong' | 'medium' | 'mild' | 'max'
export type Category = 'profanity' | 'sexual' | 'insult' | 'slur' | 'custom'

export interface Match {
  /** The text as written. */
  text: string
  start: number
  end: number
  /** The dictionary word that matched. */
  word: string
  level: Level
  category: Category
}

export interface Options {
  /** Lowest level to report. "strong" (default) reports only strong words, "max" reports everything, including insults that are also ordinary words. */
  level?: Level
  /** Only these categories. Default: all. */
  categories?: Exclude<Category, 'custom'>[]
  /** Words that are always fine, including every word that starts with them. */
  allow?: string[]
  /** Your own words. Azerbaijani endings are added automatically. */
  block?: string[]
}

export interface Filter {
  check(text: string): { ok: boolean; matches: Match[] }
  isClean(text: string): boolean
  /** Replaces every letter of a match. Default character: "*". */
  mask(text: string, char?: string): string
}

export function createFilter(options?: Options): Filter
export const check: Filter['check']
export const isClean: Filter['isClean']
export const mask: Filter['mask']
