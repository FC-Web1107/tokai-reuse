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
          [--px:20] [--py:64] [--gap:40] [--w:632]
          md:[--px:50] md:[--py:106] md:[--gap:40]
          z-[1] col-start-1 row-start-1
          mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center
          gap-[calc(var(--gap)*var(--space-unit))]
          px-[calc(var(--px)*var(--space-unit))]
          py-[calc(var(--py)*var(--space-unit))]
          md:grid-cols-[minmax(0,1fr)_calc(var(--w)*var(--unit))]
        "
      >
        {/* 見出し・本文 */}
        <div className="flex min-w-0 flex-col">
          <FadeIn className="flex flex-col">
            <SectionLabel tone="white">Service Area</SectionLabel>
            <h2
              className="
                [--fs:26] [--top:12]
                md:[--fs:34] md:[--top:21]
                mt-[calc(var(--top)*var(--space-unit))]
                font-serif text-balance [word-break:auto-phrase]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-normal leading-[1.5] tracking-[0.06em] text-white
              "
            >
              対応エリア
            </h2>
          </FadeIn>
          <FadeIn
            as="p"
            delay={0.1}
            className="
              [--fs:14] [--top:18] [--w:470]
              md:[--fs:13] md:[--top:28]
              mt-[calc(var(--top)*var(--space-unit))]
              w-full max-w-[calc(var(--w)*var(--unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[2.1] tracking-[0.02em] text-white/80
            "
          >
            <KeepTail text="愛知・岐阜・三重を主な対応エリアとして、ご予約制で訪問します。お住まいの地域とお品物について、まずはお聞かせください。" />
          </FadeIn>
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
                  md:[--py:8] md:[--fs:28]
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
              [--top:22] [--px:22] [--py:10] [--fs:13]
              mt-[calc(var(--top)*var(--space-unit))]
              px-[calc(var(--px)*var(--space-unit))]
              py-[calc(var(--py)*var(--space-unit))]
              border border-white/50
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.5] tracking-[0.2em] text-white
            "
          >
            全国対応可
          </FadeIn>
          <FadeIn
            as="p"
            delay={0.25}
            className="
              [--top:17] [--fs:11]
              mt-[calc(var(--top)*var(--space-unit))]
              text-center
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.7] tracking-[0.02em] text-white/75
            "
          >
            <Phrases
              items={["地域・品目・量・日程によって", "対応が異なります。", "訪問の可否は、", "お問い合わせ時にご案内します。"]}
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
              className="[--fs:12] [--px:28] tracking-[0.06em]"
            >
              訪問について相談する
            </ButtonLink>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
