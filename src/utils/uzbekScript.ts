export type UzbekScript = 'lotin' | 'kirill';

const VOWELS = new Set([
  'a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U',
  'а', 'е', 'ё', 'и', 'о', 'у', 'э', 'ю', 'я', 'ў',
  'А', 'Е', 'Ё', 'И', 'О', 'У', 'Э', 'Ю', 'Я', 'Ў',
]);

const SINGLE_MAP: Record<string, string> = {
  A: 'А', a: 'а',
  B: 'Б', b: 'б',
  D: 'Д', d: 'д',
  F: 'Ф', f: 'ф',
  G: 'Г', g: 'г',
  H: 'Ҳ', h: 'ҳ',
  I: 'И', i: 'и',
  J: 'Ж', j: 'ж',
  K: 'К', k: 'к',
  L: 'Л', l: 'л',
  M: 'М', m: 'м',
  N: 'Н', n: 'н',
  O: 'О', o: 'о',
  P: 'П', p: 'п',
  Q: 'Қ', q: 'қ',
  R: 'Р', r: 'р',
  S: 'С', s: 'с',
  T: 'Т', t: 'т',
  U: 'У', u: 'у',
  V: 'В', v: 'в',
  X: 'Х', x: 'х',
  Y: 'Й', y: 'й',
  Z: 'З', z: 'з',
};

function isLatinLetter(ch: string): boolean {
  return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z');
}

function isApostrophe(ch: string): boolean {
  return ch === "'" || ch === '’' || ch === '‘' || ch === '`';
}

function isUpper(ch: string): boolean {
  return ch >= 'A' && ch <= 'Z';
}

/**
 * Converts Uzbek Latin text to authentic Uzbek Cyrillic script
 * while preserving Arabic script, digits, punctuation, and URLs/symbols untouched.
 */
export function toUzbekCyrillic(input: string): string {
  if (!input) return input;

  let out = '';
  let i = 0;
  const len = input.length;

  while (i < len) {
    const ch = input[i];
    const next = i + 1 < len ? input[i + 1] : '';
    const next2 = i + 2 < len ? input[i + 2] : '';
    const prev = i > 0 ? input[i - 1] : '';

    // 1. Handle Arabic 'ayn / hamza exceptions where o' is о + ъ (e.g. mastato'tu)
    if ((ch === 'm' || ch === 'M') && /^mastato['’‘`]tu\b/i.test(input.slice(i))) {
      out += ch === 'M' ? 'Мастатоъту' : 'мастатоъту';
      i += 10;
      continue;
    }

    // 2. Handle o' / g' (including curly apostrophes)
    if ((ch === 'o' || ch === 'O') && isApostrophe(next)) {
      out += ch === 'O' ? 'Ў' : 'ў';
      i += 2;
      continue;
    }

    if ((ch === 'g' || ch === 'G') && isApostrophe(next)) {
      out += ch === 'G' ? 'Ғ' : 'ғ';
      i += 2;
      continue;
    }

    // 2. Handle Y-compound vowels: yo', yo, ya, yu, ye
    if (ch === 'y' || ch === 'Y') {
      const upper = ch === 'Y';
      if ((next === 'o' || next === 'O') && isApostrophe(next2)) {
        out += upper ? 'Йў' : 'йў';
        i += 3;
        continue;
      }
      if (next === 'o' || next === 'O') {
        out += upper ? 'Ё' : 'ё';
        i += 2;
        continue;
      }
      if (next === 'a' || next === 'A') {
        out += upper ? 'Я' : 'я';
        i += 2;
        continue;
      }
      if (next === 'u' || next === 'U') {
        out += upper ? 'Ю' : 'ю';
        i += 2;
        continue;
      }
      if (next === 'e' || next === 'E') {
        out += upper ? 'Е' : 'е';
        i += 2;
        continue;
      }
    }

    // 3. Handle sh / ch (respecting S'h separator if any)
    if ((ch === 's' || ch === 'S') && (next === 'h' || next === 'H')) {
      out += isUpper(ch) ? 'Ш' : 'ш';
      i += 2;
      continue;
    }

    if ((ch === 'c' || ch === 'C') && (next === 'h' || next === 'H')) {
      out += isUpper(ch) ? 'Ч' : 'ч';
      i += 2;
      continue;
    }

    // 4. Handle E / e: 'э' at word start or after vowel/apostrophe, 'е' after consonant
    if (ch === 'e' || ch === 'E') {
      const upper = ch === 'E';
      const atWordStart = i === 0 || (!isLatinLetter(prev) && !isApostrophe(prev));
      const afterVowelOrSep = VOWELS.has(prev) || isApostrophe(prev);
      if (atWordStart || afterVowelOrSep) {
        out += upper ? 'Э' : 'э';
      } else {
        out += upper ? 'Е' : 'е';
      }
      i += 1;
      continue;
    }

    // 5. Handle standalone apostrophe (tutuq belgisi / Arabic ayn)
    if (isApostrophe(ch)) {
      const prevIsLetter = isLatinLetter(prev);
      const nextIsLetter = isLatinLetter(next);
      // Inside a word (e.g. ma'no, Qur'on, a'uzu, e'tirof) -> ъ
      if (prevIsLetter && nextIsLetter) {
        out += 'ъ';
      }
      // Leading apostrophe in transliterated Arabic words like 'ala -> omit in Cyrillic
      i += 1;
      continue;
    }

    // 6. Standard single Latin letter
    if (SINGLE_MAP[ch]) {
      out += SINGLE_MAP[ch];
      i += 1;
      continue;
    }

    // 7. Pass through Arabic, numbers, punctuation, spaces untouched
    out += ch;
    i += 1;
  }

  return out;
}

export function formatUzbek(text: string, script: UzbekScript): string {
  return script === 'kirill' ? toUzbekCyrillic(text) : text;
}
