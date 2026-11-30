import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionLabel } from "@/components/ui/section-label";
import { asset } from "@/lib/utils";

/*
  お問い合わせ（LET'S START WITH A CONVERSATION）
  - 元サイト（tokai-premium-reuse-original-comparison）の内容・数値をもとに実装
  - 背景写真は元サイトの素材。濃紺のグラデーションを重ねている
  - LINE・Instagram はリンク先が未確定（元サイトでも「準備中」）のため、ボタンの見た目のみ表示
    TODO: リンク先が決まったら <a href="..." target="_blank" rel="noopener noreferrer"> に変更する
  - SP：連絡先ボックス・相談内容を縦積み（独自設計）
*/

const phoneNumber = "0586-50-2840";
const phoneHref = "tel:0586502840";
const mailAddress = "info@tokai-reuse.jp";
const mailHref = `mailto:${mailAddress}?subject=${encodeURIComponent("出張買取のご相談")}`;

const contactOptions = [
  {
    label: "お電話でのご相談",
    value: phoneNumber,
    href: phoneHref,
    note: "タップして電話をかける",
    valueSizeClass: "[--fs:24] md:[--fs:27]",
  },
  {
    label: "メールでのご相談",
    value: mailAddress,
    href: mailHref,
    note: "メールアプリを開く",
    valueSizeClass: "[--fs:18] md:[--fs:19]",
  },
];

