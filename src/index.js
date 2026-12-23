import { WORDS, ALLOW } from './words.js'

const LEVELS = { strong: 4, medium: 3, mild: 2, max: 1 }

// Endings, compared without diacritics (ə→e, ı→i, ş→s …) and without double letters.
const NOUN = 'lar|ler|i|u|si|su|im|um|in|un|imiz|umuz|iniz|unuz|nin|nun|a|e|ya|ye|na|ne|ni|nu|da|de|ta|te|dan|den|tan|ten|nan|nen|daki|deki|la|le|ca|ce|casina|cesine|siz|suz|li|lu|liq|lik|luq|luk|lig|lug|liy|luy|ci|cu|dir|dur|tir|tur|di|du|ti|tu|mis|mus|am|em|yam|yem|san|sen|siniz|sunuz|iq|ik|uq|uk|yiq|yik|iv|uv|ki'
const VERB = NOUN + '|ir|er|irem|erem|irik|erik|dim|din|dik|me|mek|meye|mey|ib|ecek|eceg|ecey|ecem|ey|eyim|is|il|en|sin|sinler|sem|sek|mir|mirem|mez'
const MAX_SPAN = 32 // longest stretch one match may cover; keeps hostile input fast
const NOUN_RE = new RegExp(`^(?:${NOUN})*$`)
const VERB_RE = new RegExp(`^(?:${VERB})*$`)

// What the writer may have meant by a character. A plain letter may stand for the
// Azerbaijani one (s for ş), never the other way round: "şikayət" cannot match "sik".
const LATIN = { ə: 'e', ı: 'i', s: 'sş', c: 'cç', g: 'gğ', o: 'oö', u: 'uü', w: 'şv', '1': 'il', '3': 'e', '4': 'a', '0': 'oö', '5': 'sş', '7': 't', '8': 'b', '9': 'gq', '@': 'a', $: 'sş', '€': 'e', '!': 'i' }
const CYRILLIC = {
  а: 'a', б: 'b', в: 'v', г: 'qgğ', ғ: 'ğ', д: 'd', е: 'e', ё: 'oö', ә: 'e', ж: 'j', з: 'z', и: 'i', і: 'i', ы: 'i', й: 'y', ј: 'y', к: 'k',
  ҝ: 'g', л: 'l', м: 'm', н: 'n', о: 'oö', ө: 'ö', п: 'p', р: 'r', с: 's', ѕ: 's', т: 't', у: 'uü', ү: 'ü', ф: 'f', х: 'x', һ: 'h', ч: 'ç', ҹ: 'c', ш: 'ş', щ: 'ş', э: 'e',
}
// In a word that mixes both alphabets, a letter may also be used for its shape.
const SHAPE = { а: 'a', в: 'b', е: 'e', к: 'k', м: 'm', н: 'h', о: 'oö', р: 'p', с: 'cç', т: 't', у: 'y', х: 'x', c: 's', p: 'r', y: 'uü', h: 'n', b: 'v' }
const COMPOSED = { 'c\u0327': 'ç', 's\u0327': 'ş', 'o\u0308': 'ö', 'u\u0308': 'ü', 'g\u0306': 'ğ' }

const PLAIN = { ş: 's', ç: 'c', ğ: 'g', ö: 'o', ü: 'u' }
const YOTATED = { я: 'а', ю: 'у' } // read as two letters: й + а
const SKIP = /[ьъ\p{M}\p{Cf}\u3164\u115F\u1160\u2800]/iu
const LETTER = /\p{L}/u
const DIGIT = /\p{Nd}/u
const AZ_LETTER = /[əışçğöü]/
const canonical = (word) => word.replace(/İ/g, 'i').toLowerCase().replace(/ə/g, 'e').replace(/ı/g, 'i')
const collapse = (word) => word.replace(/(.)\1+/gu, '$1')

/** "[qg]öt" → ["qöt", "göt"], "qhbə?" → ["qhb", "qhbə"] */
function expand(pattern) {
  let out = ['']
  for (const [, set, one, optional] of pattern.matchAll(/(?:\[([^\]]+)\]|(.))(\?)?/gu)) {
    const choices = [...(set ?? one)]
    if (optional) choices.push('')
    out = out.flatMap((head) => choices.map((c) => head + c))
  }
  return out
}

const node = () => ({ next: new Map(), ends: [] })

function insert(root, word, end) {
  let at = root
  for (const c of word) {
    if (!at.next.has(c)) at.next.set(c, node())
    at = at.next.get(c)
  }
  at.ends.push(end)
}

