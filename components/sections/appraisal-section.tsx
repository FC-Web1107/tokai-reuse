import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, Phrases } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";
import { asset } from "@/lib/utils";

/*
  査定担当者の紹介・想い
  - 以前の「WHY WE CARE」「PERSONAL APPRAISAL」「CARE IN EVERY DETAIL」を1つにまとめた欄
  - 写真は査定担当（松本 祐輝）。文章・名前も査定担当のもの（代表挨拶は message-section）
  - PC：左に写真（約45%）、右に見出し・文章（約55%）
    SP：見出し → 写真 → 本文 → 名前 の順（HTMLの順番どおり。PCはGridの配置で写真を左に置く）
  - 写真は 4:5。顔・手元・時計が切れない位置で切り抜いている（元の写真は縦長 1065×1477）
*/

const paragraphs = [
  "私自身、そう思って、価値を確かめないまま品物を捨ててしまったことがあります。",
  "だからこそ、古いから、使っていないから、名前が分からないからという理由だけで、手放すことを決めてほしくないのです。",
  "もちろん、すべてのお品物に値段がつくわけではありません。それでも、価値を知ってから、手元に残すか、手放すかを考えていただくことはできます。",
  "もし、ご自宅に迷っているお品物がありましたら、どうぞ私にお聞かせください。",
];

