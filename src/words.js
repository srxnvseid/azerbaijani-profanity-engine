/**
 * The word list. Read "Help improve it" in README.en.md before you edit it.
 *
 * Fields
 *   root    the word itself plus Azerbaijani endings (göt, götün, götdəki)
 *   verb    like root, plus verb endings (sikir, sikdim, sikəcək)
 *   prefix  every word that starts with this
 *   inside  this anywhere in a word. Only for long stems no clean word contains.
 *   phrase  several words in a row; the last one may have any ending
 *   strict  if the writer used Azerbaijani letters, they must match exactly
 *   double  the double letter matters: yarraq is not yaraq (weapon)
 *
 * Levels
 *   strong, medium, mild   when in doubt, list the word: a false alarm is better than a miss
 *   max                    insults that are also ordinary words (heyvan, zibil)
 *
 * Patterns
 *   [qgk]   any one of these letters        x?   optional letter
 * Write real Azerbaijani letters. ASCII, Cyrillic, digits, "sh"/"ch"/"w" spellings
 * and repeated letters are matched automatically, so do not list them.
 */
export const WORDS = [
  // ---------------------------------------------------------------- strong
  { id: 'sik', level: 'strong', category: 'profanity',
    verb: ['sik', 's2[mk]', 's2ş', 'sekim', 'sk[dt]r', 'skərəm'],
    inside: ['sik[dt]ir', 'sikiş', 'sikər[əsl]', 'sikimin', 'sikim[sd]', 'şiktir'],
    prefix: ['si[qg][dt]ir', 'sək[dt]ir', 'səkiş', 'sekiş', 'sek[dt]ir', 'sikey', 'sikdiy', 'sikmətli', 'sıktır', 'sykiş', 'syktir'] },
  { id: 'göt', level: 'strong', category: 'profanity',
    root: ['[gq]öt', 'götoş', 'götəş'],
    inside: ['[gq]ötver', 'götəgir', 'götbaş', 'götxor', 'götxana', 'götoğlan', 'götoğlu', 'götyala', 'götqula[qxğ]', 'götl[əe][ky]', 'yekəgöt'],
    prefix: ['götüaçı[qx]'] },
  { id: 'amcıq', level: 'strong', category: 'sexual',
    inside: ['am[cjç][iu][qxğk]'], prefix: ['amc[qx]'] },
  { id: 'amına qoymaq', level: 'strong', category: 'profanity',
    root: ['amk'], inside: ['amına[qk]oy'],
    phrase: ['am[iu]na [qk]oy', 'am[iu]va [qk]oy', 'amına gir', 'amına sox', 'am[iu]na [qk]od', 'am[iu]nı ye', 'anasının amı', 'ana[nv]ın amı', 'bacı[nv]ın amı'] },
  { id: 'yarraq', level: 'strong', category: 'sexual', double: true,
    root: ['yarra[qğkx]'], prefix: ['yarrağ'] },
  { id: 'qəhbə', level: 'strong', category: 'sexual',
    inside: ['[qgk]ə[hx]bə', '[qk]ahb[əa]', 'kahpe'], root: ['[qgk]ə[hx]bi', 'q[hx]bə?', 'qə[hx]i'] },
  { id: 'daşşaq', level: 'strong', category: 'sexual', inside: ['daşa[qxğ]', 'taşak'], root: ['dşq'] },
  { id: 'dındıq', level: 'strong', category: 'sexual', inside: ['dındı[qxğ]'], root: ['dnd[iı][qx]'] },
  { id: 'fahişə', level: 'strong', category: 'sexual', inside: ['fahişə', 'orosp[uı]', 'orusp[uı]', 'orosb[uı]'], prefix: ['faişə', 'fhşə', 'kevaşe', 'kalta[qk]', 'pr[oa]stitutk', 'şalava', 'şl[yi]?uxa', 'potaskux', 'şalaşovk'], root: ['kurva', 'şmara', 'putana'] },
  { id: 'şıllıq', level: 'strong', category: 'sexual', strict: true, root: ['şıllı[qxğ]'], prefix: ['şıllıqxana'] },
  { id: 'oğraş', level: 'strong', category: 'profanity', inside: ['o[ğqg]raş'], prefix: ['oğrəş', 'oğrş'] },
  { id: 'peysər', level: 'strong', category: 'profanity', inside: ['p[eə]ys[əa]r'], root: ['pəsər', 'peysi', 'pysr'] },
  { id: 'dəyyus', level: 'strong', category: 'profanity', prefix: ['[qg]ava[td]'], inside: ['dəyyus', 'p[eə]z[eə]v[eə]n[gkq]'] },
  { id: 'gicdıllaq', level: 'strong', category: 'profanity', inside: ['dılla[qxğ]', 'gicbəsər'] },
  { id: 'qandon', level: 'strong', category: 'profanity', inside: ['[qg][ao]ndon'], root: ['[qg]ndn'] },
  { id: 'qurumsaq', level: 'strong', category: 'profanity', prefix: ['qurumsa[qxğ]'] },
  { id: 'qancıq', level: 'strong', category: 'insult', inside: ['[qg]an[cj]ı[qxğk]'] },
  { id: 'bicbala', level: 'strong', category: 'insult', inside: ['bi[cj]bala', 'bicoğlu', 'vələdizina', 'haramzadə', 'zinazadə'] },
  { id: 'piç', level: 'strong', category: 'insult', strict: true, root: ['piç'], prefix: ['piçoğlu', 'piçqurusu'] },
  { id: 'puşt', level: 'strong', category: 'profanity', strict: true, root: ['puşt'] },
  { id: 'ibnə', level: 'strong', category: 'slur', prefix: ['i[bp]nə'] },
  { id: 'petux', level: 'strong', category: 'slur', prefix: ['petux', 'petuşar'], inside: ['petuşok'] },
  { id: 'pidaras', level: 'strong', category: 'slur', prefix: ['pid[oa]r', 'pedaras', 'pederast', 'p[ie]drila', 'gomosek', 'qomosek'], root: ['pedik', 'pidr'] },
  { id: 'dalbayob', level: 'strong', category: 'profanity', inside: ['d[ao]lb[ao]y?[oea][bpk]'] },
  { id: 'blyat', level: 'strong', category: 'profanity', prefix: ['bl[yi]a[td]'], root: ['blət', 'blya', 'blja'] },
  { id: 'xuy', level: 'strong', category: 'profanity', root: ['[xh]uy', 'xui'], prefix: ['na[xh]u[yi]', 'po[xh]u[yi]', 'do[xh]uya', 'ni[xh]uya', '[xh]uyn', '[xh]uinya', '[xh]u[yi]lo', '[xh]uyov', '[xh]uy?esos', '[oa][xh]uy?e'] },
  { id: 'pizda', level: 'strong', category: 'profanity', prefix: ['pizd[aeiouy]', 'raspizd'], root: ['pzdc'] },
  { id: 'yebat', level: 'strong', category: 'profanity', root: ['yebat', 'yebal', 'yeban', 'yoban', 'y?eblan', 'y?eblo'],
    prefix: ['zay?eb', 'uy?ebok', 'uy?eban', 'doy?eb', 'oty?eb', 'nay?eb', 'proy?eb', 'razy?eb', 'vıy?eb', 'yobnut', 'mozgoy?[eo]b'] },
  { id: 'zalupa', level: 'strong', category: 'sexual', prefix: ['zalup', 'droçi', 'droçe', 'otsosi', 'otsosa'] },
  { id: 'fuck', level: 'strong', category: 'profanity', inside: ['fuck'], prefix: ['motherf', 'mazafak', 'bullşit', 'aşole', 'ashole'], root: ['bitç', 'cunt', 'slut', 'whore'], phrase: ['fak yu', 'son of a bitç'] },
  { id: 'minet', level: 'strong', category: 'sexual', root: ['minet', 'sakso'], inside: ['minetçi', 'otuzbirçi'], phrase: ['otuzbir çək', 'sakso çək'] },
  { id: 'ana söyüşü', level: 'strong', category: 'profanity',
    phrase: ['ana[nv]ı sik', 'anasını sik', 'bac[ıu][nv][ıu] sik', 'arvad[ıu][nv][ıu] sik', 'nəsli[nv]i sik', 'ağz[ıu][nv][au] sıç', 'ağz[ıu][nv][au] işə[ydr]', 'baş[ıu][nv][au] işə[ydr]', 'üz[üu][nv]ə işə[ydr]', 'ağz[ıu]v[au] ver', 'ağz[ıu][nv][au] sox', 'dal[ıu][nv][au] sox', 'ağz[ıu][nv]a verim', 'baş[ıu][nv]a sıç', 'gor[ıu][nv]a işə[ydr]', 'gor[ıu][nv]a sıç', 'götünə sox', 'götüvə sox', 'anasını satayım'] },
  // ---------------------------------------------------------------- medium
  { id: 'pox', level: 'medium', category: 'profanity', root: ['pox', 'boklu', 'boktan'], prefix: ['poxlu', 'poxla', 'poxyey', 'poxqayna', 'q[ao]vno', 'gavno', 'govno'], phrase: ['pox ye'] },
  { id: 'soxum', level: 'medium', category: 'profanity', root: ['soxum', 'soxasox'], prefix: ['qoduğum', 'qodumun'], phrase: ['sənə sox', 'səni sox'] },
  { id: 'aq', level: 'medium', category: 'profanity', root: ['aq'], exact: true },
  { id: 'osturaq', level: 'medium', category: 'profanity', prefix: ['os[td]ur[amdu]', 'vızqırt'], root: ['os[td]ur'] },
  { id: 'sıçmaq', level: 'medium', category: 'profanity', strict: true, prefix: ['sıçım', 'sıçıb', 'sıçdı', 'sıçma[qğ]', 'sıçar', 'sıçac', 'sıçmı'] },
  { id: 'əmcək', level: 'medium', category: 'sexual', prefix: ['əmcə[ky]'] },
  { id: 'xaya', level: 'medium', category: 'sexual', root: ['xaya'] },
  { id: 'domal', level: 'medium', category: 'sexual', root: ['domal'], prefix: ['domalt', 'domalıb', 'domalm'] },
  { id: 'porno', level: 'medium', category: 'sexual', prefix: ['porno', 'pornux', 'onanist', 'onanizm', 'mast[uı]rb'] },
  { id: 'jopa', level: 'medium', category: 'profanity', root: ['z?hopa', 'jopa', 'na[xh]er', 'po[xh]er'], prefix: ['na[xh]ren', 'po[xh]ren'] },
  { id: 'cındır', level: 'medium', category: 'insult', strict: true, root: ['cındır'] },
  { id: 'bic', level: 'medium', category: 'insult', strict: true, root: ['bicsən', 'bicdir', 'biclik'], phrase: ['bic doğul', 'bic oğlu', 'bicin oğlu', 'bicin balası', 'bicin biri'] },
  { id: 'yavşaq', level: 'medium', category: 'insult', prefix: ['yavşa[qk]', 'ləçər', 'aşiftə', 'sürtük'] },
  { id: 'itoğlu', level: 'medium', category: 'insult', root: ['itoğlu', 'malbaş', 'gədəbaş'], phrase: ['it oğlu', 'it qızı', 'it uşağı', 'itin oğlu', 'itin qızı', 'köpək qızı', 'köpəyin oğlu', 'köpəyin qızı', 'eşşək qızı', 'eşşəyin oğlu', 'eşşəyin balası', 'donuz qızı', 'donuzun oğlu', 'heyvanın oğlu', 'öküz oğlu', 'köpək oğlu', 'eşşək oğlu', 'donuz oğlu', 'heyvan oğlu', 'küçük oğlu', 'haram oğlu'],
    inside: ['köpoğl', 'köpəoğl', 'eşşə[ky]qızı', 'donuzqızı', 'köpə[ky]oğlu', 'köpə[ky]qızı', 'donuzoğlu', 'eşşə[ky]oğlu', 'heyvanoğlu', 'öküzoğlu', 'xiyaroğlu'] },
  { id: 'şərəfsiz', level: 'medium', category: 'insult', root: ['şərəfsiz', 'namusuz', 'qeyrətsiz', 'binamus', 'əxlaqsız', 'əclaf', 'alçaqsan', 'alçaqlar', 'murdarsan', 'soysuz', 'zatıqırıq', 'mayabozuq', 'südüpozuq', 'südübozuq', 'qanıpozuq', 'pozğunsan', 'gorbagor', 'pasyak'],
    phrase: ['zatı qırıq', 'südü pozuq', 'südü bozuq', 'qanı pozuq', 'mayası pozuq', 'mayası bozuq', 'ata[nv]a lənət', 'ana[nv]a lənət', 'gor[ıu][nv]a söy', 'üz[üu][nv]ə tüpür'] },
  { id: 'çurka', level: 'medium', category: 'slur', root: ['çurka', 'azik', 'azerbot', 'dığa', 'xaxol', 'katsap', 'cuhud', 'çuçmek', 'jidyara'], prefix: ['çernojop', 'çernozhop'], phrase: ['erməni toxumu', 'erməni dölü'] },
  { id: 'nigger', level: 'medium', category: 'slur', double: true, root: ['nigger', 'nigga'] },
  { id: 'suka', level: 'medium', category: 'profanity', root: ['suka', 'suki', 'çmo', 'padla', 'gnida', 'mraz', 'tvar', 'sterva', 'bıdlo', 'kazyol', 'kozyol'], prefix: ['mudak', 'mudila', 'mudozvon', 'çmoşni', 'suçka', 'suçara', 'svoloç', 'p[ao]donok', 'ubl[yi]?udo', 'mrazot'] },
  // ---------------------------------------------------------------- mild
  { id: 'axmaq', level: 'mild', category: 'insult', prefix: ['axma[qğx]'] },
  { id: 'səfeh', level: 'mild', category: 'insult', prefix: ['səfeh'] },
  { id: 'gic', level: 'mild', category: 'insult', root: ['gi[cj]', 'gicgic', 'gijgic', 'gicsən', 'gi[cj]baş'] },
  { id: 'gerizekalı', level: 'mild', category: 'insult', prefix: ['gerizekalı'], root: ['aptal', 'salak', 'debil', 'tupoy', 'idiot', 'kretin', 'pridurok', 'nedoumok', 'otmorozok', 'urod', 'lox', 'loşara', 'tupitsa', 'skotina', 'negodyay', 'alkaş', 'bomj', 'çuşka'] },
  { id: 'beyinsiz', level: 'mild', category: 'insult', root: ['beyinsiz', 'kütbeyin', 'ağılsız', 'qanmaz', 'manqurt', 'sarsaq', 'maymaq', 'səviyyəsiz', 'tərbiyəsiz', 'həyasız', 'abırsız', 'üzsüz', 'yaltaq', 'namərd', 'satqın',
    'sərsəm', 'zırrama', 'bambılı', 'dan[gq]ala[qxkğ]', 'kütbaş', 'boşbaş', 'boşboğaz', 'taxtabaş', 'yekəbaş', 'xiyarbaş', 'qoyunbaş', 'başıxarab', 'kəmağıl', 'ağlıkəm', 'dəngəsər', 'keyfəng', 'duduş', 'mıxməmməd', 'manıs', 'dindoş',
    'mamauşağı', 'müxənnəs', 'murdar', 'ifritə', 'küpəgirən', 'hayasız', 'arsız', 'utanmaz', 'vicdansız', 'ləyaqətsiz', 'mənliksiz', 'simasız', 'allahsız', 'imansız', 'qudurğan', 'mərdimazar', 'qırışmal', 'qoduq', 'gədəgüdə', 'gədəsən', 'gopçu'],
    inside: ['boynuyoğun'], phrase: ['boynu yoğun', 'başı xarab', 'ağlı kəm', 'mama uşağı', 'küçə uşağı', 'qoca kaftar', 'qələt elə', 'kül baş[ıu][nv]a'], prefix: ['tüpürüm'] },
  { id: 'gəbər', level: 'mild', category: 'insult', verb: ['gəbər'], root: ['zəhrimar', 'zəhirmar'], phrase: ['cəhənnəm ol', 'lənətə gəl', 'səsi[nv]i kəs', 'kəs səsi[nv]', 'itil get', 'itil burdan', 'rədd ol burdan'] },
  { id: 'heyvansan', level: 'mild', category: 'insult', root: ['heyvansan', 'eşşəksən', 'köpəksən', 'küçüksən', 'donuzsan', 'öküzsən', 'ayısan', 'qoyunsan', 'inəksən', 'zibilsən', 'xiyarsan', 'malsan', 'itsən', 'çaqqalsan', 'meymunsan', 'tulasan', 'leşsən', 'dəlisən', 'danasan'] },
  // ------------------------------------------------- max: also ordinary words
  { id: 'heyvan', level: 'max', category: 'insult', root: ['heyvan', 'eşşə[ky]', 'köpə[ky]', 'küçü[ky]', 'donuz', 'öküz', 'meymun', 'çaqqal', 'tula', 'kaftar'], phrase: ['it balası'] },
  { id: 'zibil', level: 'max', category: 'insult', root: ['zibil', 'leş', 'alçaq', 'pozğun', 'cırı[qğx]', 'xiyar', 'balqabaq', 'dələduz', 'fırıldaqçı', 'dəli', 'avara', 'yaramaz', 'durak', 'nökər', 'iblis', 'kafir', 'dinsiz'] },
  { id: 'seks', level: 'max', category: 'sexual', root: ['seks', 'məmə', 'penis', 'vagina'], prefix: ['seksual', 'erotik'], phrase: ['ağz[ıu][nv]a al', 'ağz[ıu][nv]a ver', 'içinə sox'] },
  { id: 'qaraçı', level: 'max', category: 'slur', root: ['qaraçı', 'monqol', 'moltanı'] },
]

/**
 * Clean words that look like a listed one, mostly when typed without ş, ı, ə.
 * Each covers every word that starts with it. Double letters here are literal.
 */
export const ALLOW = [
  'pişik', 'beşik', 'deşik', 'keşik', 'kəsik', 'yeşik', 'dəyişik', 'bitişik', 'ilişik', 'əksik', 'eksik', 'klasik', 'leksik', 'musiki',
  'siklik', 'sikli', 'siklin', 'sikke', 'sikkə', 'sika', 'şikar', 'şikayət', 'şikəst', 'sikh',
  'gotik', 'gotika', 'damcıq', 'siçan', 'sıçan', 'sıçra',
  'minnət', 'xayal', 'seksiya', 'seksen', 'sakson', 'sükan', 'dəlil', 'məməli', 'məmməd', 'pozğunluq',
]
