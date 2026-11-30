import { FadeIn } from "@/components/ui/fade-in";
import { SectionLabel } from "@/components/ui/section-label";

/*
  ご利用の流れ（YOUR VISIT, STEP BY STEP）
  - PC：左に見出し・対応エリアのボックス、右に4ステップのリスト
  - SP：縦積み（独自設計）
*/

const steps = [
  {
    number: "01",
    title: "品物のことを、お聞かせください。",
    text: "お住まいの市区町村、品物の種類、ご希望を電話・メールでお知らせください。名前がわからないものも、そのままご相談を。",
  },
  {
    number: "02",
    title: "ご都合に合わせて、訪問のご予約。",
    text: "対応エリアや品物の内容、量・搬出条件などを確認し、訪問可能な日時をご案内します。",
  },
  {
    number: "03",
    title: "実物を拝見し、査定額をご説明。",
    text: "素材や状態、需要などを確認し、金額と理由をお伝えします。写真だけでは最終金額を判断できない場合があります。",
  },
  {
    number: "04",
    title: "ご納得いただいてから、現金で。",
    text: "本人確認と必要書面の確認後、現金でお支払いします。査定内容に納得いただけなければ、売却を見送っていただけます。",
  },
];

export function FlowSection() {
  return (
    <section
      id="flow"
      className="
        [--py:64]
        md:[--py:100]
        w-full bg-cream
        py-[calc(var(--py)*var(--space-unit))]
      "
    >
      <div
        className="
          [--px:20] [--gap:40] [--w:385]
          md:[--px:50] md:[--gap:81]
          mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start
          gap-[calc(var(--gap)*var(--space-unit))]
          px-[calc(var(--px)*var(--space-unit))]
          md:grid-cols-[calc(var(--w)*var(--unit))_minmax(0,1fr)]
        "
      >
        {/* 見出し・対応エリア */}
        <div className="flex min-w-0 flex-col">
          <FadeIn className="flex flex-col">
            <SectionLabel>Your Visit, Step by Step</SectionLabel>
            <h2
              className="
                [--fs:24] [--top:12]
                md:[--fs:29] md:[--top:18]
                mt-[calc(var(--top)*var(--space-unit))]
                font-serif text-balance [word-break:auto-phrase]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-normal leading-[1.6] tracking-[0.02em] text-ink
              "
            >
              ご相談から、お取引まで。
            </h2>
          </FadeIn>
          <FadeIn
            as="p"
            delay={0.1}
            className="
              [--fs:14] [--top:16]
              md:[--fs:13] md:[--top:21]
              mt-[calc(var(--top)*var(--space-unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[2.1] tracking-[0.02em] text-copy
            "
          >
            売るかどうかを決める前に、まずはお話から。ご予約の際に、品物の内容やご希望を伺います。
          </FadeIn>

          {/* 対応エリアのボックス */}
          <FadeIn
            delay={0.2}
            className="
              [--top:28] [--px:24] [--py:24]
              md:[--top:39] md:[--px:28] md:[--py:28]
              flex flex-col
              mt-[calc(var(--top)*var(--space-unit))]
              px-[calc(var(--px)*var(--space-unit))]
              py-[calc(var(--py)*var(--space-unit))]
              border border-rule
            "
          >
            <p
              className="
                [--fs:18]
                md:[--fs:19]
                font-serif
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.6] tracking-[0.04em] text-ink
              "
            >
              愛知・岐阜・三重
            </p>
            <p
              className="
                [--fs:13] [--top:10]
                md:[--fs:12] md:[--top:12]
                mt-[calc(var(--top)*var(--space-unit))]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[2] tracking-[0.02em] text-copy
              "
            >
              一宮市を拠点に、東海3県を中心として全国対応可。地域・品目・日程によって対応が異なりますので、まずはお問い合わせください。
            </p>
          </FadeIn>
        </div>

        {/* ステップ */}
        <ol className="flex min-w-0 flex-col">
          {steps.map((step, index) => (
            <li
              key={step.number}
              className="
                [--py:24] [--w:40]
                md:[--py:27] md:[--w:64]
                grid grid-cols-[calc(var(--w)*var(--unit))_minmax(0,1fr)] items-baseline
                py-[calc(var(--py)*var(--space-unit))]
                border-b border-rule
                first:pt-0
              "
            >
              <p
                aria-hidden="true"
                className="
                  [--fs:18]
                  font-numeral
                  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                  leading-[1.6] text-gold-dark
                "
              >
                {step.number}
              </p>
              <FadeIn delay={0.1 * index} className="flex flex-col">
                <h3
                  className="
                    [--fs:19]
                    md:[--fs:21]
                    font-serif text-balance [word-break:auto-phrase]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    font-normal leading-[1.6] tracking-[0.04em] text-ink
                  "
                >
                  {step.title}
                </h3>
                <p
                  className="
                    [--fs:14] [--top:10]
                    md:[--fs:13] md:[--top:16]
                    mt-[calc(var(--top)*var(--space-unit))]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[2] tracking-[0.02em] text-copy
                    md:leading-[2.05]
                  "
                >
                  {step.text}
                </p>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
