import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, Phrases } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";

/*
  THE WAY WE WORK（はじめての方にも、安心してお話しいただくために。）
  - PC：見出し＋リード文の2カラム、区切り線、3カラムの約束
  - SP・768〜1023px：3つの約束を縦積みにし、区切りを上罫線に切り替え（768〜1023pxは3カラムだと列が狭く読みにくいため）
  - 02の見出しはデザイン画像で他より小さい文字サイズのため、PCのみ個別に指定している
  - 約束の見出しは語句ごとに改行する（SPは1行に収まる文字サイズ）
*/

const policies = [
  {
    number: "01",
    title: ["ご納得を大切に、", "丁寧なお取引を。"],
    titleSizeClass: "md:[--fs:20]",
    text: "査定金額とその理由をわかりやすくご説明します。迷われていることも、気になることも、そのままお聞かせください。",
  },
  {
    number: "02",
    title: ["ご依頼の品物に、", "きちんと向き合います。"],
    titleSizeClass: "md:[--fs:16.5]",
    text: "無理な買取や、ご依頼のない品物の売却勧誘は行いません。金額と説明をご確認いただいてから、ご判断ください。",
  },
  {
    number: "03",
    title: ["お約束の日時に、", "ご自宅へ伺います。"],
    titleSizeClass: "md:[--fs:20]",
    text: "訪問はご予約制。お一人でも、ご家族と一緒でも、ご希望に合わせてご相談ください。お客様の情報も大切に扱います。",
  },
];

export function PolicySection() {
  return (
    <section
      className="
        [--py:64]
        md:[--py:100]
        w-full bg-beige
        py-[calc(var(--py)*var(--space-unit))]
      "
    >
      <div
        className="
          [--px:20]
          md:[--px:50]
          mx-auto w-full max-w-[1280px]
          px-[calc(var(--px)*var(--space-unit))]
        "
      >
        {/* 見出し・リード文 */}
        <div
          className="
            [--gap:20] [--w:562]
            md:[--gap:40]
            grid grid-cols-1 items-start
            gap-[calc(var(--gap)*var(--space-unit))]
            md:grid-cols-[minmax(0,1fr)_calc(var(--w)*var(--unit))]
          "
        >
          <FadeIn className="flex flex-col">
            <SectionLabel>The Way We Work</SectionLabel>
            <h2
              className="
                [--fs:22] [--top:12]
                md:[--fs:32] md:[--top:20]
                mt-[calc(var(--top)*var(--space-unit))]
                font-serif text-balance [word-break:auto-phrase]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-normal leading-[1.7] tracking-[0.02em] text-ink
              "
            >
              はじめての方にも、
              <br />
              安心してお話しいただくために。
            </h2>
          </FadeIn>
          <FadeIn
            as="p"
            delay={0.15}
            className="
              [--fs:14]
              md:[--fs:13]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[2] tracking-[0.02em] text-copy
              md:leading-[2.25]
            "
          >
            <KeepTail text="お客様のお話を伺い、査定の内容を丁寧にお伝えする。当たり前のことを、一つずつ誠実に。ご納得いただけるお取引を大切にします。" />
          </FadeIn>
        </div>

        {/* 区切り線 */}
        <div
          aria-hidden="true"
          className="
            [--top:32]
            md:[--top:39]
            h-px w-full
            mt-[calc(var(--top)*var(--space-unit))]
            bg-rule
          "
        />

        {/* 3つの約束 */}
        <ol
          className="
            [--top:8]
            md:[--top:35]
            grid grid-cols-1
            mt-[calc(var(--top)*var(--space-unit))]
            lg:grid-cols-3
          "
        >
          {policies.map((policy, index) => (
            <li
              key={policy.number}
              className="
                [--top:24] [--bottom:24] [--px:31]
                lg:[--top:0] lg:[--bottom:18]
                flex min-w-0 flex-col
                pt-[calc(var(--top)*var(--space-unit))]
                pb-[calc(var(--bottom)*var(--space-unit))]
                border-rule
                [&:not(:first-child)]:border-t
                lg:pr-[calc(var(--px)*var(--space-unit))]
                lg:last:pr-0
                lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-t-0
                lg:[&:not(:first-child)]:pl-[calc(var(--px)*var(--space-unit))]
              "
            >
              <FadeIn delay={0.1 * index} className="flex flex-col">
                <p
                  aria-hidden="true"
                  className="
                    [--fs:26]
                    font-numeral
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    italic leading-[1.2] text-gold-dark
                  "
                >
                  {policy.number}
                </p>
                <h3
                  className={`
                    [--fs:17] [--top:14]
                    md:[--top:17]
                    ${policy.titleSizeClass}
                    mt-[calc(var(--top)*var(--space-unit))]
                    font-serif text-balance [word-break:auto-phrase]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    font-normal leading-[1.6] tracking-[0.05em] text-ink
                  `}
                >
                  <Phrases items={policy.title} />
                </h3>
                <p
                  className="
                    [--fs:14] [--top:14]
                    md:[--fs:12.5] md:[--top:19]
                    mt-[calc(var(--top)*var(--space-unit))]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[2] tracking-[0.03em] text-copy
                    md:leading-[2.05]
                  "
                >
                  <KeepTail text={policy.text} />
                </p>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