const consultationPoints = [
  { number: "01", text: "お住まいの市区町村" },
  { number: "02", text: "品物の種類・おおよその量" },
  { number: "03", text: "ご希望の訪問日時" },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="
        [--py:64]
        md:[--py:100]
        w-full bg-navy bg-cover bg-center
        py-[calc(var(--py)*var(--space-unit))]
        [background-image:linear-gradient(rgba(11,24,39,0.82),rgba(11,24,39,0.82)),url('/main/contact/contact-background.webp')]
        md:[background-image:linear-gradient(90deg,rgba(11,24,39,0.85),rgba(11,24,39,0.74)),url('/main/contact/contact-background.webp')]
      "
    >
      <div
        className="
          [--px:20]
          md:[--px:50]
          mx-auto flex w-full max-w-[1280px] flex-col items-center
          px-[calc(var(--px)*var(--space-unit))]
          text-center
        "
      >
        {/* 見出し・リード文 */}
        <FadeIn className="flex flex-col items-center">
          <SectionLabel
            tone="goldOnDark"
            className="[--fs:10] md:[--fs:10] tracking-[0.23em] text-gold-light"
          >
            Let&apos;s Start with a Conversation
          </SectionLabel>
          <h2
            className="
              [--top:14]
              md:[--top:18]
              flex flex-col
              mt-[calc(var(--top)*var(--space-unit))]
              font-serif text-balance [word-break:auto-phrase]
              font-medium text-white
            "
          >
            <span
              className="
                [--fs:22]
                md:[--fs:39]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.7] tracking-[0.01em]
                md:leading-[1.85]
              "
            >
              「これ、見てもらえますか？」
            </span>
            <span
              className="
                [--fs:20]
                md:[--fs:34]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.7] tracking-[0.01em]
                md:leading-[1.85]
              "
            >
              まずは、それだけで大丈夫。
            </span>
          </h2>
          <p
            className="
              [--fs:14] [--top:18]
              md:[--fs:13] md:[--top:23]
              mt-[calc(var(--top)*var(--space-unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[2] text-[#e1e7ed] text-pretty [word-break:auto-phrase]
              md:leading-[2.1]
            "
          >
            お品物のことも、お片づけのことも。売るかどうかを決める前に、お気軽にご相談ください。
          </p>
        </FadeIn>

        {/* LINE・Instagram（リンク準備中） */}
        <FadeIn
          delay={0.1}
          className="
            [--top:28] [--gap:16]
            md:[--top:35] md:[--gap:22]
            flex items-center justify-center
            mt-[calc(var(--top)*var(--space-unit))]
            gap-[calc(var(--gap)*var(--space-unit))]
          "
        >
          {/* TODO: LINEのリンク先が決まったら <a> に変更する */}
          <div
            className="
              [--px:16] [--py:14] [--gap:10] [--fs:13]
              md:[--px:25] md:[--py:16] md:[--gap:12] md:[--fs:14]
              flex items-center
              gap-[calc(var(--gap)*var(--space-unit))]
              px-[calc(var(--px)*var(--space-unit))]
              py-[calc(var(--py)*var(--space-unit))]
              bg-[#079849]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.5] text-white
            "
          >
            <Image
              src={asset("/common/line-icon-white.svg")}
              alt=""
              width={40}
              height={40}
              unoptimized
              className="
                [--w:34] [--h:34]
                md:[--w:38] md:[--h:38]
                shrink-0
                w-[calc(var(--w)*var(--unit))]
                h-[calc(var(--h)*var(--unit))]
              "
            />
            <span>LINEからのお問い合わせはこちら</span>
          </div>

          {/* TODO: Instagramのリンク先が決まったら <a> に変更する */}
          <div className="flex shrink-0 flex-col items-center">
            <Image
              src={asset("/common/instagram-icon.png")}
              alt=""
              width={200}
              height={200}
              sizes="40px"
              className="
                [--w:40] [--h:40]
                w-[calc(var(--w)*var(--unit))]
                h-[calc(var(--h)*var(--unit))]
              "
            />
            <span
              className="
                [--fs:10] [--top:4]
                mt-[calc(var(--top)*var(--space-unit))]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.4] text-white
              "
            >
              Instagram
            </span>
          </div>
        </FadeIn>

        <FadeIn
          as="p"
          delay={0.15}
          className="
            [--fs:11] [--top:18]
            md:[--top:22]
            mt-[calc(var(--top)*var(--space-unit))]
            text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
            leading-[1.9] text-[#e1e7ed]
          "
        >
          LINE・Instagramのリンクは準備中です。
        </FadeIn>

        {/* 電話・メール */}
        <div
          className="
            [--top:24] [--gap:12] [--w:850]
            md:[--top:30] md:[--gap:24]
            grid w-full max-w-[calc(var(--w)*var(--unit))] grid-cols-1
            mt-[calc(var(--top)*var(--space-unit))]
            gap-[calc(var(--gap)*var(--space-unit))]
            md:grid-cols-2
          "
        >
          {contactOptions.map((option, index) => (
            <FadeIn key={option.label} delay={0.1 * index} className="flex">
              <a
                href={option.href}
                className="
                  [--px:15] [--py:24] [--gap:6]
                  md:[--py:26] md:[--gap:8]
                  flex w-full flex-col items-center justify-center
                  gap-[calc(var(--gap)*var(--space-unit))]
                  px-[calc(var(--px)*var(--space-unit))]
                  py-[calc(var(--py)*var(--space-unit))]
                  border border-[#82938c]
                  bg-[rgba(16,36,54,0.4)]
                  text-white
                  transition-colors duration-300
                  hover:bg-[rgba(16,36,54,0.7)]
                "
              >
                <span
                  className="
                    [--fs:12]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[1.95] text-gold-light
                  "
                >
                  {option.label}
                </span>
                <span
                  className={`
                    ${option.valueSizeClass}
                    break-all
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[1.6] tracking-[0.02em]
                  `}
                >
                  {option.value}
                </span>
                <span
                  className="
                    [--fs:10]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[1.95] text-[#bfcdce]
                  "
                >
                  {option.note}
                </span>
              </a>
            </FadeIn>
          ))}
        </div>

        {/* ご相談時に伺うこと */}
        <ul
          className="
            [--top:24] [--py:18] [--gap:8] [--w:850]
            md:[--top:30] md:[--py:22] md:[--gap:0]
            grid w-full max-w-[calc(var(--w)*var(--unit))] grid-cols-1
            mt-[calc(var(--top)*var(--space-unit))]
            gap-[calc(var(--gap)*var(--space-unit))]
            pt-[calc(var(--py)*var(--space-unit))]
            border-t border-[#657977]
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
                [--fs:12] [--gap:10]
                flex items-baseline
                gap-[calc(var(--gap)*var(--space-unit))]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.95] text-[#c5d0cf]
              "
            >
              <span className="text-[#e2cb9f]">{point.number}</span>
              <span>{point.text}</span>
            </FadeIn>
          ))}
        </ul>

        <FadeIn
          as="p"
          className="
            [--fs:11] [--top:18]
            md:[--top:22]
            mt-[calc(var(--top)*var(--space-unit))]
            text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
            leading-[1.9] text-[#e1e7ed] text-pretty [word-break:auto-phrase]
          "
        >
          写真があれば、事前確認の参考になります。最終的な買取金額は実物を確認してご案内します。
        </FadeIn>
      </div>
    </section>
  );
}
