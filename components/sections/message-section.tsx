import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";
import { asset } from "@/lib/utils";

/*
  代表挨拶（A MESSAGE FROM US）
  - 左カラムの代表写真は元サイトの素材（3:4 の写真を、デザインの表示領域 4:5 に合わせて切り抜く）
  - SP：写真を上、テキストを下に縦積み（独自設計）。見出しはファーストビューと同じく2行目を右にずらす
*/

const paragraphs = [
  "はじめまして。東海プレミアムリユースの松本由香里です。",
  "長く使ったものや、ご家族から受け継いだものには、値段だけでは表せない想いがあると思います。だからこそ、お品物だけでなく、お客様のお話にも丁寧に耳を傾けることを大切にしています。",
  "「こんなものを見せてもいいのかな」「まだ売るか決めていないけれど」。そんな時こそ、気兼ねなくご相談ください。無理に手放していただく必要はありません。",
  "身近で安心して頼れる相談先として、一つひとつ誠実に。お客様のお気持ちを大切にしながら、ご納得いただけるお取引を目指します。",
];

export function MessageSection() {
  return (
    <section
      id="message"
      className="
        [--py:64]
        md:[--py:104]
        w-full bg-white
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
        {/* 本文幅（980px）で中央寄せ */}
        <div
          className="
            [--w:980]
            mx-auto w-full max-w-[calc(var(--w)*var(--unit))]
          "
        >
          <div
            className="
              [--gap:36] [--w:283]
              md:[--gap:66]
              grid grid-cols-1 items-start
              gap-[calc(var(--gap)*var(--space-unit))]
              md:grid-cols-[calc(var(--w)*var(--unit))_minmax(0,1fr)]
            "
          >
            {/* 代表写真 */}
            <FadeIn
              className="
                [--w:220] [--gap:14]
                md:[--w:283] md:[--gap:18]
                flex w-full max-w-[calc(var(--w)*var(--unit))] flex-col
                gap-[calc(var(--gap)*var(--space-unit))]
              "
            >
              <Image
                src={asset("/main/message/representative-image.webp")}
                alt="東海プレミアムリユース代表 松本由香里"
                width={720}
                height={960}
                sizes="(min-width: 768px) 283px, 220px"
                className="aspect-[4/5] h-auto w-full object-cover object-top"
              />
              <p
                className="
                  [--fs:10.5]
                  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                  uppercase leading-[1.5] tracking-[0.12em] text-gold-dark
                "
              >
                Yukari Matsumoto / Representative
              </p>
            </FadeIn>

            {/* メッセージ */}
            <div className="flex min-w-0 flex-col">
              <FadeIn className="flex flex-col">
                <SectionLabel>A Message from Us</SectionLabel>
                <h2
                  className="
                    [--fs:22] [--top:12]
                    md:[--fs:30] md:[--top:20]
                    mt-[calc(var(--top)*var(--space-unit))]
                    font-serif text-balance [word-break:auto-phrase]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    font-normal leading-[1.6] tracking-[0em] text-ink
                  "
                >
                  <span className="block md:inline-block">ものを手放すときにも、</span>
                  <span
                    className="
                      [--left:28]
                      md:[--left:0]
                      block
                      ml-[calc(var(--left)*var(--unit))]
                      md:inline-block
                    "
                  >
                    あたたかい安心を。
                  </span>
                </h2>
              </FadeIn>
              <div
                className="
                  [--top:18] [--gap:16]
                  md:[--top:21] md:[--gap:20]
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
                      [--fs:14]
                      md:[--fs:13]
                      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                      leading-[2] tracking-[0.02em] text-copy md:[word-break:auto-phrase]
                      md:leading-[2.1]
                    "
                  >
                    <KeepTail text={paragraph} keepTogether={["松本由香里"]} />
                  </FadeIn>
                ))}
              </div>

              {/* 署名 */}
              <FadeIn
                delay={0.3}
                className="
                  [--top:24] [--gap:4]
                  md:[--top:30]
                  flex flex-col items-end
                  mt-[calc(var(--top)*var(--space-unit))]
                  gap-[calc(var(--gap)*var(--space-unit))]
                "
              >
                <p
                  className="
                    [--fs:11]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[1.6] tracking-[0.04em] text-copy
                  "
                >
                  東海プレミアムリユース 代表
                </p>
                <p
                  className="
                    [--fs:22]
                    md:[--fs:24]
                    font-serif
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[1.5] tracking-[0.2em] text-ink
                  "
                >
                  松本 由香里
                </p>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
