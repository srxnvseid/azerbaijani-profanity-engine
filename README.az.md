<img src="docs/logo.svg" width="88" alt="azerbaijani-profanity-engine logo">

# azerbaijani-profanity-engine

Azərbaycan dilində yazılmış mətndə söyüşləri tapır. Sadə qaydalarla işləyir: süni intellekt, internet sorğusu və əlavə paket yoxdur. Brauzerdə və Node 18+ ilə işləyir.

[English](README.md)

## 1. Quraşdırın

```sh
npm install github:srxnvseid/azerbaijani-profanity-engine
```

Heç nə quraşdırmadan, birbaşa veb səhifədə də işlədə bilərsiniz:

```html
<script type="module">
  import { check } from 'https://cdn.jsdelivr.net/gh/srxnvseid/azerbaijani-profanity-engine@v0.2.0/src/index.js'
</script>
```

## 2. Mətni yoxlayın

```js
import { check, isClean, mask } from 'azerbaijani-profanity-engine'

isClean('Salam, necəsən?')  // true
check(text)                 // { ok, matches }
mask(text)                  // həmin mətn, söyüşlərin yerində ***
```

`check` nəyin və harada tapıldığını göstərir:

```js
const result = check(text)

if (!result.ok) {
  showError(`Bu sözü dəyişin: ${result.matches[0].text}`)
}
```

## 3. Səviyyəni seçin

| Səviyyə | Nə tapılır | Harada uyğundur |
|---|---|---|
| `strong` (standart) | Yalnız ağır söyüşlər | Elan saytı, şərhlər |
| `medium` | Üstəgəl təhqirlər | Çat, oyun |
| `mild` | Üstəgəl yüngül təhqirlər | Məktəb və uşaq tətbiqləri |
| `max` | Üstəgəl adi mənası da olan təhqirlər, məsələn `heyvan` | Hər nəticəni insan yoxlayırsa |

```js
import { createFilter } from 'azerbaijani-profanity-engine'

const filter = createFilter({
  level: 'medium',
  allow: ['got'],       // həmişə keçən sözlər
  block: ['filankəs'],  // öz sözləriniz, şəkilçilər avtomatik tanınır
})

filter.isClean('Filankəsin evi')  // false
```

## Şübhə olanda bildirir

Söyüşü buraxmaq səhv xəbərdarlıqdan pisdir. Ona görə bu filtr şübhəli sözü də bildirir: söz əsasən söyüş kimi işlənirsə, nadir təmiz mənası olsa belə, tapılır.

Yəni bəzən təmiz söz də tutula bilər. Buna hazır olun:

- İstifadəçiyə mətni düzəldib yenidən göndərmək imkanı verin. Bir nəticəyə görə heç kimi bloklamayın.
- Sizə lazım olan təmiz sözləri `allow` siyahısına yazın.
- `max` səviyyəsini yalnız çoxlu səhv xəbərdarlığa razısınızsa seçin.

Gündəlik sözlər yenə qorunur: hər dəyişiklik [təmiz sözlər siyahısı](test/clean.txt) ilə yoxlanır.

## 4. Məsləhətlər

- Mətni serverdə də yoxlayın. Yalnız brauzerdə olan yoxlamadan yan keçmək asandır.
- Yoxlamadan əvvəl mətnin uzunluğunu məhdudlaşdırın.
- İstifadəçiyə hansı sözün tapıldığını göstərin ki, düzəldə bilsin.
- İlk həftə nəticələri yalnız qeyd edin, sonra bloklamağa başlayın.

## Kömək edin

Təmiz söz bloklanır, yoxsa söyüş keçir? [Bizə yazın](https://github.com/srxnvseid/azerbaijani-profanity-engine/issues).

Özünüz söz əlavə etmək üçün:

1. Sözü [`src/words.js`](src/words.js) faylına yazın.
2. Ona oxşayan təmiz sözləri [`test/clean.txt`](test/clean.txt) faylına əlavə edin.
3. `npm test` əmrini işlədin. Geniş işlənən təmiz söz tutulursa, yeni sözü dəqiqləşdirin və ya `max` səviyyəsinə keçirin.

## Təşəkkür

[terrible10day](https://github.com/Terrible10day)

## Lisenziya

[MIT](LICENSE)
