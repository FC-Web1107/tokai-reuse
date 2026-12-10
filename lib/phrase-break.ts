/*
  日本語の文章を「改行してよい区切り」で分ける
  - iPhone（Safari）は word-break: auto-phrase に対応していないため、区切りを自前で判定する
  - 区切りの考え方（文節に近い単位）
    ・読点・句点・中黒・コロン・閉じかっこのあと、開きかっこの前
    ・ひらがな → 漢字／カタカナ／英数字に変わるところ（例：「品物の｜内容」「ご自宅に｜眠る」）
    ・「〜ない｜もの」「〜した｜こと」の前、「ご納得｜いただける」のような「いただく」の前
  - 次の場合は区切らない
    ・行頭に来てはいけない文字（、。」ーなど）の前
    ・「お」「ご」「ひと」は次の語に付ける（例：「品物の｜ご相談」「その｜ひと言」）
    ・「受け継ぐ」「取り扱い」「問い合わせ」のような送り仮名をはさむ複合語の中
*/

const HIRAGANA = /[ぁ-ゖゝゞ]/;
const KANJI = /[㐀-鿿々〆〇ヵヶ]/;
const WORD_START = /[㐀-鿿々〆〇ヵヶァ-ヺーヽヾ0-9０-９A-Za-zＡ-Ｚａ-ｚ]/;
const BREAK_AFTER = /[、。，．！？!?・／：]/;
const OPEN_BRACKET = /[「『（(【〈《]/;
const CLOSE_BRACKET = /[」』）)】〉》]/;
const NO_LINE_START = /[、。，．！？!?・：」』）)】〉》ーぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ]/;
// 複合語の送り仮名の終わりに来る文字（例：受け｜継ぐ、取り｜扱い、問い｜合わせ）
const COMPOUND_OKURIGANA = /[いきぎけげしじちびみりえれせめべね]/;
// 「もの」「こと」の前で区切れる語尾（例：わからない｜もの、しまった｜こと）
const BEFORE_NOUN_ENDING = /[いうくすつぬむるただ]/;
const PREFIXES = ["ひと", "お", "ご"];
const NOUNS_AFTER_VERB = ["もの", "こと"];
const AUXILIARY_VERB = "いただ";
const MAX_OKURIGANA = 2;

/* index の直前で終わる「お」「ご」「ひと」があるか */
function endsWithPrefix(text: string, index: number) {
  return PREFIXES.some((prefix) => text.slice(index - prefix.length, index) === prefix);
}

/* index から「お」「ご」「ひと」＋語が始まるか */
function startsWithPrefixedWord(text: string, index: number) {
  return PREFIXES.some(
    (prefix) => text.startsWith(prefix, index) && WORD_START.test(text[index + prefix.length] ?? ""),
  );
}

/* index の直前のひらがなが、漢字にはさまれた送り仮名か（例：受け｜継ぐ） */
function isCompoundOkurigana(text: string, index: number) {
  if (!KANJI.test(text[index])) return false;

  let start = index;
  while (start > 0 && HIRAGANA.test(text[start - 1])) start -= 1;
  const length = index - start;

  return (
    length > 0 &&
    length <= MAX_OKURIGANA &&
    start > 0 &&
    KANJI.test(text[start - 1]) &&
    COMPOUND_OKURIGANA.test(text[index - 1])
  );
}

function isBoundary(text: string, index: number) {
  const prev = text[index - 1];
  const next = text[index];

  if (NO_LINE_START.test(next)) return false;
  if (OPEN_BRACKET.test(prev)) return false;
  // 閉じかっこのあとに助詞が続くとき（例：」を）は区切らない
  if (CLOSE_BRACKET.test(prev)) return !HIRAGANA.test(next);
  if (BREAK_AFTER.test(prev)) return true;
  if (OPEN_BRACKET.test(next)) return true;
  // 「ご納得｜いただける」「手放して｜いただく」
  if (text.startsWith(AUXILIARY_VERB, index)) return true;

  if (!HIRAGANA.test(prev)) return false;

  if (WORD_START.test(next)) {
    return !endsWithPrefix(text, index) && !isCompoundOkurigana(text, index);
  }
  if (startsWithPrefixedWord(text, index)) return true;
  if (BEFORE_NOUN_ENDING.test(prev) && NOUNS_AFTER_VERB.some((noun) => text.startsWith(noun, index))) {
    return true;
  }

  return false;
}

/* 文章を改行してよい区切りごとの配列にする */
export function splitPhrases(text: string): string[] {
  const phrases: string[] = [];
  let start = 0;

  for (let i = 1; i < text.length; i += 1) {
    if (isBoundary(text, i)) {
      phrases.push(text.slice(start, i));
      start = i;
    }
  }
  phrases.push(text.slice(start));

  return phrases.filter((phrase) => phrase.length > 0);
}
