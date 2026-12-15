import { ButtonLink } from "@/components/ui/button-link";
import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, Phrases } from "@/components/ui/phrase-text";
import { ScrollFadeOverlay } from "@/components/ui/scroll-fade-overlay";
import { SectionLabel } from "@/components/ui/section-label";
import { asset } from "@/lib/utils";

/*
  対応エリア（SERVICE AREA）
  - 背景は元サイトの写真（名古屋のビル・岐阜城・四日市の夜景。愛知・岐阜・三重を表す）
  - 背景は固定（スクロールしても写真は動かず、内容だけが流れる）。動きを減らす設定では通常のスクロールに戻す
    ※iOSのSafariは背景の固定に対応していないため、通常のスクロール表示になる
  - 写真の上に、①文字側を濃くする固定のグラデーション、②スクロールに合わせて濃さが変わる濃紺 を重ねる
    （Gridの同一セルに重ね、コンテンツを z-index で手前に出す）
  - PC：左に見出し・本文、右に県名・全国対応・ボタン
  - SP：縦積み（独自設計）
*/

const prefectures = ["愛知県", "岐阜県", "三重県"];

const areaParagraphs = [
  "愛知県・岐阜県・三重県を中心に、ご予約制の出張買取を承っております。",
  "東海3県以外の地域についても、お品物の内容や点数、ご希望の日程に応じてご相談いただけます。まずはお住まいの市区町村をお知らせください。",
];

export function AreaSection() {
  return (
    <section
      id="area"
      style={{ backgroundImage: `url('${asset("/main/area/area-three-prefectures.webp")}')` }}
      className="
        grid w-full
        bg-navy bg-cover bg-center bg-fixed
        motion-reduce:bg-scroll
      "
    >
      {/* 文字側を濃くする固定のグラデーション */}
      <div
        aria-hidden="true"
        className="
          col-start-1 row-start-1
          bg-[linear-gradient(rgba(20,32,58,0.35),rgba(20,32,58,0.35))]
          md:bg-[linear-gradient(90deg,rgba(20,32,58,0.45)_0%,rgba(20,32,58,0.2)_100%)]
        "
      />

      {/* スクロールに合わせて濃さが変わる濃紺 */}
      <ScrollFadeOverlay className="col-start-1 row-start-1 bg-[#14203a]" />

      {/* コンテンツ */}
      <div
        className="
          [--px:20] [--py:72] [--gap:40] [--w:540]
          md:[--px:50] md:[--py:108] md:[--gap:56]
          z-[1] col-start-1 row-start-1
          mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center
          gap-[calc(var(--gap)*var(--space-unit))]
          px-[calc(var(--px)*var(--space-unit))]
          py-[calc(var(--py)*var(--space-unit))]
          lg:grid-cols-[minmax(0,1fr)_calc(var(--w)*var(--unit))]
        "
      >
        {/* 見出し・本文 */}
        <div className="flex min-w-0 flex-col">
          <FadeIn className="flex flex-col">
            <SectionLabel tone="white">Service Area</SectionLabel>
            <h2
              className="
                [--fs:22] [--top:12]
                md:[--fs:36] md:[--top:20]
                mt-[calc(var(--top)*var(--space-unit))]
                font-serif
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-medium leading-[1.55] tracking-[0.03em] text-white
              "
            >
              <span className="block">
                <Phrases items={["愛知県一宮市から、"]} />
              </span>
              <span className="block">
                <Phrases items={["東海3県を中心に", "お伺いします。"]} />
              </span>
            </h2>
          </FadeIn>
          <div
            className="
              [--top:18] [--gap:14] [--w:560]
              md:[--top:28] md:[--gap:16]
              flex w-full max-w-[calc(var(--w)*var(--unit))] flex-col
              mt-[calc(var(--top)*var(--space-unit))]
              gap-[calc(var(--gap)*var(--space-unit))]
            "
          >
            {areaParagraphs.map((paragraph, index) => (
              <FadeIn
                key={paragraph}
                as="p"
                delay={0.1 + 0.08 * index}
                className="
                  [--fs:16]
                  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                  leading-[1.9] tracking-[0.03em] text-white/90
                "
              >
                <KeepTail text={paragraph} />
              </FadeIn>
            ))}
          </div>
        </div>

        {/* 県名・全国対応 */}
        <div className="flex min-w-0 flex-col items-center">
          <ul
            className="
              [--py:24]
              md:[--py:34]
              grid w-full grid-cols-3
              py-[calc(var(--py)*var(--space-unit))]
              border-y border-white/45
            "
          >
            {prefectures.map((prefecture, index) => (
              <FadeIn
                key={prefecture}
                as="li"
                delay={0.1 * index}
                className="
                  [--py:6] [--fs:22]
                  md:[--py:8] md:[--fs:30]
                  py-[calc(var(--py)*var(--space-unit))]
                  border-white/35
                  font-serif
                  text-center
                  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                  leading-[1.5] tracking-[0.06em] text-white
                  [&:not(:first-child)]:border-l
                "
              >
                {prefecture}
              </FadeIn>
            ))}
          </ul>

          <FadeIn
            as="p"
            delay={0.2}
            className="
              [--top:24] [--px:22] [--py:10] [--fs:15]
              mt-[calc(var(--top)*var(--space-unit))]
              px-[calc(var(--px)*var(--space-unit))]
              py-[calc(var(--py)*var(--space-unit))]
              border border-white/50
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-medium leading-[1.5] tracking-[0.2em] text-white
            "
          >
            全国対応可
          </FadeIn>
          <FadeIn
            as="p"
            delay={0.25}
            className="
              [--top:16] [--fs:14]
              mt-[calc(var(--top)*var(--space-unit))]
              text-center
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.8] tracking-[0.03em] text-white/85
            "
          >
            <Phrases
              items={["地域やお品物の内容、点数、日程によって", "訪問できない場合があります。", "訪問の可否は、", "お問い合わせの際にご案内します。"]}
            />
          </FadeIn>
          <FadeIn
            delay={0.3}
            className="
              [--top:26]
              mt-[calc(var(--top)*var(--space-unit))]
            "
          >
            <ButtonLink
              href="#contact"
              variant="outlineLight"
              className="[--px:28]"
            >
              訪問について相談する
            </ButtonLink>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
