/**
 * The word list. Read "Adding a word" in README.md before you edit it.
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
 * Patterns
 *   [qgk]   any one of these letters        x?   optional letter
 * Write real Azerbaijani letters. ASCII, Cyrillic, digits, "sh"/"ch"/"w" spellings
 * and repeated letters are matched automatically, so do not list them.
 */
export const WORDS = [
  // ---------------------------------------------------------------- strong
  { id: 'sik', level: 'strong', category: 'profanity',
    verb: ['sik', 's2[mk]', 's2ş', 'sk[dt]r', 'skərəm'],
    inside: ['sik[dt]ir', 'sikiş', 'sikər[əsl]', 'sikimin', 'sikim[sd]', 'şiktir'],
    prefix: ['si[qg][dt]ir', 'sək[dt]ir', 'səkiş', 'sekiş', 'sek[dt]ir', 'sikey', 'sıktır', 'sykiş', 'syktir'] },
  { id: 'göt', level: 'strong', category: 'profanity',
    root: ['[gq]öt', 'götoş'],
    inside: ['[gq]ötver', 'götəgir', 'götbaş', 'götxor', 'götxana', 'götoğlan', 'götoğlu', 'götyala', 'götqula[qxğ]', 'götl[əe][ky]'],
    prefix: ['götüaçı[qx]'] },
  { id: 'amcıq', level: 'strong', category: 'sexual',
    inside: ['am[cjç][iu][qxğk]'], prefix: ['amc[qx]'] },
  { id: 'amına qoymaq', level: 'strong', category: 'profanity',
    root: ['amk'], inside: ['amına[qk]oy'],
    phrase: ['am[iu]na [qk]oy', 'am[iu]va [qk]oy', 'amına gir', 'amına sox', 'anasının amı', 'ana[nv]ın amı', 'bacı[nv]ın amı'] },
  { id: 'yarraq', level: 'strong', category: 'sexual', double: true,
    root: ['yarra[qğkx]'], prefix: ['yarrağ'] },
  { id: 'qəhbə', level: 'strong', category: 'sexual',
    inside: ['[qgk]ə[hx]bə', '[qk]ahb[əa]', 'kahpe'], root: ['[qgk]ə[hx]bi', 'q[hx]bə?', 'qə[hx]i'] },
  { id: 'daşşaq', level: 'strong', category: 'sexual', inside: ['daşa[qxğ]', 'taşak'], root: ['dşq'] },
  { id: 'dındıq', level: 'strong', category: 'sexual', inside: ['dındı[qxğ]'], root: ['dnd[iı][qx]'] },
  { id: 'fahişə', level: 'strong', category: 'sexual', inside: ['fahişə', 'orosp[uı]', 'orusp[uı]', 'orosb[uı]'], prefix: ['faişə', 'fhşə', 'kevaşe'] },
  { id: 'şıllıq', level: 'strong', category: 'sexual', strict: true, root: ['şıllı[qxğ]'] },
  { id: 'oğraş', level: 'strong', category: 'profanity', inside: ['o[ğqg]raş'], prefix: ['oğrəş', 'oğrş'] },
  { id: 'peysər', level: 'strong', category: 'profanity', inside: ['p[eə]ys[əa]r'], root: ['pəsər', 'peysi', 'pysr'] },
  { id: 'dəyyus', level: 'strong', category: 'profanity', inside: ['dəyyus', '[qg]ava[td]', 'p[eə]z[eə]v[eə]n[gkq]'] },
  { id: 'gicdıllaq', level: 'strong', category: 'profanity', inside: ['dılla[qxğ]', 'gicbəsər'] },
  { id: 'qandon', level: 'strong', category: 'profanity', inside: ['[qg][ao]ndon'], root: ['[qg]ndn'] },
  { id: 'qurumsaq', level: 'strong', category: 'profanity', prefix: ['qurumsa[qxğ]'] },
  { id: 'qancıq', level: 'strong', category: 'insult', inside: ['[qg]an[cj]ı[qxğk]'] },
  { id: 'bicbala', level: 'strong', category: 'insult', inside: ['bi[cj]bala', 'bicoğlu', 'vələdizina', 'haramzadə', 'zinazadə'] },
  { id: 'piç', level: 'strong', category: 'insult', strict: true, root: ['piç'], prefix: ['piçoğlu'] },
  { id: 'puşt', level: 'strong', category: 'profanity', strict: true, root: ['puşt'] },
  { id: 'ibnə', level: 'strong', category: 'slur', prefix: ['i[bp]nə'] },
  { id: 'petux', level: 'strong', category: 'slur', prefix: ['petux'], inside: ['petuşok'] },
  { id: 'pidaras', level: 'strong', category: 'slur', prefix: ['pid[oa]r', 'pedaras', 'pederast'] },
  { id: 'dalbayob', level: 'strong', category: 'profanity', inside: ['d[ao]lb[ao]y?[oea][bpk]'] },
  { id: 'blyat', level: 'strong', category: 'profanity', prefix: ['bl[yi]a[td]'], root: ['blət'] },
  { id: 'xuy', level: 'strong', category: 'profanity', root: ['[xh]uy'], prefix: ['na[xh]uy', 'po[xh]uy', '[xh]uyn', '[xh]uylo', 'o[xh]uye'] },
  { id: 'pizda', level: 'strong', category: 'profanity', prefix: ['pizd[aeiou]'], root: ['pzdc'] },
  { id: 'minet', level: 'strong', category: 'sexual', root: ['minet', 'sakso'], inside: ['minetçi', 'otuzbirçi'], phrase: ['otuzbir çək', 'sakso çək'] },
  { id: 'ana söyüşü', level: 'strong', category: 'profanity',
    phrase: ['ana[nv]ı sik', 'anasını sik', 'bac[ıu][nv][ıu] sik', 'arvad[ıu][nv][ıu] sik', 'nəsli[nv]i sik', 'ağz[ıu][nv][au] sıç', 'ağz[ıu][nv][au] işə', 'ağz[ıu][nv]a verim', 'baş[ıu][nv]a sıç', 'gor[ıu][nv]a işə', 'götünə sox', 'götüvə sox', 'anasını satayım'] },
  // ---------------------------------------------------------------- medium
  { id: 'pox', level: 'medium', category: 'profanity', root: ['pox', 'boklu', 'boktan'], prefix: ['poxlu', 'poxla'] },
  { id: 'soxum', level: 'medium', category: 'profanity', root: ['soxum'] },
  { id: 'aq', level: 'medium', category: 'profanity', root: ['aq'], exact: true },
  { id: 'osturaq', level: 'medium', category: 'profanity', prefix: ['os[td]ura[qxğ]', 'os[td]urm', 'os[td]urd'] },
  { id: 'sıçmaq', level: 'medium', category: 'profanity', strict: true, prefix: ['sıçım', 'sıçıb', 'sıçdı', 'sıçma[qğ]', 'sıçar'] },
  { id: 'əmcək', level: 'medium', category: 'sexual', prefix: ['əmcə[ky]'] },
  { id: 'cındır', level: 'medium', category: 'insult', strict: true, root: ['cındır'] },
  { id: 'bic', level: 'medium', category: 'insult', strict: true, root: ['bicsən', 'bicdir', 'biclik'], phrase: ['bic doğulmuş'] },
  { id: 'yavşaq', level: 'medium', category: 'insult', prefix: ['yavşa[qk]', 'ləçər', 'aşiftə', 'sürtük'] },
  { id: 'itoğlu', level: 'medium', category: 'insult', root: ['itoğlu', 'malbaş', 'gədəbaş'], phrase: ['it oğlu it', 'it oğlusan', 'köpək oğlu', 'eşşək oğlu', 'donuz oğlu', 'heyvan oğlu', 'küçük oğlu', 'haram oğlu'],
    inside: ['köpə[ky]oğlu', 'köpə[ky]qızı', 'donuzoğlu', 'eşşə[ky]oğlu', 'heyvanoğlu', 'öküzoğlu', 'xiyaroğlu'] },
  { id: 'şərəfsiz', level: 'medium', category: 'insult', root: ['şərəfsiz', 'namusuz', 'qeyrətsiz', 'binamus', 'əxlaqsız', 'əclaf', 'alçaqsan', 'murdarsan'] },
  { id: 'suka', level: 'medium', category: 'profanity', root: ['suka', 'mudak', 'çmo'], prefix: ['mudak', 'çmoşni'] },
  // ---------------------------------------------------------------- mild
  { id: 'axmaq', level: 'mild', category: 'insult', prefix: ['axma[qğx]'] },
  { id: 'səfeh', level: 'mild', category: 'insult', prefix: ['səfeh'] },
  { id: 'gic', level: 'mild', category: 'insult', root: ['gi[cj]', 'gicgic', 'gijgic', 'gicsən'] },
  { id: 'gerizekalı', level: 'mild', category: 'insult', prefix: ['gerizekalı'], root: ['aptal', 'salak', 'debil', 'tupoy'] },
  { id: 'beyinsiz', level: 'mild', category: 'insult', root: ['beyinsiz', 'kütbeyin', 'ağılsız', 'qanmaz', 'manqurt', 'sarsaq', 'maymaq', 'səviyyəsiz', 'tərbiyəsiz', 'həyasız', 'abırsız', 'üzsüz', 'yaltaq', 'namərd', 'satqın'] },
  { id: 'heyvansan', level: 'mild', category: 'insult', root: ['heyvansan', 'eşşəksən', 'köpəksən', 'küçüksən', 'donuzsan', 'öküzsən', 'ayısan', 'qoyunsan', 'inəksən', 'zibilsən', 'xiyarsan'] },
]

/**
 * Clean words that look like a listed one, mostly when typed without ş, ı, ə.
 * Each covers every word that starts with it. Double letters here are literal.
 */
export const ALLOW = [
  'pişik', 'beşik', 'deşik', 'keşik', 'kəsik', 'yeşik', 'dəyişik', 'bitişik', 'ilişik', 'əksik', 'eksik', 'klasik', 'leksik', 'musiki',
  'siklik', 'sikli', 'siklin', 'sikke', 'sikkə', 'sika', 'şikar', 'şikayət', 'şikəst', 'sikh',
  'gotik', 'gotika', 'damcıq', 'siçan', 'sıçan', 'sıçra',
  'minnət',
]
