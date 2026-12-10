import { ButtonLink } from "@/components/ui/button-link";
import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, Phrases } from "@/components/ui/phrase-text";

/*
  ファーストビュー
  - 背景写真は仮画像（IMG-01・AI生成）。濃紺のグラデーションを重ねている
    TODO: 仮画像（IMG-01）。正式な写真を受領したら public/main/fv/main-visual.webp を差し替える
  - 冒頭の1画面で「何の店か（一宮市の出張買取）」「電話番号と受付時間」「安心材料（古物商許可・無理な買取をしない・費用）」がわかるようにする
  - 下部の帯（安心材料の3点）もこのセクションに含める
  - 数値はデザイン画像（PC）からの推定値。SPはPCの意図を引き継いだ独自設計
*/

// text は改行してよい区切りごとの配列（画面幅が狭いときは区切りの位置で折り返す）
const trustPoints = [
  { label: "古物商許可", text: ["愛知県公安委員会 ", "第542632615600号"] },
  { label: "お約束", text: ["無理な買取や、", "売却の勧誘はいたしません"] },
  // TODO: 費用はクライアント確認用の文案。確定したら差し替える
  { label: "費用", text: ["出張費・査定料 ", "無料"] },
];

export function FvSection() {
  return (
    <section className="w-full bg-navy">
      {/* メインビジュアル（背景写真＋グラデーション） */}
      <div
        className="
          w-full bg-navy bg-cover bg-center
          [background-image:linear-gradient(180deg,rgba(24,37,54,0.82)_0%,rgba(24,37,54,0.9)_100%),url('/main/fv/main-visual.webp')]
          md:[background-image:linear-gradient(90deg,rgba(24,37,54,1)_0%,rgba(24,37,54,0.96)_36%,rgba(24,37,54,0.55)_62%,rgba(24,37,54,0.4)_100%),url('/main/fv/main-visual.webp')]
        "
      >
        <div
          className="
            [--px:20] [--top:72] [--bottom:64]
            md:[--px:50] md:[--top:96] md:[--bottom:88]
            mx-auto flex w-full max-w-[1280px] flex-col items-start
            px-[calc(var(--px)*var(--space-unit))]
            pt-[calc(var(--top)*var(--space-unit))]
            pb-[calc(var(--bottom)*var(--space-unit))]
          "
        >
          {/* 対応エリア */}
          <FadeIn
            as="p"
            className="
              [--fs:11]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.5] tracking-[0.15em] text-white/80
            "
          >
            <Phrases items={["一宮市を拠点とする出張買取 ／ ", "愛知・岐阜・三重を中心に全国対応可（ご予約制）"]} />
          </FadeIn>

          {/* キャッチコピー */}
          <FadeIn
            as="h1"
            delay={0.15}
            className="
              [--fs:32] [--top:20]
              md:[--fs:60] md:[--top:26]
              mt-[calc(var(--top)*var(--space-unit))]
              font-serif
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-normal leading-[1.65] tracking-[0.01em] text-white
              md:leading-[1.7]
            "
          >
            <span className="block">大切なお品物に、</span>
            <span
              className="
                [--left:40]
                md:[--left:46]
                block
                ml-[calc(var(--left)*var(--unit))]
              "
            >
              ふさわしい価値を。
            </span>
          </FadeIn>

          {/* リード文 */}
          <FadeIn
            as="p"
            delay={0.3}
            className="
              [--fs:14] [--top:20] [--w:350]
              md:[--top:25] md:[--w:462]
              mt-[calc(var(--top)*var(--space-unit))]
              w-full max-w-[calc(var(--w)*var(--unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[2] tracking-[0.06em] text-white/85
              md:leading-[2.2]
            "
          >
            <KeepTail text="「これって、値段つくの？」そのひと言から、はじめませんか。時計やジュエリーも、ご自宅に眠る小さなものも。お品物と、その向こうにある想いを丁寧に拝見します。" />
          </FadeIn>

          {/* ボタン */}
          <FadeIn
            delay={0.45}
            className="
              [--top:28] [--gap:14]
              md:[--top:35]
              flex flex-wrap
              mt-[calc(var(--top)*var(--space-unit))]
              gap-[calc(var(--gap)*var(--space-unit))]
            "
          >
            <ButtonLink href="tel:0586502840" variant="gold">
              電話で相談する
            </ButtonLink>
            <ButtonLink href="#contact" variant="outlineLight">
              メール・LINEで相談する
            </ButtonLink>
          </FadeIn>

          {/* 電話番号・受付時間 */}
          <FadeIn
            as="p"
            delay={0.5}
            className="
              [--fs:13] [--top:16]
              md:[--top:18]
              mt-[calc(var(--top)*var(--space-unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.7] tracking-[0.04em] text-white/85
            "
          >
            お電話でのご相談：
            <a
              href="tel:0586502840"
              className="
                [--fs:20]
                font-serif
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                tracking-[0.06em] text-white
              "
            >
              0586-50-2840
            </a>
            {/* TODO: 受付時間はクライアント確認用の文案。確定したら差し替える */}
            <span className="inline-block">（受付時間 9:00〜18:00）</span>
          </FadeIn>

          {/* 注記 */}
          <FadeIn
            as="p"
            delay={0.6}
            className="
              [--fs:11] [--top:20]
              md:[--top:22]
              mt-[calc(var(--top)*var(--space-unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.7] tracking-[0.02em] text-white/70 md:[word-break:auto-phrase]
            "
          >
            <KeepTail text="査定担当：松本 祐輝 ／ 売れるかわからない品物も、ご相談ください。" />
          </FadeIn>
        </div>
      </div>

      {/* 下部の帯（安心材料） */}
      <ul
        className="
          [--px:20] [--py:18] [--gap:10]
          md:[--px:50] md:[--py:24] lg:[--gap:0]
          mx-auto grid w-full max-w-[1280px] grid-cols-1
          gap-[calc(var(--gap)*var(--space-unit))]
          px-[calc(var(--px)*var(--space-unit))]
          py-[calc(var(--py)*var(--space-unit))]
          lg:grid-cols-3
        "
      >
        {trustPoints.map((point, index) => (
          <FadeIn
            key={point.label}
            as="li"
            delay={0.1 * index}
            className="
              [--px:24]
              flex flex-col
              lg:px-[calc(var(--px)*var(--space-unit))]
              lg:first:pl-0
              lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-white/20
            "
          >
            <span
              className="
                [--fs:11]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.6] tracking-[0.08em] text-gold
              "
            >
              {point.label}
            </span>
            <span
              className="
                [--fs:15]
                md:[--fs:16]
                font-serif
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.6] tracking-[0.04em] text-white
              "
            >
              <Phrases items={point.text} />
            </span>
          </FadeIn>
        ))}
      </ul>
    </section>
  );
}
