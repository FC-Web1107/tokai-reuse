import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, PhraseText, Phrases } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";
import { contactMethodsLabel } from "@/lib/site-config";

/*
  よくある質問（BEFORE YOU ASK）
  - 質問は <details> / <summary> で開閉する（JavaScript 不要。キーボードの Enter / Space でも開閉でき、
    開閉の状態はブラウザが読み上げソフトへ伝える）。質問の行全体が押せる範囲
  - 質問・回答は元サイト（tokai-premium-reuse-original-comparison）の文言
  - 「ご用意いただくもの」は流れ・費用の欄に移し、構成書の「品物が一点だけでも」を追加
*/

const faqs = [
  {
    question: "掲載されていないお品物も相談できますか？",
    answer:
      "はい。掲載のないお品物や、名前・価値が分からないものもご相談ください。買取の可否は品目・状態・需要等を確認して判断します。お酒は取り扱っておりません。",
  },
  {
    question: "お品物が一点だけでも、来てもらえますか？",
    // TODO: 回答はクライアント確認用の文案。確定したら差し替える
    answer:
      "はい、一点からでも伺います。お住まいの地域とお品物の種類をお知らせいただければ、訪問できる日時をご案内します。",
  },
  {
    question: "古いものや、壊れたものでも見てもらえますか？",
    answer:
      "お品物によっては査定できる場合があります。処分する前に、種類や状態をお知らせください。すべてのお品物の買取をお約束するものではありません。",
  },
  {
    question: "査定を受けたら、必ず売る必要がありますか？",
    answer:
      "いいえ。金額やご説明に納得いただけなければ、売却を見送っていただけます。迷われているときも、遠慮なくお伝えください。",
  },
  {
    question: "家具や家電も相談できますか？",
    answer:
      "普通車に積載できる小型家具・家電を中心にご相談を承ります。家電は原則製造5年以内が対象です。小型家具は状態・搬出条件を確認します。大型品は専門業者をご案内できる場合があります。",
  },
  {
    question: "写真を送れば、金額が分かりますか？",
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
      "ご希望の日時を伺い、お住まいの地域・お品物・予約状況を確認して訪問可能な日時をご案内します。買取代金は、本人確認と書面の確認後に現金でお支払いします。",
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      className="
        [--py:72]
        md:[--py:104]
        w-full bg-cream
        py-[calc(var(--py)*var(--space-unit))]
      "
    >
      <div
        className="
          [--px:20] [--gap:28] [--w:380]
          md:[--px:50] md:[--gap:56]
          mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start
          gap-[calc(var(--gap)*var(--space-unit))]
          px-[calc(var(--px)*var(--space-unit))]
          lg:grid-cols-[calc(var(--w)*var(--unit))_minmax(0,1fr)]
        "
      >
        {/* 見出し */}
        <FadeIn className="flex min-w-0 flex-col">
          <SectionLabel>Before You Ask</SectionLabel>
          <h2
            className="
              [--fs:22] [--top:12]
              md:[--fs:30] md:[--top:20]
              mt-[calc(var(--top)*var(--space-unit))]
              font-serif
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-medium leading-[1.6] tracking-[0.02em] text-ink
            "
          >
            <Phrases items={["出張買取について、", "よくいただくご質問"]} />
          </h2>
          <p
            className="
              [--fs:16] [--top:14]
              md:[--top:20]
              mt-[calc(var(--top)*var(--space-unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.9] tracking-[0.03em] text-copy
            "
          >
            <Phrases items={["こちらにないご質問も、", `${contactMethodsLabel}で`, "お気軽に", "お聞かせください。"]} />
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
                    md:[--py:26] md:[--gap:16]
                    flex cursor-pointer list-none items-center
                    gap-[calc(var(--gap)*var(--space-unit))]
                    py-[calc(var(--py)*var(--space-unit))]
                    [&::-webkit-details-marker]:hidden
                  "
                >
                  <span
                    aria-hidden="true"
                    className="
                      [--fs:22]
                      md:[--fs:24]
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
                      [--fs:16]
                      md:[--fs:18]
                      min-w-0 flex-1
                      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                      font-medium leading-[1.6] tracking-[0.02em] text-ink [word-break:auto-phrase]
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
                      [--w:15]
                      h-auto w-[calc(var(--w)*var(--unit))]
                      shrink-0
                      text-gold-dark
                      transition-transform duration-300
                      group-open:rotate-45
                    "
                  >
                    <path d="M7 0v14M0 7h14" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                  </svg>
                </summary>
                <p
                  className="
                    [--fs:16] [--left:30] [--bottom:24]
                    md:[--left:34] md:[--bottom:28]
                    ml-[calc(var(--left)*var(--space-unit))]
                    pb-[calc(var(--bottom)*var(--space-unit))]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[1.9] tracking-[0.03em] text-copy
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
