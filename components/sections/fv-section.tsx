import { ButtonLink } from "@/components/ui/button-link";
import { FadeIn } from "@/components/ui/fade-in";

/*
  ファーストビュー
  - 背景写真は仮画像（IMG-01・AI生成）。濃紺のグラデーションを重ねている
    TODO: 仮画像（IMG-01）。正式な写真を受領したら public/main/fv/main-visual.webp を差し替える
  - 下部の帯（一宮市を拠点とする、出張買取。）もこのセクションに含める
  - 数値はデザイン画像（PC）からの推定値。SPはPCの意図を引き継いだ独自設計
*/

export function FvSection() {
  return (
    <section className="w-full bg-navy">
      {/* メインビジュアル（背景写真＋グラデーション） */}
      <div
        className="
          w-full bg-navy bg-cover bg-center
          [background-image:linear-gradient(180deg,rgba(24,37,54,0.82)_0%,rgba(24,37,54,0.9)_100%),url('/main/fv/main-visual.webp')]
          md:[background-image:linear-gradient(90deg,rgba(24,37,54,1)_0%,rgba(24,37,54,0.96)_36%,rgba(24,37,54,0.55)_62%,rgba(24,37,54,0.4)_100%),url('/main/fv/main-visual.webp')]
        "
      >
        <div
          className="
            [--px:20] [--top:72] [--bottom:64]
            md:[--px:50] md:[--top:96] md:[--bottom:88]
            mx-auto flex w-full max-w-[1280px] flex-col items-start
            px-[calc(var(--px)*var(--space-unit))]
            pt-[calc(var(--top)*var(--space-unit))]
            pb-[calc(var(--bottom)*var(--space-unit))]
          "
        >
          {/* 対応エリア */}
          <FadeIn
            as="p"
            className="
              [--fs:11]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.5] tracking-[0.15em] text-white/80
            "
          >
            愛知・岐阜・三重を中心に全国対応可 ／ ご予約制
          </FadeIn>

          {/* キャッチコピー */}
          <FadeIn
            as="h1"
            delay={0.15}
            className="
              [--fs:32] [--top:20]
              md:[--fs:60] md:[--top:26]
              mt-[calc(var(--top)*var(--space-unit))]
              font-serif
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-normal leading-[1.65] tracking-[0.01em] text-white
              md:leading-[1.7]
            "
          >
            <span className="block">大切なお品物に、</span>
            <span
              className="
                [--left:24]
                md:[--left:46]
                block
                ml-[calc(var(--left)*var(--unit))]
              "
            >
              ふさわしい価値を。
            </span>
          </FadeIn>

          {/* リード文 */}
          <FadeIn
            as="p"
            delay={0.3}
            className="
              [--fs:14] [--top:20] [--w:350]
              md:[--top:25] md:[--w:462]
              mt-[calc(var(--top)*var(--space-unit))]
              w-full max-w-[calc(var(--w)*var(--unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[2] tracking-[0.06em] text-white/85
              md:leading-[2.2]
            "
          >
            「これって、値段つくの？」そのひと言から、はじめませんか。時計やジュエリーも、ご自宅に眠る小さなものも。お品物と、その向こうにある想いを丁寧に拝見します。
          </FadeIn>

          {/* ボタン */}
          <FadeIn
            delay={0.45}
            className="
              [--top:28] [--gap:14]
              md:[--top:35]
              flex flex-wrap
              mt-[calc(var(--top)*var(--space-unit))]
              gap-[calc(var(--gap)*var(--space-unit))]
            "
          >
            <ButtonLink href="#contact" variant="gold">
              まずは、相談
            </ButtonLink>
            <ButtonLink href="#items" variant="outlineLight">
              取扱品目を見る
            </ButtonLink>
          </FadeIn>

          {/* 注記 */}
          <FadeIn
            as="p"
            delay={0.6}
            className="
              [--fs:11] [--top:20]
              md:[--top:22]
              mt-[calc(var(--top)*var(--space-unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.7] tracking-[0.02em] text-white/70 text-pretty [word-break:auto-phrase]
            "
          >
            査定担当：松本 祐輝 ／ 売れるかわからない品物も、ご相談ください。
          </FadeIn>
        </div>
      </div>

      {/* 下部の帯 */}
      <div
        className="
          [--px:20] [--py:20] [--gap:6]
          md:[--px:50] md:[--py:26] md:[--gap:24]
          mx-auto flex w-full max-w-[1280px] flex-col
          gap-[calc(var(--gap)*var(--space-unit))]
          px-[calc(var(--px)*var(--space-unit))]
          py-[calc(var(--py)*var(--space-unit))]
          md:flex-row md:items-center md:justify-between
        "
      >
        <FadeIn
          as="p"
          className="
            [--fs:16]
            md:[--fs:18]
            font-serif
            text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
            leading-[1.6] tracking-[0.04em] text-white
          "
        >
          一宮市を拠点とする、出張買取。
        </FadeIn>
        <FadeIn
          as="p"
          delay={0.15}
          className="
            [--fs:11]
            text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
            leading-[1.6] tracking-[0.04em] text-white/65
          "
        >
          愛知県・岐阜県・三重県を中心に全国対応可（ご予約制）
        </FadeIn>
      </div>
    </section>
  );
}
