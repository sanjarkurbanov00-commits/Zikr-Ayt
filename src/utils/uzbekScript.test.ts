import test from 'node:test';
import assert from 'node:assert/strict';
import { formatUzbek, toUzbekCyrillic } from './uzbekScript';

test('toUzbekCyrillic converts Uzbek digraphs, o-g apostrophes, and tutuq belgisi accurately', () => {
  assert.equal(toUzbekCyrillic("Yangi zikr qo'shish"), 'Янги зикр қўшиш');
  assert.equal(toUzbekCyrillic("O'zbekcha ma'nosi"), 'Ўзбекча маъноси');
  assert.equal(toUzbekCyrillic("G'am va tashvish"), 'Ғам ва ташвиш');
  assert.equal(toUzbekCyrillic("Yo'q"), 'Йўқ');
  assert.equal(toUzbekCyrillic("E'tirof va yetish"), 'Эътироф ва етиш');
  assert.equal(toUzbekCyrillic("Bajarilgan maqsadlar"), 'Бажарилган мақсадлар');
  assert.equal(toUzbekCyrillic("Sahih al-Buxoriy"), 'Саҳиҳ ал-Бухорий');
});

test('toUzbekCyrillic preserves Arabic script and numbers untouched', () => {
  const mixed = "Ya Razzoq (يَا رَزَّاقُ) · 100 marta";
  assert.equal(
    toUzbekCyrillic(mixed),
    'Я Раззоқ (يَا رَزَّاقُ) · 100 марта'
  );
});

test('formatUzbek switches cleanly between lotin and kirill', () => {
  assert.equal(formatUzbek("Qarzdan qutulish", 'lotin'), "Qarzdan qutulish");
  assert.equal(formatUzbek("Qarzdan qutulish", 'kirill'), 'Қарздан қутулиш');
});

test('toUzbekCyrillic handles Arabic ayn/hamza transliterations without turning o+apos into ў', () => {
  assert.equal(toUzbekCyrillic("mastato'tu"), 'мастатоъту');
  assert.equal(toUzbekCyrillic("bihir-rog'a'ibu"), 'биҳир-роғаъибу');
  assert.equal(toUzbekCyrillic("10 gacha bo'lishi kerak"), '10 гача бўлиши керак');
});
