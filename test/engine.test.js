import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { check, createFilter, isClean, mask } from '../src/index.js'

const mild = createFilter({ level: 'mild' })
const list = (text) => text.trim().split(/\s*\|\s*/)

test('everyday words pass at every level, alone and in a row', () => {
  const lines = readFileSync(new URL('./clean.txt', import.meta.url), 'utf8').split('\n').filter((l) => l && !l.startsWith('#'))
  for (const line of lines) {
    for (const text of [line, ...line.split(/\s+/)]) assert.deepEqual(mild.check(text).matches, [], text)
  }
})

test('whole sentences pass', () => {
  for (const text of ['Motosiklet təmiri, valik ilə rəngləmə', 'Da saxlanması vacibdir', 'Quş qəfəsi satılır', 'Mənə nəsə lazımdır', 'Qapıya mıx soxdum']) {
    assert.ok(mild.isClean(text), text)
  }
})

test('strong words are caught in any spelling', () => {
  const words = list(`sikdir | siktir | s i k t i r | s.i.k.t.i.r | siiiktir | s1ktir | 5iktir | s*ktir | sik tir | сиктир | cиктир | si\u200bktir | sik123 |
    göt | got | g0tveren | ҝөтверән | qəhbə | qehbe | q@hbe | amcıq | amciq | yarraq | daşşaq | dashshaq | oğraş | ogras | ogrash | ograw | пејсәр |
    peys3r | dəyyus | gicdıllaq | qandon | qancıq | piç | puşt | ibnə | petux | dalbayob | blyat | naxuy | amına qoyum | ananı sikim | ağzına sıçım`)
  for (const word of words) assert.equal(isClean(word), false, word)
})

test('endings are recognised', () => {
  for (const word of list('götdəki | puştdakı | puştcasına | puştumuzdan | oğraşlarınızdan | peysərliyi | sikəcəm | yarrağıma | piçlər')) {
    assert.equal(isClean(word), false, word)
  }
})

test('levels include the stronger ones', () => {
  const medium = createFilter({ level: 'medium' })
  assert.ok(isClean('şərəfsiz') && isClean('axmaq'))
  assert.ok(!medium.isClean('şərəfsiz') && medium.isClean('axmaq'))
  assert.ok(!mild.isClean('axmaq') && !mild.isClean('sikdir'))
  assert.throws(() => createFilter({ level: 'nope' }), TypeError)
})

test('max adds insults that are also ordinary words', () => {
  const max = createFilter({ level: 'max' })
  for (const word of list('eşşək | zibil | cırıq | dələduz')) assert.ok(mild.isClean(word) && !max.isClean(word), word)
  for (const word of list('maliyyə | malik | dəlil | get-gedə | Məmmədəli | pozğunluq')) assert.ok(max.isClean(word), word)
})

test('Russian, Turkish and English swears used in Azerbaijan', () => {
  for (const word of list('бля | шлюха | заебал | похуй | zaebal | kaltak | hassiktir | motherfucker | bitch')) assert.equal(isClean(word), false, word)
})

test('words of each level', () => {
  const medium = createFilter({ level: 'medium' })
  for (const word of list('sikdiyimin | yekəgöt | prostitutka | başına işəyim | dalıva soxum')) assert.equal(isClean(word), false, word)
  for (const word of list('soxasox | osturub | domalt | köpoğlu | it oğlu | itin qızı | soysuz | zatı qırıq | çurka | сволочь')) assert.ok(isClean(word) && !medium.isClean(word), word)
  for (const word of list('sərsəm | dangalaq | başı xarab | gəbərsin | cəhənnəm ol | qırışmal')) assert.ok(medium.isClean(word) && !mild.isClean(word), word)
})

test('categories, allow and block', () => {
  assert.ok(createFilter({ categories: ['slur'] }).isClean('sikdir'))
  assert.ok(createFilter({ allow: ['got'] }).isClean('I got it'))
  const own = createFilter({ block: ['filankəs', 'pis söz'] })
  assert.equal(own.check('Filankəsin evi').matches[0].category, 'custom')
  assert.ok(!own.isClean('bu pis sözdür'))
})

test('positions point into the original text', () => {
  for (const text of ['İİ 😀 sən oğraşsan!', 'o\u0308 qe\u0301 oğraş']) {
    const [m] = check(text).matches
    assert.equal(text.slice(m.start, m.end), m.text)
    assert.equal(m.word, 'oğraş')
  }
  assert.equal(mask('Sən oğraşsan, dayı'), 'Sən ********, dayı')
  assert.equal(mask('Salam'), 'Salam')
})

test('odd and hostile input', () => {
  for (const value of ['', ' ', '***', '!!!', '123', null, undefined, 5]) assert.deepEqual(check(value).matches, [])
  const start = performance.now()
  for (const part of ['s', 'si', 's*', 's ', 'sik ', 'а1', '*']) check(part.repeat(5000))
  assert.ok(performance.now() - start < 5000)
})