export function AppraisalSection() {
  return (
    <section
      id="appraiser"
      className="
        [--py:72]
        md:[--py:104]
        w-full bg-sand
        py-[calc(var(--py)*var(--space-unit))]
      "
    >
      <div
        className="
          [--px:20] [--gap:28] [--w:500]
          md:[--px:50] md:[--gap:72]
          mx-auto grid w-full max-w-[1280px] grid-cols-1
          gap-x-[calc(var(--gap)*var(--space-unit))] gap-y-[calc(var(--gap)*var(--space-unit))]
          px-[calc(var(--px)*var(--space-unit))]
          lg:grid-cols-[calc(var(--w)*var(--unit))_minmax(0,1fr)] lg:gap-y-0
        "
      >
        {/* 見出し */}
        <FadeIn className="flex min-w-0 flex-col lg:col-start-2 lg:row-start-1">
          <SectionLabel>Why We Care</SectionLabel>
          <h2
            className="
              [--fs:20] [--top:12]
              md:[--fs:34] md:[--top:20]
              mt-[calc(var(--top)*var(--space-unit))]
              font-serif
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-medium leading-[1.6] tracking-[0.02em] text-ink
            "
          >
            <span className="block">捨ててしまう前に、</span>
            <span className="block">
              <Phrases items={["一度だけ、", "価値を確かめてほしい。"]} />
            </span>
          </h2>
        </FadeIn>

        {/* 写真カード（濃紺の額縁） */}
        <FadeIn
          className="
            [--w:350]
            md:[--w:500]
            w-full max-w-[calc(var(--w)*var(--unit))]
            self-start
            bg-navy
            shadow-[0_18px_40px_rgba(20,36,52,0.14)]
            lg:col-start-1 lg:row-span-2 lg:row-start-1
          "
        >
          <div
            className="
              [--px:7] [--py:7]
              px-[calc(var(--px)*var(--unit))]
              py-[calc(var(--py)*var(--unit))]
            "
          >
            <div
              className="
                [--px:9] [--py:9]
                px-[calc(var(--px)*var(--unit))]
                pt-[calc(var(--py)*var(--unit))]
                border border-white/15
              "
            >
              <Image
                src={asset("/main/appraisal/appraisal-image.webp")}
                alt="査定担当の松本 祐輝が、白い手袋をはめて腕時計を査定している様子"
                width={1065}
                height={1477}
                sizes="(min-width: 1024px) 470px, 90vw"
                className="aspect-[4/5] h-auto w-full object-cover object-[50%_25%]"
              />

              {/* キャプション */}
              <div
                className="
                  [--px:6] [--top:20] [--bottom:14] [--gap:12]
                  md:[--top:24] md:[--bottom:16]
                  flex items-center justify-between
                  gap-[calc(var(--gap)*var(--space-unit))]
                  px-[calc(var(--px)*var(--space-unit))]
                  pt-[calc(var(--top)*var(--space-unit))]
                  pb-[calc(var(--bottom)*var(--space-unit))]
                "
              >
                <div className="flex min-w-0 flex-col">
                  <p
                    className="
                      [--fs:12]
                      md:[--fs:13]
                      font-numeral
                      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                      font-medium uppercase leading-[1.5] tracking-[0.15em] text-gold-light
                    "
                  >
                    Personal Appraisal
                  </p>
                  <p
                    className="
                      [--fs:16] [--top:6]
                      md:[--fs:18]
                      mt-[calc(var(--top)*var(--space-unit))]
                      font-serif
                      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                      leading-[1.6] tracking-[0.06em] text-white
                    "
                  >
                    <Phrases items={["お品物と、", "誠実に向き合う。"]} />
                  </p>
                </div>
                {/* ロゴマーク（装飾のため alt は空） */}
                <Image
                  src={asset("/common/logo-mark.webp")}
                  alt=""
                  width={320}
                  height={244}
                  className="
                    [--w:40] [--h:30]
                    md:[--w:46] md:[--h:35]
                    shrink-0
                    w-[calc(var(--w)*var(--unit))]
                    h-[calc(var(--h)*var(--unit))]
                    object-contain
                  "
                />
              </div>
            </div>
          </div>
        </FadeIn>

        {/* 本文・名前 */}
        <div
          className="
            [--top:0]
            lg:[--top:32]
            flex min-w-0 flex-col items-start
            mt-[calc(var(--top)*var(--space-unit))]
            lg:col-start-2 lg:row-start-2
          "
        >
          <FadeIn
            as="p"
            className="
              [--fs:18]
              md:[--fs:21]
              font-serif [font-feature-settings:'palt']
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.7] tracking-[0.02em] text-gold-dark
            "
          >
            <Phrases items={["「もう使わないし、", "きっと値段もつかないだろう」"]} />
          </FadeIn>
          <div
            className="
              [--top:16] [--gap:16]
              md:[--top:20] md:[--gap:18]
              flex flex-col
              mt-[calc(var(--top)*var(--space-unit))]
              gap-[calc(var(--gap)*var(--space-unit))]
            "
          >
            {paragraphs.map((paragraph, index) => (
              <FadeIn
                key={paragraph}
                as="p"
                delay={0.08 * index}
                className="
                  [--fs:16]
                  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                  leading-[1.9] tracking-[0.03em] text-copy
                "
              >
                <KeepTail text={paragraph} />
              </FadeIn>
            ))}
          </div>

          {/* 名前・補足 */}
          <FadeIn
            delay={0.3}
            className="
              [--top:24] [--gap:6]
              md:[--top:28]
              flex w-full flex-col
              mt-[calc(var(--top)*var(--space-unit))]
              gap-[calc(var(--gap)*var(--space-unit))]
            "
          >
            <p
              className="
                [--fs:18]
                md:[--fs:20]
                font-serif
                text-right
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-medium leading-[1.6] tracking-[0.08em] text-ink
              "
            >
              査定担当　松本 祐輝
            </p>
            {/* TODO: ご自宅に伺う担当者の案内はクライアント確認用の文案。確定したら差し替える */}
            <p
              className="
                [--fs:14] [--top:10] [--py:12]
                mt-[calc(var(--top)*var(--space-unit))]
                pt-[calc(var(--py)*var(--space-unit))]
                border-t border-rule
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.8] tracking-[0.03em] text-subcopy
              "
            >
              ご自宅へは、査定担当が直接伺います。
            </p>
          </FadeIn>
          <FadeIn
            delay={0.35}
            className="
              [--top:24]
              md:[--top:28]
              w-full
              mt-[calc(var(--top)*var(--space-unit))]
              sm:w-auto
            "
          >
            <ButtonLink href="#flow" variant="outlineDark" className="w-full sm:w-auto">
              出張買取の流れを見る
            </ButtonLink>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
