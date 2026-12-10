import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, Phrases } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";

/*
  OUR APPROACH（売れるかどうか、わからなくても大丈夫です。）
  - PC：左に見出し、右に本文の2カラム（右カラム幅はデザイン画像からの推定値）
  - SP：縦積み（独自設計）
*/

const paragraphs = [
  "出番が少なくなったバッグも、引き出しに眠るアクセサリーも、時間をかけて集めたコレクションも。種類や名前を調べてからでなくても、ご相談いただけます。",
  "私たちが大切にしているのは、お客様が気になる一品に、きちんと向き合うこと。高級品から暮らしの道具まで拝見し、ご希望を伺いながら、次に使う方へつなぐ方法を考えます。",
];

export function ApproachSection() {
  return (
    <section
      id="about"
      className="
        [--py:64]
        md:[--py:104]
        w-full bg-cream
        py-[calc(var(--py)*var(--space-unit))]
      "
    >
      <div
        className="
          [--px:20] [--gap:28] [--w:577]
          md:[--px:50] md:[--gap:40]
          mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start
          gap-[calc(var(--gap)*var(--space-unit))]
          px-[calc(var(--px)*var(--space-unit))]
          md:grid-cols-[minmax(0,1fr)_calc(var(--w)*var(--unit))]
        "
      >
        {/* 見出し */}
        <FadeIn
          className="
            [--gap:12]
            md:[--gap:16]
            flex flex-col
            gap-[calc(var(--gap)*var(--space-unit))]
          "
        >
          <SectionLabel>Our Approach</SectionLabel>
          <h2
            className="
              [--fs:24]
              md:[--fs:34]
              font-serif text-balance [word-break:auto-phrase]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-normal leading-[1.7] tracking-[0em] text-ink
              md:leading-[1.8]
            "
          >
            売れるかどうか、
            <br />
            わからなくても大丈夫です。
          </h2>
        </FadeIn>

        {/* 本文 */}
        <div className="flex min-w-0 flex-col">
          <FadeIn
            as="h3"
            className="
              [--fs:17]
              md:[--fs:23]
              font-serif text-balance [word-break:auto-phrase]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-normal leading-[1.65] tracking-[0em] text-ink
            "
          >
            <Phrases items={["値段がわからない品物も、", "まずはお話から。"]} />
          </FadeIn>
          <div
            className="
              [--top:18] [--gap:16]
              md:[--top:25] md:[--gap:20]
              flex flex-col
              mt-[calc(var(--top)*var(--space-unit))]
              gap-[calc(var(--gap)*var(--space-unit))]
            "
          >
            {paragraphs.map((paragraph, index) => (
              <FadeIn
                key={paragraph}
                as="p"
                delay={0.1 * (index + 1)}
                className="
                  [--fs:14]
                  md:[--fs:13]
                  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                  leading-[2] tracking-[0.02em] text-copy
                "
              >
                <KeepTail text={paragraph} />
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
