<img src="docs/logo.svg" width="88" alt="azerbaijani-profanity-engine logo">

# azerbaijani-profanity-engine

Finds swear words in Azerbaijani text. Plain rules: no AI, no network calls, no dependencies. Works in browsers and in Node 18+.

[Azərbaycanca](README.md) · English

## 1. Install

```sh
npm install github:srxnvseid/azerbaijani-profanity-engine
```

Or use it in a web page without installing anything:

```html
<script type="module">
  import { check } from 'https://cdn.jsdelivr.net/gh/srxnvseid/azerbaijani-profanity-engine@v0.2.0/src/index.js'
</script>
```

## 2. Check a text

```js
import { check, isClean, mask } from 'azerbaijani-profanity-engine'

isClean('Salam, necəsən?')  // true
check(text)                 // { ok, matches }
mask(text)                  // the same text, with swear words replaced by ***
```

`check` tells you what was found and where:

```js
const result = check(text)

if (!result.ok) {
  showError(`Please change this word: ${result.matches[0].text}`)
}
```

| Field of a match | Meaning |
|---|---|
| `text` | The word as the person wrote it |
| `start`, `end` | Its position in the text |
| `word` | The dictionary word it matched |
| `level` | `strong`, `medium`, `mild` or `max` |
| `category` | `profanity`, `sexual`, `insult`, `slur`, or `custom` for your own words |

## 3. Choose how strict it is

```js
import { createFilter } from 'azerbaijani-profanity-engine'

const filter = createFilter({
  level: 'medium',
  allow: ['got'],
  block: ['filankəs'],
})

filter.isClean('Filankəsin evi')  // false
```

| Setting | Meaning |
|---|---|
| `level` | `strong` (default): only heavy swearing. `medium`: also common insults. `mild`: also light insults. `max`: also insults that are ordinary words too, like `heyvan` (animal) |
| `categories` | Only these categories. Default: all |
| `allow` | Words that always pass, with everything that starts with them |
| `block` | Your own words. Azerbaijani endings are added for you |

Create the filter once and reuse it.

| You are building | Start with |
|---|---|
| A marketplace or a comment section | `strong` |
| A chat or a game | `medium`, with `mask` |
| A school or children's app | `mild` |
| A place where a person reviews every match | `max` |

## 4. Use it well

- Check on your server too. Anyone can skip a check that runs only in the browser.
- Limit the text length before you check it.
- Show the person which word was found, so they can fix it.
- For the first week, only log matches. Then turn on blocking.

## When in doubt, it reports

A missed swear word is worse than a false alarm, so this engine prefers false alarms. A word that is mostly used as a swear is reported even if it also has a rare clean meaning.

That means you will sometimes see a clean word reported. Plan for it:

- Let people edit their text and try again. Do not ban anyone because of one match.
- Pass clean words your users need in `allow`.
- Use `max` only if you accept many false alarms. It reports everyday words such as `heyvan`.

Common everyday words are still protected: every change is tested against [a list of them](test/clean.txt).

## What it handles

- Azerbaijani word endings
- Text typed without ə, ş, ı, ç, ğ, ö, ü
- Cyrillic letters, also mixed with Latin ones
- Russian, Turkish and English swear words that people in Azerbaijan often use
- Digits and symbols used as letters
- Spaces, dots and repeated letters inside a word

Everyday words that only look similar pass: `şikayət`, `pişik`, `motosiklet`, `damcıq`, `götürmək`.

## Limits

- It knows words, not meaning. A quote, a joke and an insult look the same.
- The English word `got` is reported, because it is also how many people type an Azerbaijani swear word. If your users write English, pass `allow: ['got']`.
- It does not look for threats, drugs, gambling, spam or adverts.

## Help improve it

Found a clean word that is blocked, or a swear word that passes? [Open an issue](https://github.com/srxnvseid/azerbaijani-profanity-engine/issues).

To add a word yourself:

1. Add it to [`src/words.js`](src/words.js). The top of the file explains the fields.
2. Add similar clean words to [`test/clean.txt`](test/clean.txt).
3. Run `npm test`. If a common clean word fails, narrow the new word or put it in `max`.

## Credits

Thanks to [terrible10day](https://github.com/Terrible10day).

## License

[MIT](LICENSE)
