import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, Phrases } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";

/*
  THE WAY WE WORK（はじめての方にも、安心してお話しいただくために。）
  - PC：見出し＋リード文の2カラム、区切り線、3カラムの約束
  - SP・768〜1023px：3つの約束を縦積みにし、区切りを上罫線に切り替え（768〜1023pxは3カラムだと列が狭く読みにくいため）
  - 約束の見出しは語句ごとに改行する（SPは1行に収まる文字サイズ）
*/

const policies = [
  {
    number: "01",
    title: ["査定額の理由まで、", "丁寧にご説明します。"],
    text: "素材や状態、現在の需要など、金額の根拠を分かりやすくお伝えします。迷われていることも、気になることも、そのままお聞かせください。",
  },
  {
    number: "02",
    title: ["ご依頼のないお品物の", "売却は勧めません。"],
    text: "無理な買取は行いません。査定額とご説明をご確認いただいてから、ゆっくりご判断ください。",
  },
  {
    number: "03",
    title: ["ご家族と一緒に、", "安心してご相談いただけます。"],
    text: "訪問はご予約制です。お一人でも、ご家族とご一緒でも、ご希望に合わせてお伺いします。お客様の情報も大切に扱います。",
  },
];

export function PolicySection() {
  return (
    <section
      id="promise"
      className="
        [--py:72]
        md:[--py:104]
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
            [--gap:20] [--w:500]
            md:[--gap:48]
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
                md:[--fs:36] md:[--top:20]
                mt-[calc(var(--top)*var(--space-unit))]
                font-serif text-balance [word-break:auto-phrase]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-medium leading-[1.55] tracking-[0.02em] text-ink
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
              [--fs:16]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.9] tracking-[0.03em] text-copy
            "
          >
            <KeepTail text="お客様のお話を伺い、査定の内容をきちんとお伝えする。当たり前のことを、一つずつ積み重ねて、ご納得いただけるお取引を大切にします。" />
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
                [--top:28] [--bottom:28] [--px:32]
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
                    [--fs:28]
                    md:[--fs:32]
                    font-numeral
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    italic leading-[1.2] text-gold-dark
                  "
                >
                  {policy.number}
                </p>
                <h3
                  className="
                    [--fs:20] [--top:12]
                    md:[--fs:22] md:[--top:16]
                    mt-[calc(var(--top)*var(--space-unit))]
                    font-serif
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    font-medium leading-[1.6] tracking-[0.03em] text-ink
                  "
                >
                  <Phrases items={policy.title} />
                </h3>
                <p
                  className="
                    [--fs:16] [--top:12]
                    md:[--top:16]
                    mt-[calc(var(--top)*var(--space-unit))]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[1.9] tracking-[0.03em] text-copy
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