function compile(words, allow) {
  const trie = node()
  const allowed = node()
  for (const entry of words) {
    for (const mode of ['root', 'verb', 'prefix', 'inside']) {
      for (const pattern of entry[mode] ?? []) {
        for (const word of new Set(expand(canonical(pattern)))) {
          insert(trie, entry.double ? word : collapse(word), { entry, mode: entry.exact ? 'exact' : mode, size: word.length })
        }
      }
    }
    for (const phrase of entry.phrase ?? []) {
      const parts = canonical(phrase).split(' ')
      const rest = parts.slice(1).map((part) => {
        const sub = node()
        for (const word of expand(part)) insert(sub, collapse(word), {})
        return sub
      })
      for (const word of new Set(expand(parts[0]))) insert(trie, collapse(word), { entry, mode: 'phrase', rest })
    }
  }
  for (const word of allow) insert(allowed, canonical(word), {})
  return { trie, allowed }
}

/** Splits text into words. Every character keeps its position in the original text. */
function scan(text) {
  const units = []
  let unit = []
  let at = 0
  const flush = () => {
    while (unit.length && (unit.at(-1).raw === '!' || unit.at(-1).any)) unit.pop()
    while (unit.length && (unit[0].raw === '!' || unit[0].any)) unit.shift()
    if (unit.some((c) => c.letter)) units.push(finish(unit))
    unit = []
  }
  for (const ch of text) {
    const start = at
    at += ch.length
    let raw = ch === 'İ' ? 'i' : ch.toLowerCase()
    if (SKIP.test(ch)) {
      const last = unit.at(-1)
      if (last) {
        last.raw = COMPOSED[last.raw + ch] ?? last.raw
        last.end = at
      }
      continue
    }
    if (raw > '\u007f' && !LATIN[raw] && !CYRILLIC[raw] && !PLAIN[raw]) raw = [...raw.normalize('NFKC').toLowerCase()][0]
    if (raw > '\u007f' && !LATIN[raw] && !CYRILLIC[raw] && !PLAIN[raw]) raw = [...raw.normalize('NFD')][0]
    if (YOTATED[raw]) {
      unit.push({ raw: 'й', letter: true, any: false, start, end: at })
      raw = YOTATED[raw]
    }
    const letter = LETTER.test(raw)
    const any = raw === '*' || raw === '#'
    const before = unit.length > 2 && unit.at(-1).raw === raw && unit.at(-2).raw === raw && unit.at(-1)
    if (before) before.end = at // the third repeat and later ones add nothing
    else if (letter || any || DIGIT.test(raw) || raw === '@' || raw === '$' || raw === '€' || raw === '!') unit.push({ raw, letter, any, start, end: at })
    else flush()
  }
  flush()
  return units
}

function finish(chars) {
  const cyrillic = chars.some((c) => CYRILLIC[c.raw])
  const mixed = cyrillic && chars.some((c) => c.raw >= 'a' && c.raw <= 'z')
  for (const c of chars) {
    c.may = CYRILLIC[c.raw] ?? LATIN[c.raw] ?? c.raw
    if (DIGIT.test(c.raw)) c.may += c.raw
    if (mixed && SHAPE[c.raw]) c.may += SHAPE[c.raw]
  }
  return { chars, native: chars.some((c) => AZ_LETTER.test(c.raw)) }
}

/** Follows the trie from `from` and calls found(end, i, loose) at each end; i is the next unread index. */
function walk(trie, chars, from, found) {
  const step = (at, i, last, loose, masked) => {
    for (const end of at.ends) found(end, i, loose)
    const c = chars[i]
    if (!c || i - from > MAX_SPAN) return
    if (c.any) {
      if (!masked) for (const [letter, next] of at.next) step(next, i + 1, letter, loose, true)
      if (i > from) step(at, i + 1, last, loose, masked)
      return
    }
    for (const letter of c.may) {
      const next = at.next.get(letter)
      if (next) step(next, i + 1, letter, loose || (c.letter && letter in PLAIN && c.raw !== letter), masked)
    }
    if (last && c.may.includes(last)) step(at, i + 1, last, loose, masked) // siiik
    else if (c.raw === 'h' && (last === 'ş' || last === 'ç' || last === 'ğ')) step(at, i + 1, last, loose, masked) // sh, ch, gh
  }
  step(trie, from, '', false, false)
}

