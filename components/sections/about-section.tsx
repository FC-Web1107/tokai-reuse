import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, Phrases } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";

/*
  私たちの想い
  - WHO WE ARE（暮らしの整理に、身近な相談相手を。）
  - WHY WE CARE（手放す前に、価値を知る機会を。）の2カラムボックス
  - 数値はデザイン画像（PC）からの推定値。SPは縦積み（独自設計）
*/

const introParagraphs = [
  "東海プレミアムリユースは、ご自宅でお品物を拝見する出張買取です。ご予約のうえで訪問し、査定の内容と金額をわかりやすくお伝えします。",
  "貴金属・ジュエリー、時計、ブランド品、美術品・骨董品から、趣味のコレクション、食器・雑貨、小型家具・家電まで。幅広い品物について査定のご相談を承ります。",
  "日々のお片づけはもちろん、生前整理や、ご家族から受け継いだ品物の整理にも。何から手をつけるか迷っている段階でも、ご事情やご希望からお聞かせください。",
];

const bodyTextClass = `
  [--fs:14]
  md:[--fs:13]
  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
  leading-[2] tracking-[0.02em] text-copy
`;

export function AboutSection() {
  return (
    <section
      id="our-story"
      className="
        [--top:64] [--bottom:64]
        md:[--top:100] md:[--bottom:90]
        w-full bg-cream
        pt-[calc(var(--top)*var(--space-unit))]
        pb-[calc(var(--bottom)*var(--space-unit))]
      "
    >
      <div
        className="
          [--px:20] [--gap:48]
          md:[--px:50] md:[--gap:106]
          mx-auto flex w-full max-w-[1280px] flex-col
          gap-[calc(var(--gap)*var(--space-unit))]
          px-[calc(var(--px)*var(--space-unit))]
        "
      >
        {/* WHO WE ARE */}
        <div
          className="
            [--gap:28] [--w:577]
            md:[--gap:40]
            grid grid-cols-1 items-start
            gap-[calc(var(--gap)*var(--space-unit))]
            md:grid-cols-[minmax(0,1fr)_calc(var(--w)*var(--unit))]
          "
        >
          {/* 見出し */}
          <FadeIn className="flex flex-col">
            <SectionLabel>Who We Are</SectionLabel>
            <h2
              className="
                [--fs:19] [--top:12]
                md:[--fs:28] md:[--top:20]
                mt-[calc(var(--top)*var(--space-unit))]
                font-serif text-balance [word-break:auto-phrase]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-normal leading-[1.6] tracking-[0.04em] text-ink
              "
            >
              <Phrases items={["暮らしの整理に、", "身近な相談相手を。"]} />
            </h2>
            <p
              className="
                [--fs:12] [--top:16]
                md:[--top:30]
                mt-[calc(var(--top)*var(--space-unit))]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.7] tracking-[0.02em] text-gold-dark
              "
            >
              <KeepTail text="一宮市を拠点に、東海3県を中心として全国対応可。" />
            </p>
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
              <FadeIn key={paragraph} as="p" delay={0.1 * index} className={bodyTextClass}>
                <KeepTail text={paragraph} />
              </FadeIn>
            ))}
            <FadeIn
              as="p"
              delay={0.3}
              className="
                [--fs:11]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.8] tracking-[0.02em] text-copy
              "
            >
              <KeepTail text="買取の可否は品目・状態・需要等により異なります。家電は原則製造5年以内が対象です。" />
            </FadeIn>
          </div>
        </div>

        {/* WHY WE CARE */}
        <div
          className="
            grid grid-cols-1
            border-y border-rule
            bg-sand
            md:grid-cols-[530fr_650fr]
          "
        >
          {/* 見出し */}
          <FadeIn
            className="
              [--px:16] [--py:32]
              md:[--px:47] md:[--py:44]
              flex flex-col
              px-[calc(var(--px)*var(--space-unit))]
              py-[calc(var(--py)*var(--space-unit))]
            "
          >
            <SectionLabel>Why We Care</SectionLabel>
            <h3
              className="
                [--fs:20] [--top:12]
                md:[--fs:28] md:[--top:15]
                mt-[calc(var(--top)*var(--space-unit))]
                font-serif text-balance [word-break:auto-phrase]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-normal leading-[1.75] tracking-[0.04em] text-ink
              "
            >
              {/* SPは1行、PCはFigmaどおり2行 */}
              <Phrases items={["手放す前に、"]} />
              <br className="hidden md:block" />
              <Phrases items={["価値を知る機会を。"]} />
            </h3>
            <p
              className="
                [--fs:14] [--top:14]
                md:[--fs:13] md:[--top:22]
                mt-[calc(var(--top)*var(--space-unit))]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.9] tracking-[0.02em] text-copy
              "
            >
              <KeepTail text="「まずは相談」をお伝えするのには、私自身の経験があるからです。" />
            </p>
          </FadeIn>

          {/* 本文 */}
          <div
            className="
              [--px:16] [--py:32]
              md:[--px:46] md:[--py:44]
              flex min-w-0 flex-col
              px-[calc(var(--px)*var(--space-unit))]
              py-[calc(var(--py)*var(--space-unit))]
              border-t border-rule
              md:border-l md:border-t-0
            "
          >
            <FadeIn
              as="p"
              className="
                [--fs:16]
                font-serif text-balance [word-break:auto-phrase] [font-feature-settings:'palt']
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.6] tracking-[0em] text-gold-dark
              "
            >
              <Phrases items={["「もう使わないし、", "きっと値段もつかないだろう」"]} />
            </FadeIn>
            <div
              className="
                [--top:18] [--gap:16]
                flex flex-col
                mt-[calc(var(--top)*var(--space-unit))]
                gap-[calc(var(--gap)*var(--space-unit))]
              "
            >
              <FadeIn as="p" delay={0.1} className={bodyTextClass}>
                私も以前は、そんなふうに考え、
                <strong className="font-medium text-ink">
                  <KeepTail text="価値を知らないまま品物を捨ててしまったことがあります。" />
                </strong>
              </FadeIn>
              <FadeIn as="p" delay={0.2} className={bodyTextClass}>
                <KeepTail text="その経験があるから、古い、使わない、名前がわからないという理由だけで、確かめる機会までなくしてほしくないと思っています。" />
              </FadeIn>
              <FadeIn as="p" delay={0.3} className={bodyTextClass}>
                <KeepTail text="もちろん、査定しても値段がつかないものはあります。それでも、価値や手放し方を知ってから考えることで、選べる道が増えるかもしれません。迷っている品物があれば、そのお話を聞かせてください。" />
              </FadeIn>
            </div>
            <FadeIn
              as="p"
              delay={0.4}
              className="
                [--fs:19] [--top:24]
                md:[--fs:21] md:[--top:28]
                mt-[calc(var(--top)*var(--space-unit))]
                font-serif text-balance [word-break:auto-phrase]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.6] tracking-[0.02em] text-gold-dark
              "
            >
              処分を決める、その前に。
            </FadeIn>
            <FadeIn
              as="p"
              delay={0.5}
              className="
                [--fs:11] [--top:16]
                md:[--top:20]
                mt-[calc(var(--top)*var(--space-unit))]
                text-right
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.6] tracking-[0.04em] text-copy
              "
            >
              査定担当　松本 祐輝
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
