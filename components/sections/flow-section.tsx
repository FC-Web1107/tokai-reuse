import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, Phrases } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";

/*
  ご利用の流れ（YOUR VISIT, STEP BY STEP）
  - PC：左に見出し・費用などのボックス、右に4ステップのリスト
  - 費用・所要時間・ご用意いただくもの・売却後の取り消しは、出張買取で特に気にされる点のため流れの横にまとめる
  - SP：縦積み（独自設計）。ステップの見出しは1行に収まる文字サイズ
*/

const steps = [
  {
    number: "01",
    title: ["品物のことを、", "お聞かせください。"],
    text: "お住まいの市区町村、品物の種類、ご希望を電話・メールでお知らせください。名前がわからないものも、そのままご相談を。",
  },
  {
    number: "02",
    title: ["ご都合に合わせて、", "訪問のご予約。"],
    text: "対応エリアや品物の内容、量・搬出条件などを確認し、訪問可能な日時をご案内します。",
  },
  {
    number: "03",
    title: ["実物を拝見し、", "査定額をご説明。"],
    text: "素材や状態、需要などを確認し、金額と理由をお伝えします。写真だけでは最終金額を判断できない場合があります。",
  },
  {
    number: "04",
    title: ["ご納得いただいてから、", "現金で。"],
    text: "本人確認と必要書面の確認後、現金でお支払いします。査定内容に納得いただけなければ、売却を見送っていただけます。",
  },
];

// TODO: 費用・査定にかかる時間・売却後のお取り消しはクライアント確認用の文案。確定したら差し替える
// 売却後のお取り消しは、特定商取引法の訪問購入のクーリング・オフ（契約書面を受け取った日から8日間・物品の引き渡し拒否・一部の物品は対象外）に沿った文言
const details = [
  {
    label: "費用について",
    text: "出張費・査定料・キャンセル料はかかりません。査定のあとに売却を見送られた場合も、費用はいただきません。",
  },
  {
    label: "査定にかかる時間",
    text: "品物の種類や点数によって異なりますが、数点であれば30分〜1時間ほどが目安です。量が多い場合は、ご予約の際におおよその時間をお伝えします。",
  },
  {
    label: "ご用意いただくもの",
    text: "ご本人確認書類をご用意ください。箱・保証書・付属品があれば、一緒に拝見します。",
  },
  {
    label: "売却後のお取り消し",
    text: "ご自宅での買取にはクーリング・オフ制度があります。契約書面を受け取った日を含めて8日間は、書面または電磁的記録で契約を解除でき、その間はお品物の引き渡しをお断りいただくこともできます。家具や持ち運びの難しい家電など、制度の対象外となる品物は契約の際にご説明します。",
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
              <Phrases items={["ご相談から、", "お取引まで。"]} />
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
            <KeepTail text="売るかどうかを決める前に、まずはお話から。ご予約の際に、品物の内容やご希望を伺います。" />
          </FadeIn>

          {/* 費用・時間・ご用意いただくもの */}
          <FadeIn
            delay={0.2}
            className="
              [--top:28] [--px:24] [--py:8]
              md:[--top:39] md:[--px:28] md:[--py:10]
              flex flex-col
              mt-[calc(var(--top)*var(--space-unit))]
              px-[calc(var(--px)*var(--space-unit))]
              py-[calc(var(--py)*var(--space-unit))]
              border border-rule
              bg-white
            "
          >
            <dl className="flex flex-col">
              {details.map((detail) => (
                <div
                  key={detail.label}
                  className="
                    [--py:16]
                    flex flex-col
                    py-[calc(var(--py)*var(--space-unit))]
                    [&:not(:first-child)]:border-t [&:not(:first-child)]:border-rule
                  "
                >
                  <dt
                    className="
                      [--fs:16]
                      md:[--fs:17]
                      font-serif
                      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                      leading-[1.6] tracking-[0.04em] text-ink
                    "
                  >
                    {detail.label}
                  </dt>
                  <dd
                    className="
                      [--fs:13] [--top:6]
                      md:[--fs:12]
                      mt-[calc(var(--top)*var(--space-unit))]
                      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                      leading-[1.9] tracking-[0.02em] text-copy
                    "
                  >
                    <KeepTail text={detail.text} keepTogether={["30分〜1時間", "8日間"]} />
                  </dd>
                </div>
              ))}
            </dl>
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
                    [--fs:18]
                    md:[--fs:21]
                    font-serif text-balance [word-break:auto-phrase]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    font-normal leading-[1.6] tracking-[0.04em] text-ink
                  "
                >
                  <Phrases items={step.title} />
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
                  <KeepTail text={step.text} />
                </p>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
