<img src="docs/logo.svg" width="88" alt="azerbaijani-profanity-engine loqosu">

# azerbaijani-profanity-engine

Azərbaycan dilində yazılmış mətndə söyüşləri tapır. Sadə qaydalarla işləyir: süni intellekt, internet sorğusu və əlavə paket yoxdur. Brauzerdə və Node 18+ ilə işləyir.

Azərbaycanca · [English](README.en.md)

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

| Nəticənin sahəsi | Mənası |
|---|---|
| `text` | Sözün istifadəçinin yazdığı forması |
| `start`, `end` | Mətndəki yeri |
| `word` | Lüğətdə uyğun gələn söz |
| `level` | `strong`, `medium`, `mild` və ya `max` |
| `category` | `profanity` (söyüş), `sexual` (cinsi), `insult` (təhqir), `slur` (alçaldıcı ad) və ya öz sözləriniz üçün `custom` |

## 3. Nə qədər sərt olacağını seçin

```js
import { createFilter } from 'azerbaijani-profanity-engine'

const filter = createFilter({
  level: 'medium',
  allow: ['got'],
  block: ['filankəs'],
})

filter.isClean('Filankəsin evi')  // false
```

| Seçim | Mənası |
|---|---|
| `level` | `strong` (standart): yalnız ağır söyüşlər. `medium`: üstəgəl geniş yayılmış təhqirlər. `mild`: üstəgəl yüngül təhqirlər. `max`: üstəgəl adi mənası da olan təhqirlər, məsələn `heyvan` |
| `categories` | Yalnız bu kateqoriyalar. Standart: hamısı |
| `allow` | Həmişə keçən sözlər və onlarla başlayan bütün sözlər |
| `block` | Öz sözləriniz. Azərbaycan dilinin şəkilçiləri avtomatik əlavə olunur |

Filtri bir dəfə yaradın və hər yerdə onu işlədin.

| Nə hazırlayırsınız | Nədən başlayın |
|---|---|
| Elan saytı və ya şərhlər | `strong` |
| Çat və ya oyun | `medium`, `mask` ilə birlikdə |
| Məktəb və ya uşaq tətbiqi | `mild` |
| Hər nəticəni insanın yoxladığı yer | `max` |

## 4. Düzgün istifadə edin

- Mətni serverdə də yoxlayın. Yalnız brauzerdə olan yoxlamadan yan keçmək asandır.
- Yoxlamadan əvvəl mətnin uzunluğunu məhdudlaşdırın.
- İstifadəçiyə hansı sözün tapıldığını göstərin ki, düzəldə bilsin.
- İlk həftə nəticələri yalnız qeyd edin, sonra bloklamağa başlayın.

## Şübhə olanda bildirir

Söyüşü buraxmaq səhv xəbərdarlıqdan pisdir. Ona görə bu filtr şübhəli sözü də bildirir: söz əsasən söyüş kimi işlənirsə, nadir təmiz mənası olsa belə, tapılır.

Yəni bəzən təmiz söz də tutula bilər. Buna hazır olun:

- İstifadəçiyə mətni düzəldib yenidən göndərmək imkanı verin. Bir nəticəyə görə heç kimi bloklamayın.
- Sizə lazım olan təmiz sözləri `allow` siyahısına yazın.
- `max` səviyyəsini yalnız çoxlu səhv xəbərdarlığa razısınızsa seçin. O, `heyvan` kimi gündəlik sözləri də bildirir.

Geniş işlənən gündəlik sözlər yenə qorunur: hər dəyişiklik [təmiz sözlər siyahısı](test/clean.txt) ilə yoxlanır.

## Nələri tanıyır

- Azərbaycan dilinin şəkilçilərini
- ə, ş, ı, ç, ğ, ö, ü hərfləri olmadan yazılmış mətni
- Kiril hərflərini, latın hərfləri ilə qarışıq yazılanda da
- Azərbaycanda tez-tez işlənən rus, türk və ingilis söyüşlərini
- Hərf yerinə yazılan rəqəm və işarələri
- Sözün içindəki boşluqları, nöqtələri və təkrarlanan hərfləri

Yalnız oxşar görünən gündəlik sözlər keçir: `şikayət`, `pişik`, `motosiklet`, `damcıq`, `götürmək`.

## Nələri bacarmır

- Sözləri tanıyır, mənanı yox. Sitat, zarafat və təhqir onun üçün eynidir.
- İngilis dilindəki `got` sözünü də bildirir, çünki çoxları bir Azərbaycan söyüşünü belə yazır. İstifadəçiləriniz ingiliscə yazırsa, `allow: ['got']` əlavə edin.
- Hədə, narkotik, qumar, spam və reklam axtarmır.

## Kömək edin

Təmiz söz bloklanır, yoxsa söyüş keçir? [Bizə yazın](https://github.com/srxnvseid/azerbaijani-profanity-engine/issues).

Özünüz söz əlavə etmək üçün:

1. Sözü [`src/words.js`](src/words.js) faylına yazın. Faylın əvvəlində sahələr izah olunur.
2. Ona oxşayan təmiz sözləri [`test/clean.txt`](test/clean.txt) faylına əlavə edin.
3. `npm test` əmrini işlədin. Geniş işlənən təmiz söz tutulursa, yeni sözü dəqiqləşdirin və ya `max` səviyyəsinə keçirin.

## Təşəkkür

[terrible10day](https://github.com/Terrible10day) istifadəçisinə təşəkkür edirik.

## Lisenziya

[MIT](LICENSE)
