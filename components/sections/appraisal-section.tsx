import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, Phrases } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";
import { asset } from "@/lib/utils";

/*
  CARE IN EVERY DETAIL（お品物にも、その想いにも、誠実に。）
  - 左：濃紺の額縁付き写真カード（写真・ロゴマークは元サイトの素材）
  - 右：テキスト＋ボタン
  - 数値はデザイン画像（PC）からの推定値。SPは縦積み（独自設計）
*/

export function AppraisalSection() {
  return (
    <section
      className="
        [--py:64]
        md:[--py:105]
        w-full bg-cream
        py-[calc(var(--py)*var(--space-unit))]
      "
    >
      <div
        className="
          [--px:20] [--gap:40] [--w:640]
          md:[--px:50] md:[--gap:0]
          mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center
          gap-[calc(var(--gap)*var(--space-unit))]
          px-[calc(var(--px)*var(--space-unit))]
          md:grid-cols-[calc(var(--w)*var(--unit))_minmax(0,1fr)]
        "
      >
        {/* 写真カード */}
        <FadeIn
          className="
            [--left:0] [--w:350]
            md:[--left:43] md:[--w:470]
            w-full max-w-[calc(var(--w)*var(--unit))]
            ml-[calc(var(--left)*var(--unit))]
            bg-navy
            shadow-[0_18px_40px_rgba(20,36,52,0.14)]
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
              {/* 元サイトの写真（縦長）を 5:4 の枠に合わせて、顔と時計が入る位置で切り抜く */}
              <Image
                src={asset("/main/appraisal/appraisal-image.webp")}
                alt="査定担当の松本が白い手袋で腕時計を丁寧に査定している様子"
                width={1065}
                height={1477}
                sizes="(min-width: 768px) 430px, 90vw"
                className="aspect-[5/4] h-auto w-full object-cover object-[50%_35%]"
              />

              {/* キャプション */}
              <div
                className="
                  [--px:6] [--top:26] [--bottom:16] [--gap:12]
                  md:[--top:30] md:[--bottom:18]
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
                      [--fs:10]
                      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                      uppercase leading-[1.5] tracking-[0.15em] text-gold
                    "
                  >
                    Personal Appraisal
                  </p>
                  <p
                    className="
                      [--fs:16] [--top:8]
                      md:[--fs:17]
                      mt-[calc(var(--top)*var(--space-unit))]
                      font-serif text-balance [word-break:auto-phrase]
                      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                      leading-[1.6] tracking-[0.06em] text-white
                    "
                  >
                    お品物と、誠実に向き合う。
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

        {/* テキスト */}
        <div className="flex min-w-0 flex-col items-start">
          <FadeIn className="flex flex-col">
            <SectionLabel>Care in Every Detail</SectionLabel>
            <h2
              className="
                [--fs:20] [--top:12]
                md:[--fs:30] md:[--top:20]
                mt-[calc(var(--top)*var(--space-unit))]
                font-serif text-balance [word-break:auto-phrase]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-normal leading-[1.6] tracking-[0em] text-ink
              "
            >
              <Phrases items={["お品物にも、", "その想いにも、", "誠実に。"]} />
            </h2>
          </FadeIn>
          <FadeIn
            as="p"
            delay={0.1}
            className="
              [--fs:14] [--top:20]
              md:[--fs:13] md:[--top:30]
              mt-[calc(var(--top)*var(--space-unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[2] tracking-[0.02em] text-copy
              md:leading-[2.2]
            "
          >
            <KeepTail text="ご自宅に眠る時計から、暮らしの小さなお品物まで。素材や状態を確認し、査定内容をわかりやすくお伝えします。" />
          </FadeIn>
          <FadeIn
            as="p"
            delay={0.2}
            className="
              [--fs:12] [--top:18]
              md:[--top:24]
              mt-[calc(var(--top)*var(--space-unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.6] tracking-[0.04em] text-copy
            "
          >
            査定担当　松本 祐輝
            {/* TODO: ご自宅に伺う担当者の案内はクライアント確認用の文案。確定したら差し替える */}
            <span className="block">ご自宅へは、査定担当が直接伺います。</span>
          </FadeIn>
          <FadeIn
            delay={0.3}
            className="
              [--top:24]
              md:[--top:28]
              mt-[calc(var(--top)*var(--space-unit))]
            "
          >
            <ButtonLink href="#flow" variant="outlineDark">
              ご利用の流れを見る
            </ButtonLink>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
