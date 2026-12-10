import { Fragment } from "react";
import { splitPhrases } from "@/lib/phrase-break";

/*
  日本語の改行調整
  - iPhone（Safari・LINEのブラウザ）は word-break: auto-phrase に対応しておらず、
    文字の途中（例：「身｜近な」）で改行されるため、語句を inline-block で包んで改行位置を語句の切れ目に限定する
  - Phrases：見出し用。渡した語句ごとに折り返す（1行に収まる幅では1行のまま）
  - PhraseText：表の値など、文章ではない短いテキスト用。SPでは語句の切れ目（lib/phrase-break.ts）でだけ改行する
  - KeepTail：本文（文章）用。文中は教科書のように行末まで詰めて自然に折り返し、最終行だけを整える
    ・PC：文末の語句（例：「ご相談ください。」）をまとめて折り返す（Figmaどおり）
    ・SP：文末の5文字（例：「ください。」）だけをまとめ、最終行に1〜2文字だけ残る改行を防ぐ
*/

// SPだけ、<wbr> の位置（語句の切れ目）でのみ改行する。1語が1行に収まらないときは文字の途中で折り返す
const SP_PHRASE_BREAK = "max-md:[word-break:keep-all] max-md:[overflow-wrap:anywhere]";

// 「」「」「、「」のような約物の並びには <wbr> を入れない（約物の詰めが崩れるため。ここは <wbr> がなくても改行できる）
const ENDS_WITH_PUNCTUATION = /[、。，．！？!?・／：」』）)】〉》]$/;
const STARTS_WITH_OPEN_BRACKET = /^[「『（(【〈《]/;

/* 語句の切れ目に <wbr> を入れる */
function withPhraseBreaks(text: string) {
  const phrases = splitPhrases(text);

  return phrases.map((phrase, index) => {
    const needsBreak =
      index > 0 &&
      !(ENDS_WITH_PUNCTUATION.test(phrases[index - 1]) && STARTS_WITH_OPEN_BRACKET.test(phrase));

    return (
      <Fragment key={index}>
        {needsBreak && <wbr />}
        {phrase}
      </Fragment>
    );
  });
}

type PhrasesProps = {
  items: string[];
};

export function Phrases({ items }: PhrasesProps) {
  return (
    <>
      {items.map((item) => {
        // 語句の末尾の空白は inline-block の中だと消えるため、外に出す
        const phrase = item.trimEnd();
        const space = item.slice(phrase.length);

        return (
          <span key={item}>
            <span className="inline-block">{phrase}</span>
            {space}
          </span>
        );
      })}
    </>
  );
}

const PUNCTUATION = /[、。！？」』）]/;
const STRONG_CHAR = /[㐀-鿿々〆ヵヶ゠-ヿー0-9０-９A-Za-z]/;
const OKURIGANA = /[いりもちしきつけ]/;
const PARTICLE = /[にをがでとへ]/;
const HONORIFIC = /[おご]/;
const TAIL_MIN = 4;
const TAIL_MAX = 12;
const SHORT_TAIL = 6;
const TAIL_WITH_PARTICLE_MAX = 10;

/* 文末の語句の開始位置を返す（見つからなければ -1） */
function findTailStart(text: string) {
  const end = text.length - 1;

  // 1. 最後の読点・句点のあとが短い語句なら、そこから
  for (let i = end - 1; i >= 0; i -= 1) {
    if (PUNCTUATION.test(text[i])) {
      const length = end - i;
      if (length >= TAIL_MIN && length <= TAIL_MAX) return i + 1;
      break;
    }
  }

  // 2. 文末のひらがなを飛ばし、最後の漢字・カタカナの語から（例：「お聞かせください。」）
  let i = end;
  while (i >= 0 && !STRONG_CHAR.test(text[i])) i -= 1;
  while (i > 0) {
    const prev = text[i - 1];
    const beforePrev = text[i - 2] ?? "";
    if (STRONG_CHAR.test(prev)) {
      i -= 1;
    } else if (OKURIGANA.test(prev) && STRONG_CHAR.test(beforePrev)) {
      // 「問い合わせ」「取り扱い」のような送り仮名は語の一部として含める
      i -= 2;
    } else {
      break;
    }
  }
  if (i > 0 && HONORIFIC.test(text[i - 1])) i -= 1;

  // 3. 語句が短いとき（例：「拝見します。」）は、直前の「漢字＋助詞」も一緒にする（例：「丁寧に拝見します。」）
  if (text.length - i <= SHORT_TAIL && i > 1 && PARTICLE.test(text[i - 1]) && STRONG_CHAR.test(text[i - 2])) {
    let j = i - 2;
    while (j > 0 && STRONG_CHAR.test(text[j - 1])) j -= 1;
    if (text.length - j <= TAIL_WITH_PARTICLE_MAX) i = j;
    // 「ご相談を承ります。」のように、前の「お」「ご」も一緒にする
    if (i > 0 && HONORIFIC.test(text[i - 1])) i -= 1;
  }

  const length = text.length - i;
  if (i <= 0 || length < TAIL_MIN - 1 || length > TAIL_MAX + 2) return -1;
  return i;
}

type PhraseTextProps = {
  text: string;
};

/* 表の値など、文章ではない短いテキスト用。SPでは語句の切れ目でだけ改行する */
export function PhraseText({ text }: PhraseTextProps) {
  return <span className={SP_PHRASE_BREAK}>{withPhraseBreaks(text)}</span>;
}

type KeepTailProps = {
  text: string;
  /** 途中で改行したくない語（人名など） */
  keepTogether?: string[];
};

// SPで最終行に残す最小の文字数（例：「ください。」）
const SP_LAST_LINE_MIN = 5;

/* index が改行したくない語の途中なら、その語の先頭を返す */
function moveOutOfWords(text: string, index: number, words: string[]) {
  for (const word of words) {
    let start = text.indexOf(word);
    while (start >= 0) {
      if (index > start && index < start + word.length) return start;
      start = text.indexOf(word, start + 1);
    }
  }
  return index;
}

/* 改行したくない語を whitespace-nowrap で包む */
function withWordsKept(text: string, words: string[]) {
  if (words.length === 0) return text;

  const pattern = new RegExp(`(${words.join("|")})`);
  return text.split(pattern).map((part, index) =>
    words.includes(part) ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

export function KeepTail({ text, keepTogether = [] }: KeepTailProps) {
  if (text.length <= SP_LAST_LINE_MIN * 2) return <>{withWordsKept(text, keepTogether)}</>;

  const tailStart = findTailStart(text);
  const lastLineStart = Math.max(
    tailStart,
    moveOutOfWords(text, text.length - SP_LAST_LINE_MIN, keepTogether),
  );
  const lastLine = <span className="max-md:whitespace-nowrap">{text.slice(lastLineStart)}</span>;

  if (tailStart <= 0) {
    return (
      <>
        {withWordsKept(text.slice(0, lastLineStart), keepTogether)}
        {lastLine}
      </>
    );
  }

  return (
    <>
      {withWordsKept(text.slice(0, tailStart), keepTogether)}
      <span className="md:inline-block">
        {withWordsKept(text.slice(tailStart, lastLineStart), keepTogether)}
        {lastLine}
      </span>
    </>
  );
}