function ending(chars, from) {
  let rest = ''
  for (let i = from; i < chars.length; i++) if (!chars[i].any) rest += PLAIN[chars[i].may[0]] ?? (chars[i].raw === 'w' ? 's' : chars[i].may[0])
  return collapse(rest)
}

function trimDigits(chars) {
  let from = 0
  let to = chars.length
  while (from < to && !chars[from].letter) from++
  while (to > from && DIGIT.test(chars[to - 1].raw)) to--
  return [from, to]
}

function find(text, { trie, allowed }) {
  const units = scan(text)
  const hits = []

  const search = (unit, index, joinedAt = 0) => {
    const { chars, native } = unit
    const [letterStart, letterEnd] = trimDigits(chars)
    let safe = 0
    walk(allowed, chars, letterStart, (_, i) => { safe = Math.max(safe, i) })
    for (let from = 0; from < chars.length; from++) {
      if (from < safe && from >= letterStart) continue
      const first = from === 0 || from === letterStart
      if (joinedAt && !first) break
      walk(trie, chars, from, ({ entry, mode, size, rest }, i, loose) => {
        if (entry.strict && native && loose) return
        if (!first && mode !== 'inside') return
        if (joinedAt && (i <= joinedAt || size < 5 || mode === 'phrase')) return
        const letters = chars.slice(from, i).filter((c) => c.letter).length
        if (letters * 2 <= i - from && letters < 3) return // "51k", "s**"
        let last = chars[chars.length - 1]
        if (mode === 'exact' && i !== chars.length) return
        if (mode === 'root' || mode === 'verb') {
          const tail = i >= letterEnd ? '' : ending(chars.slice(0, letterEnd), i)
          if (!(mode === 'verb' ? VERB_RE : NOUN_RE).test(tail)) return
        }
        if (mode === 'phrase') {
          if (i !== chars.length) return
          for (let k = 0; k < rest.length; k++) {
            const next = units[index + 1 + k]
            let ok = false
            if (next) walk(rest[k], next.chars, 0, (_, j) => { ok ||= k === rest.length - 1 || j === next.chars.length })
            if (!ok) return
            last = next.chars.at(-1)
          }
        }
        hits.push({ start: chars[0].start, end: last.end, entry })
      })
    }
  }

  for (let u = 0; u < units.length; u++) {
    search(units[u], u)
    // s i k t i r
    if (units[u].chars.length === 1 && units[u - 1]?.chars.length !== 1) {
      let end = u
      while (units[end]?.chars.length === 1) end++
      if (end - u >= 3) search(finish(units.slice(u, end).flatMap((x) => x.chars)), u)
    }
    // sik dir
    const size = units[u].chars.length
    if (size >= 3 && size <= 4 && units[u + 1]) search(finish([...units[u].chars, ...units[u + 1].chars]), u, size)
  }
  return hits
}

export function createFilter({ level = 'strong', categories, allow = [], block = [] } = {}) {
  if (!LEVELS[level]) throw new TypeError(`level must be one of: ${Object.keys(LEVELS).join(', ')}`)
  const words = WORDS.filter((w) => LEVELS[w.level] >= LEVELS[level] && (!categories || categories.includes(w.category)))
  for (const word of block) words.push({ id: word, level: 'strong', category: 'custom', ...(/\s/.test(word) ? { phrase: [word] } : { root: [word] }) })
  const compiled = compile(words, [...ALLOW, ...allow])

  /** @returns every match, in reading order, without overlaps */
  const matches = (text) => {
    if (typeof text !== 'string' || !text) return []
    const hits = find(text, compiled).sort((a, b) => a.start - b.start || b.end - a.end || LEVELS[b.entry.level] - LEVELS[a.entry.level])
    const out = []
    for (const { start, end, entry } of hits) {
      if (out.length && start < out.at(-1).end) continue
      out.push({ text: text.slice(start, end), start, end, word: entry.id, level: entry.level, category: entry.category })
    }
    return out
  }
  return {
    check(text) {
      const found = matches(text)
      return { ok: found.length === 0, matches: found }
    },
    isClean: (text) => matches(text).length === 0,
    mask(text, char = '*') {
      let out = ''
      let at = 0
      for (const { start, end, text: word } of matches(text)) {
        out += text.slice(at, start) + word.replace(/\S/gu, char)
        at = end
      }
      return at ? out + text.slice(at) : text
    },
  }
}

const standard = createFilter()
export const check = standard.check
export const isClean = standard.isClean
export const mask = standard.mask
