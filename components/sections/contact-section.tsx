import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";
import { Phrases } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";
import { hasInstagram, hasLine, siteConfig } from "@/lib/site-config";
import { asset } from "@/lib/utils";

/*
  お問い合わせ（LET'S START WITH A CONVERSATION）
  - 背景写真は元サイトの素材。パスは asset() を通す（サブディレクトリ配信でも表示されるようにするため）
    写真 → 濃紺のグラデーション → 内容 の順に、Gridの同一セルへ重ねている
  - 問い合わせ方法は「電話・LINE・メール」。リンク先は lib/site-config.ts で管理する
    LINE は URL が未設定のあいだ表示しない（押しても動かないボタンを出さないため）。設定すると3つ並ぶ
  - Instagram は問い合わせ方法ではないため、下部に補助のリンクとして置く（URL未設定のあいだは表示しない）
  - SP：連絡先ボックス・相談内容を縦積み
*/

// text は改行してよい区切りごとの配列
const consultationPoints = [
  { number: "01", text: ["お住まいの", "市区町村"] },
  { number: "02", text: ["お品物の種類・", "おおよその点数"] },
  { number: "03", text: ["ご希望の", "訪問日時"] },
];

const boxClass = `
  [--px:16] [--py:26] [--gap:6]
  md:[--px:20] md:[--py:30] md:[--gap:8]
  flex w-full flex-col items-center justify-center
  gap-[calc(var(--gap)*var(--space-unit))]
  px-[calc(var(--px)*var(--space-unit))]
  py-[calc(var(--py)*var(--space-unit))]
  border border-[#82938c]
  bg-[rgba(16,36,54,0.45)]
  text-white
  transition-colors duration-300
  hover:bg-[rgba(16,36,54,0.75)]
`;

const boxLabelClass = `
  [--fs:15]
  md:[--fs:16]
  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
  font-medium leading-[1.7] tracking-[0.06em] text-gold-light
`;

const boxNoteClass = `
  [--fs:13]
  md:[--fs:14]
  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
  leading-[1.8] tracking-[0.02em] text-[#d5dfe0]
`;

