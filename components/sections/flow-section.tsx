import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, Phrases } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";
import { contactMethodsLabel } from "@/lib/site-config";

/*
  出張買取の流れと費用（YOUR VISIT, STEP BY STEP）
  - 上から「費用（3つの0円）→ 流れ4ステップ → 査定時間・ご用意いただくもの・クーリング・オフ」の順
    出張買取で最初に気にされる費用を先に見せる
  - 費用は3項目を横並びにし、ゴールドの細い罫線で区切る（SPも横3列）
  - PC：左に4ステップ、右に補足の白いボックス / SP：縦積み
*/

// TODO: 費用はクライアント確認用の文案（出張費・査定料・キャンセル料 無料）。確定したら差し替える
const fees = ["出張費", "査定料", "キャンセル料"];

// title は改行してよい区切りごとの配列
const steps = [
  {
    number: "01",
    title: ["まずは、", "お品物について", "お聞かせください。"],
    text: "お住まいの市区町村や、お品物の種類、おおよその点数をお知らせください。名前が分からないものも、分かる範囲でお聞かせいただければ大丈夫です。",
  },
  {
    number: "02",
    title: ["ご都合に合わせて", "訪問日時を決めます。"],
    text: "お住まいの地域やお品物の内容、点数、搬出条件などを確認し、お伺いできる日時をご案内します。",
  },
  {
    number: "03",
    title: ["お品物を拝見し、", "査定額とその理由を", "ご説明します。"],
    text: "素材や状態、現在の需要などを確認し、一点ずつ査定します。気になることがありましたら、その場でお気軽にお尋ねください。",
  },
  {
    number: "04",
    title: ["ご納得いただけましたら、", "その場で現金を", "お渡しします。"],
    text: "査定内容にご納得いただいたうえで、ご本人確認と必要な書面の確認を行い、現金でお支払いします。迷われている場合は、売却を見送っていただいても構いません。",
  },
];

// TODO: 査定にかかる時間・売却後のお取り消しはクライアント確認用の文案。確定したら差し替える
// 売却後のお取り消しは、特定商取引法の訪問購入のクーリング・オフ（契約書面を受け取った日から8日間・物品の引き渡し拒否・一部の物品は対象外）に沿った文言
const details = [
  {
    label: ["査定にかかる時間"],
    text: "お品物の種類や点数によって異なりますが、数点であれば30分〜1時間ほどが目安です。量が多い場合は、ご予約の際におおよその時間をお伝えします。",
  },
  {
    label: ["ご用意いただくもの"],
    text: "ご本人確認書類をご用意ください。箱・保証書・付属品があれば、一緒に拝見します。",
  },
  {
    label: ["売却後のお取り消し・", "クーリング・オフについて"],
    text: "ご自宅での買取にはクーリング・オフ制度があります。契約書面を受け取った日を含めて8日間は、書面または電磁的記録で契約を解除でき、その間はお品物の引き渡しをお断りいただくこともできます。家具や持ち運びの難しい家電など、制度の対象外となるお品物は契約の際にご説明します。",
  },
];

