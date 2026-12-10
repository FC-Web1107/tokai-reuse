import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, PhraseText, Phrases } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";

/*
  よくある質問（BEFORE YOU ASK）
  - 質問は <details> / <summary> で開閉する（JavaScript 不要）
  - 質問・回答は元サイト（tokai-premium-reuse-original-comparison）の文言
  - 「ご用意いただくもの」は流れ・費用の欄に移し、構成書の「品物が一点だけでも」を追加
*/

const faqs = [
  {
    question: "掲載されていない品物も相談できますか？",
    answer:
      "はい。掲載のない品物や、名前・価値がわからないものもご相談ください。買取の可否は品目・状態・需要等を確認して判断します。お酒は取り扱っておりません。",
  },
  {
    question: "品物が一点だけでも、来てもらえますか？",
    // TODO: 回答はクライアント確認用の文案。確定したら差し替える
    answer:
      "はい、一点からでも伺います。お住まいの地域と品物の種類をお知らせいただければ、訪問できる日時をご案内します。",
  },
  {
    question: "古いものや、壊れたものでも見てもらえますか？",
    answer:
      "品物によっては査定できる場合があります。処分する前に、種類や状態をお知らせください。すべての品物の買取をお約束するものではありません。",
  },
  {
    question: "査定を受けたら、必ず売る必要がありますか？",
    answer:
      "いいえ。金額やご説明に納得いただけなければ、売却を見送っていただけます。迷われている時も、遠慮なくお伝えください。",
  },
  {
    question: "家具や家電も相談できますか？",
    answer:
      "普通車に積載できる小型家具・家電を中心にご相談を承ります。家電は原則製造5年以内が対象です。小型家具は状態・搬出条件を確認します。大型品は専門業者をご案内できる場合があります。",
  },
  {
    question: "写真を送れば、金額がわかりますか？",
    answer:
      "写真は事前確認の参考になりますが、素材・真贋・動作・傷などは実物の確認が必要です。最終的な買取金額は実物の査定後にご案内します。",
  },
  {
    question: "家族と一緒に相談しても大丈夫ですか？",
    answer:
      "もちろんです。お一人でも、ご家族と一緒でも、ご希望に合わせてご相談ください。ご本人以外の所有物は、所有者の意思や売却権限を確認させていただきます。",
  },
  {
    question: "訪問日時と支払い方法を教えてください。",
    answer:
      "ご希望の日時を伺い、お住まいの地域・品物・予約状況を確認して訪問可能な日時をご案内します。買取代金は、本人確認と書面の確認後に現金でお支払いします。",
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      className="
        [--py:64]
        md:[--py:100]
        w-full bg-cream
        py-[calc(var(--py)*var(--space-unit))]
      "
    >
      <div
        className="
          [--px:20] [--gap:28] [--w:400]
          md:[--px:50] md:[--gap:0]
          mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start
          gap-[calc(var(--gap)*var(--space-unit))]
          px-[calc(var(--px)*var(--space-unit))]
          md:grid-cols-[calc(var(--w)*var(--unit))_minmax(0,1fr)]
        "
      >
        {/* 見出し */}
        <FadeIn className="flex min-w-0 flex-col">
          <SectionLabel>Before You Ask</SectionLabel>
          <h2
            className="
              [--fs:22] [--top:12]
              md:[--fs:21] md:[--top:16]
              mt-[calc(var(--top)*var(--space-unit))]
              font-serif text-balance [word-break:auto-phrase]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-normal leading-[1.6] tracking-[0em] text-ink
            "
          >
            <Phrases items={["気になることに、", "お答えします。"]} />
          </h2>
          <p
            className="
              [--fs:14] [--top:14] [--w:350]
              md:[--fs:13] md:[--top:23] md:[--w:330]
              mt-[calc(var(--top)*var(--space-unit))]
              w-full max-w-[calc(var(--w)*var(--unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[2.1] tracking-[0.02em] text-copy
            "
          >
            <Phrases items={["こちらにないご質問も、", "電話・メールで", "お気軽にお聞かせください。"]} />
          </p>
        </FadeIn>

        {/* 質問リスト */}
        <div className="min-w-0 border-t border-rule">
          {faqs.map((faq, index) => (
            <FadeIn key={faq.question} delay={0.05 * index} className="border-b border-rule">
              <details className="group">
                <summary
                  className="
                    [--py:22] [--gap:14]
                    md:[--py:27] md:[--gap:15]
                    flex cursor-pointer list-none items-center
                    gap-[calc(var(--gap)*var(--space-unit))]
                    py-[calc(var(--py)*var(--space-unit))]
                    [&::-webkit-details-marker]:hidden
                  "
                >
                  <span
                    aria-hidden="true"
                    className="
                      [--fs:20]
                      shrink-0
                      font-numeral
                      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                      leading-[1.2] text-gold-dark
                    "
                  >
                    Q
                  </span>
                  <span
                    className="
                      [--fs:15]
                      md:[--fs:14]
                      min-w-0 flex-1
                      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                      leading-[1.6] tracking-[0.02em] text-ink [word-break:auto-phrase]
                    "
                  >
                    <PhraseText text={faq.question} />
                  </span>
                  {/* 開閉アイコン（＋ / 開いたら × に回転） */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 14 14"
                    fill="none"
                    className="
                      [--w:13]
                      h-auto w-[calc(var(--w)*var(--unit))]
                      shrink-0
                      text-gold
                      transition-transform duration-300
                      group-open:rotate-45
                    "
                  >
                    <path d="M7 0v14M0 7h14" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                  </svg>
                </summary>
                <p
                  className="
                    [--fs:14] [--left:28] [--bottom:22]
                    md:[--fs:13] md:[--left:29] md:[--bottom:27]
                    ml-[calc(var(--left)*var(--space-unit))]
                    pb-[calc(var(--bottom)*var(--space-unit))]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[2] tracking-[0.02em] text-copy
                  "
                >
                  <KeepTail text={faq.answer} />
                </p>
              </details>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