export function ContactSection() {
  return (
    <section
      id="contact"
      style={{ backgroundImage: `url('${asset("/main/contact/contact-background.webp")}')` }}
      className="grid w-full bg-navy bg-cover bg-center"
    >
      {/* 文字を読みやすくする濃紺のグラデーション */}
      <div
        aria-hidden="true"
        className="
          col-start-1 row-start-1
          bg-[linear-gradient(rgba(11,24,39,0.84),rgba(11,24,39,0.84))]
          md:bg-[linear-gradient(90deg,rgba(11,24,39,0.86),rgba(11,24,39,0.76))]
        "
      />

      <div
        className="
          [--px:20] [--py:72]
          md:[--px:50] md:[--py:104]
          z-[1] col-start-1 row-start-1
          mx-auto flex w-full max-w-[1280px] flex-col items-center
          px-[calc(var(--px)*var(--space-unit))]
          py-[calc(var(--py)*var(--space-unit))]
          text-center
        "
      >
        {/* 見出し・リード文 */}
        <FadeIn className="flex flex-col items-center">
          <SectionLabel tone="goldOnDark" className="tracking-[0.2em] text-gold-light">
            Let&apos;s Start with a Conversation
          </SectionLabel>
          <h2
            className="
              [--top:14]
              md:[--top:20]
              flex flex-col
              mt-[calc(var(--top)*var(--space-unit))]
              font-serif
              font-medium text-white
            "
          >
            <span
              className="
                [--fs:23]
                md:[--fs:40]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.6] tracking-[0.02em]
              "
            >
              「これ、見てもらえますか？」
            </span>
            <span
              className="
                [--fs:20]
                md:[--fs:32]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.6] tracking-[0.02em]
              "
            >
              <Phrases items={["そのひと言から、", "お気軽にご相談ください。"]} />
            </span>
          </h2>
          <p
            className="
              [--fs:16] [--top:18]
              md:[--fs:17] md:[--top:24]
              flex flex-col
              mt-[calc(var(--top)*var(--space-unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.9] tracking-[0.04em] text-[#e9eef2]
            "
          >
            <span>
              <Phrases items={["お品物のことも、", "お片付けのことも。"]} />
            </span>
            <span>
              <Phrases items={["売るかどうかが", "決まっていなくても", "大丈夫です。"]} />
            </span>
            <span>
              <Phrases items={["まずは、", "気になっていることを", "お聞かせください。"]} />
            </span>
          </p>
        </FadeIn>

        {/* 問い合わせ方法（電話・LINE・メール） */}
        <ul
          className={`
            [--top:32] [--gap:12]
            md:[--top:44] md:[--gap:20]
            grid w-full max-w-[calc(var(--w)*var(--unit))] grid-cols-1
            mt-[calc(var(--top)*var(--space-unit))]
            gap-[calc(var(--gap)*var(--space-unit))]
            ${hasLine ? "[--w:1080] lg:grid-cols-3" : "[--w:860] md:grid-cols-2"}
          `}
        >
          {/* LINE（メインのお問い合わせ先のため先頭に置く。URLが設定されているときだけ表示） */}
          {hasLine && (
            <FadeIn as="li" className="flex">
              <a
                href={siteConfig.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={boxClass}
              >
                <span className={boxLabelClass}>LINEでのご相談</span>
                <span
                  className="
                    [--px:20] [--py:12] [--gap:10] [--fs:16]
                    md:[--fs:17]
                    flex items-center
                    gap-[calc(var(--gap)*var(--space-unit))]
                    px-[calc(var(--px)*var(--space-unit))]
                    py-[calc(var(--py)*var(--space-unit))]
                    bg-[#06a94d]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    font-medium leading-[1.5] tracking-[0.04em] whitespace-nowrap
                  "
                >
                  <Image
                    src={asset("/common/line-icon-white.svg")}
                    alt=""
                    width={40}
                    height={40}
                    unoptimized
                    className="
                      [--w:28] [--h:28]
                      shrink-0
                      w-[calc(var(--w)*var(--unit))]
                      h-[calc(var(--h)*var(--unit))]
                    "
                  />
                  LINEで相談する
                </span>
                <span className={boxNoteClass}>
                  <Phrases items={["友だち追加のうえ、", "メッセージをお送りください"]} />
                </span>
              </a>
            </FadeIn>
          )}

          {/* 電話 */}
          <FadeIn as="li" delay={0.1} className="flex">
            <a href={siteConfig.phoneHref} className={boxClass}>
              <span className={boxLabelClass}>お電話でのご相談</span>
              <span
                className="
                  [--fs:28]
                  md:[--fs:32]
                  font-serif
                  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                  font-medium leading-[1.4] tracking-[0.04em] whitespace-nowrap
                "
              >
                {siteConfig.phoneNumber}
              </span>
              <span className={boxNoteClass}>受付時間 {siteConfig.receptionHours}</span>
            </a>
          </FadeIn>

          {/* メール */}
          <FadeIn as="li" delay={0.2} className="flex">
            <a href={siteConfig.mailHref} className={boxClass}>
              <span className={boxLabelClass}>メールでのご相談</span>
              <span
                className="
                  [--fs:20]
                  md:[--fs:22]
                  break-all
                  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                  font-medium leading-[1.6] tracking-[0.02em]
                "
              >
                {siteConfig.mailAddress}
              </span>
              {/* TODO: 返信の目安はクライアント確認用の文案。確定したら差し替える */}
              <span className={boxNoteClass}>2営業日以内にお返事します</span>
            </a>
          </FadeIn>
        </ul>

        {/* ご相談の際にお知らせいただきたいこと */}
        <div
          className="
            [--top:32] [--py:24] [--w:860]
            md:[--top:44] md:[--py:28]
            flex w-full max-w-[calc(var(--w)*var(--unit))] flex-col
            mt-[calc(var(--top)*var(--space-unit))]
            pt-[calc(var(--py)*var(--space-unit))]
            border-t border-[#657977]
          "
        >
          <FadeIn
            as="h3"
            className="
              [--fs:16]
              md:[--fs:18]
              font-serif
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-medium leading-[1.7] tracking-[0.06em] text-white
            "
          >
            ご相談の際にお知らせください
          </FadeIn>
          <ul
            className="
              [--top:14] [--gap:6]
              md:[--top:18] md:[--gap:0]
              grid grid-cols-1
              mt-[calc(var(--top)*var(--space-unit))]
              gap-[calc(var(--gap)*var(--space-unit))]
              text-left
              md:grid-cols-3
            "
          >
            {consultationPoints.map((point, index) => (
              <FadeIn
                key={point.number}
                as="li"
                delay={0.08 * index}
                className="
                  [--fs:16] [--gap:10]
                  flex items-baseline
                  gap-[calc(var(--gap)*var(--space-unit))]
                  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                  leading-[1.9] tracking-[0.03em] text-[#e9eef2]
                  md:justify-center
                "
              >
                <span className="font-numeral text-gold-light">{point.number}</span>
                <span>
                  <Phrases items={point.text} />
                </span>
              </FadeIn>
            ))}
          </ul>
          <FadeIn
            as="p"
            className="
              [--fs:15] [--top:16]
              md:[--fs:16] md:[--top:20]
              mt-[calc(var(--top)*var(--space-unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-medium leading-[1.9] tracking-[0.03em] text-white
            "
          >
            <Phrases items={["分かる範囲で", "お知らせいただければ", "大丈夫です。"]} />
          </FadeIn>
          <FadeIn
            as="p"
            className="
              [--fs:13] [--top:10]
              md:[--fs:14] md:[--top:12]
              mt-[calc(var(--top)*var(--space-unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.9] tracking-[0.02em] text-[#d5dfe0]
            "
          >
            <Phrases
              items={["写真があれば、", "事前確認の参考になります。", "最終的な買取金額は", "実物を確認してご案内します。"]}
            />
          </FadeIn>
        </div>

        {/* Instagram（補助のリンク。URLが設定されているときだけ表示） */}
        {hasInstagram && (
          <FadeIn
            className="
              [--top:24]
              md:[--top:28]
              mt-[calc(var(--top)*var(--space-unit))]
            "
          >
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                [--gap:10] [--fs:14]
                md:[--fs:15]
                inline-flex items-center
                gap-[calc(var(--gap)*var(--space-unit))]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.6] tracking-[0.04em] text-white
                underline underline-offset-4
                transition-opacity duration-300 hover:opacity-70
              "
            >
              <Image
                src={asset("/common/instagram-icon.png")}
                alt=""
                width={200}
                height={200}
                sizes="28px"
                className="
                  [--w:28] [--h:28]
                  w-[calc(var(--w)*var(--unit))]
                  h-[calc(var(--h)*var(--unit))]
                "
              />
              Instagramでも情報をお届けしています
            </a>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