export function FlowSection() {
  return (
    <section
      id="flow"
      className="
        [--py:72]
        md:[--py:104]
        w-full bg-cream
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
        {/* 見出し */}
        <div
          className="
            [--gap:16] [--w:520]
            md:[--gap:48]
            grid grid-cols-1
            gap-[calc(var(--gap)*var(--space-unit))]
            lg:grid-cols-[minmax(0,1fr)_calc(var(--w)*var(--unit))] lg:items-end
          "
        >
          <FadeIn className="flex min-w-0 flex-col">
            <SectionLabel>Your Visit, Step by Step</SectionLabel>
            <h2
              className="
                [--fs:26] [--top:12]
                md:[--fs:40] md:[--top:20]
                mt-[calc(var(--top)*var(--space-unit))]
                font-serif
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-medium leading-[1.5] tracking-[0.03em] text-ink
              "
            >
              <Phrases items={["出張買取の", "流れと費用"]} />
            </h2>
          </FadeIn>
          <FadeIn
            as="p"
            delay={0.1}
            className="
              [--fs:16]
              min-w-0
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.9] tracking-[0.03em] text-copy
            "
          >
            <KeepTail
              text={`売るかどうかを決める前に、まずはお話から。${contactMethodsLabel}でのご予約の際に、お品物の内容やご希望を伺います。`}
            />
          </FadeIn>
        </div>

        {/* 費用について（3つの0円） */}
        <FadeIn
          className="
            [--top:32] [--px:16] [--py:28]
            md:[--top:48] md:[--px:48] md:[--py:44]
            flex flex-col
            mt-[calc(var(--top)*var(--space-unit))]
            px-[calc(var(--px)*var(--space-unit))]
            py-[calc(var(--py)*var(--space-unit))]
            border-y border-gold
            bg-white
          "
        >
          <h3
            className="
              [--fs:18]
              md:[--fs:22]
              font-serif
              text-center
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-medium leading-[1.6] tracking-[0.06em] text-ink
            "
          >
            費用について
          </h3>
          <dl
            className="
              [--top:16]
              md:[--top:24]
              grid grid-cols-[1fr_1fr_1.3fr] md:grid-cols-3
              mt-[calc(var(--top)*var(--space-unit))]
            "
          >
            {fees.map((fee) => (
              <div
                key={fee}
                className="
                  [--px:4] [--gap:2]
                  md:[--px:16] md:[--gap:4]
                  flex min-w-0 flex-col items-center
                  gap-[calc(var(--gap)*var(--space-unit))]
                  px-[calc(var(--px)*var(--space-unit))]
                  [&:not(:first-child)]:border-l [&:not(:first-child)]:border-gold/60
                "
              >
                <dt
                  className="
                    [--fs:14]
                    md:[--fs:17]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    font-medium leading-[1.6] text-ink whitespace-nowrap md:tracking-[0.04em]
                  "
                >
                  {fee}
                </dt>
                <dd className="flex items-baseline text-navy">
                  <span
                    className="
                      [--fs:38]
                      md:[--fs:54]
                      font-numeral
                      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                      font-medium leading-[1.1]
                    "
                  >
                    0
                  </span>
                  <span
                    className="
                      [--fs:15] [--left:2]
                      md:[--fs:20] md:[--left:4]
                      ml-[calc(var(--left)*var(--space-unit))]
                      font-serif
                      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                      font-medium leading-[1.1]
                    "
                  >
                    円
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <p
            className="
              [--fs:15] [--top:20]
              md:[--fs:16] md:[--top:28]
              flex flex-col
              mt-[calc(var(--top)*var(--space-unit))]
              text-left
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.9] tracking-[0.03em] text-copy
              md:items-center md:text-center
            "
          >
            <span>
              <Phrases items={["査定額を聞いてから、", "ゆっくりお考えください。"]} />
            </span>
            <span>
              <Phrases items={["売却を見送られる場合も、", "費用はかかりません。"]} />
            </span>
          </p>
        </FadeIn>

        <div
          className="
            [--top:40] [--gap:40] [--w:440]
            md:[--top:64] md:[--gap:72]
            grid grid-cols-1 items-start
            mt-[calc(var(--top)*var(--space-unit))]
            gap-[calc(var(--gap)*var(--space-unit))]
            lg:grid-cols-[minmax(0,1fr)_calc(var(--w)*var(--unit))]
          "
        >
          {/* ご利用の流れ（4ステップ） */}
          <div className="flex min-w-0 flex-col">
            <h3
              className="
                [--fs:18] [--bottom:8]
                md:[--fs:22] md:[--bottom:12]
                pb-[calc(var(--bottom)*var(--space-unit))]
                border-b border-gold/50
                font-serif
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-medium leading-[1.6] tracking-[0.06em] text-ink
              "
            >
              ご利用の流れ
            </h3>
            <ol className="flex flex-col">
              {steps.map((step, index) => (
                <li
                  key={step.number}
                  className="
                    [--py:24] [--w:44]
                    md:[--py:30] md:[--w:68]
                    grid grid-cols-[calc(var(--w)*var(--unit))_minmax(0,1fr)] items-baseline
                    py-[calc(var(--py)*var(--space-unit))]
                    border-b border-rule
                  "
                >
                  <p
                    className="
                      [--fs:24]
                      md:[--fs:30]
                      font-numeral
                      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                      italic leading-[1.3] text-gold-dark
                    "
                  >
                    <span className="sr-only">ステップ</span>
                    {step.number}
                  </p>
                  <FadeIn delay={0.08 * index} className="flex min-w-0 flex-col">
                    <h4
                      className="
                        [--fs:19]
                        md:[--fs:23]
                        font-serif
                        text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                        font-medium leading-[1.6] tracking-[0.03em] text-ink
                      "
                    >
                      <Phrases items={step.title} />
                    </h4>
                    <p
                      className="
                        [--fs:16] [--top:8]
                        md:[--top:12]
                        mt-[calc(var(--top)*var(--space-unit))]
                        text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                        leading-[1.9] tracking-[0.03em] text-copy
                      "
                    >
                      <KeepTail text={step.text} />
                    </p>
                  </FadeIn>
                </li>
              ))}
            </ol>
          </div>

          {/* 査定時間・ご用意いただくもの・クーリング・オフ */}
          <FadeIn
            delay={0.1}
            className="
              [--px:22] [--py:8]
              md:[--px:32] md:[--py:12]
              flex min-w-0 flex-col
              px-[calc(var(--px)*var(--space-unit))]
              py-[calc(var(--py)*var(--space-unit))]
              border border-rule
              bg-white
            "
          >
            <dl className="flex flex-col">
              {details.map((detail) => (
                <div
                  key={detail.label.join("")}
                  className="
                    [--py:20]
                    md:[--py:24]
                    flex flex-col
                    py-[calc(var(--py)*var(--space-unit))]
                    [&:not(:first-child)]:border-t [&:not(:first-child)]:border-rule
                  "
                >
                  <dt
                    className="
                      [--fs:17]
                      md:[--fs:19]
                      font-serif
                      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                      font-medium leading-[1.6] tracking-[0.04em] text-ink
                    "
                  >
                    <Phrases items={detail.label} />
                  </dt>
                  <dd
                    className="
                      [--fs:15] [--top:8]
                      md:[--fs:16]
                      mt-[calc(var(--top)*var(--space-unit))]
                      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                      leading-[1.9] tracking-[0.03em] text-copy
                    "
                  >
                    <KeepTail text={detail.text} keepTogether={["30分〜1時間", "8日間"]} />
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
