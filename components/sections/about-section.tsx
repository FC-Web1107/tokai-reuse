import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, Phrases } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";

/*
  東海プレミアムリユースについて（WHO WE ARE）
  - 「私たちについて」は、この欄 → 査定担当者の紹介・想い（appraisal-section）→ 代表挨拶（message-section）の3つで構成する
  - 買取対象の細かな条件は取扱品目の欄に載せているため、ここでは繰り返さない
  - PC：左に見出し、右に本文 / SP：縦積み
*/

const introParagraphs = [
  "東海プレミアムリユースでは、愛知県一宮市を拠点に、ご自宅へ伺い、お品物を一点ずつ査定する出張買取を行っています。",
  "貴金属や時計、ブランド品をはじめ、美術品や骨董品、趣味のコレクション、食器や小型家電まで。暮らしの中にあるさまざまなお品物のご相談を承っています。",
  "日々のお片付けや生前整理、ご家族から受け継いだお品物の整理など、何から手をつければよいか迷われている段階でも、お気軽にお話をお聞かせください。",
];

export function AboutSection() {
  return (
    <section
      id="our-story"
      className="
        [--py:72]
        md:[--py:104]
        w-full bg-cream
        py-[calc(var(--py)*var(--space-unit))]
      "
    >
      <div
        className="
          [--px:20] [--gap:24] [--w:640]
          md:[--px:50] md:[--gap:56]
          mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start
          gap-[calc(var(--gap)*var(--space-unit))]
          px-[calc(var(--px)*var(--space-unit))]
          lg:grid-cols-[minmax(0,1fr)_calc(var(--w)*var(--unit))]
        "
      >
        {/* 見出し */}
        <FadeIn className="flex min-w-0 flex-col">
          <SectionLabel>Who We Are</SectionLabel>
          <h2
            className="
              [--fs:22] [--top:12]
              md:[--fs:36] md:[--top:20]
              mt-[calc(var(--top)*var(--space-unit))]
              font-serif
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-medium leading-[1.55] tracking-[0.03em] text-ink
            "
          >
            <Phrases items={["暮らしの整理に、", "身近な相談相手を。"]} />
          </h2>
        </FadeIn>

        {/* 本文 */}
        <div
          className="
            [--gap:16]
            md:[--gap:20]
            flex min-w-0 flex-col
            gap-[calc(var(--gap)*var(--space-unit))]
          "
        >
          {introParagraphs.map((paragraph, index) => (
            <FadeIn
              key={paragraph}
              as="p"
              delay={0.1 * index}
              className="
                [--fs:16]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.9] tracking-[0.03em] text-copy
              "
            >
              <KeepTail text={paragraph} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
