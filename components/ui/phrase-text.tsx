import { Fragment } from "react";
import { splitPhrases } from "@/lib/phrase-break";

/*
  日本語の改行調整
  - iPhone（Safari・LINEのブラウザ）は word-break: auto-phrase に対応しておらず、
    文字の途中（例：「身｜近な」）で改行されるため、語句を inline-block で包んで改行位置を語句の切れ目に限定する
  - Phrases：見出し用。渡した語句ごとに折り返す（1行に収まる幅では1行のまま）
  - PhraseText：表の値など、文章ではない短いテキスト用。SPでは語句の切れ目（lib/phrase-break.ts）でだけ改行する
  - KeepTail：本文（文章）用。文中は教科書のように行末まで詰めて自然に折り返し、最終行だけを整える
    文末の5文字（例：「ください。」）をまとめ、最終行に1〜2文字だけ残る改行を防ぐ（PC・SP共通）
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

// 最終行に残す最小の文字数（例：「ください。」）
const LAST_LINE_MIN = 5;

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

const KANJI_OR_KATAKANA = /[㐀-鿿々〆ヵヶ゠-ヿー0-9０-９A-Za-z]/;
const WORD_START_MAX_BACK = 4;

/* 位置が語の途中（例：「拝｜見します。」「構｜いません。」）なら、その語の先頭まで戻す */
function moveToWordStart(text: string, index: number) {
  let start = index;
  while (
    start > 0 &&
    index - start < WORD_START_MAX_BACK &&
    KANJI_OR_KATAKANA.test(text[start - 1])
  ) {
    start -= 1;
  }
  // 「ご｜相談ください。」のように、語の前の「お」「ご」だけが行末に残らないようにする
  if (start > 0 && start < index && /[おご]/.test(text[start - 1])) start -= 1;
  return start;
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
  if (text.length <= LAST_LINE_MIN * 2) return <>{withWordsKept(text, keepTogether)}</>;

  const lastLineStart = moveOutOfWords(
    text,
    moveToWordStart(text, text.length - LAST_LINE_MIN),
    keepTogether,
  );

  return (
    <>
      {withWordsKept(text.slice(0, lastLineStart), keepTogether)}
      <span className="whitespace-nowrap">{text.slice(lastLineStart)}</span>
    </>
  );
}
