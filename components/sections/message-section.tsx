import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, Phrases } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";
import { asset } from "@/lib/utils";

/*
  代表挨拶（A MESSAGE FROM US）
  - 写真・文章・名前は代表（松本 由香里）のもの（査定担当の紹介は appraisal-section）
  - 代表写真は元サイトの素材（3:4 の写真を 4:5 に合わせて切り抜く）
  - 査定担当の欄（写真が左）と同じ並びが続かないよう、PCは写真を右に置き、背景も白に変えている
  - SP：見出し → 写真 → 本文 → 署名 の順
*/

// 文章ごとに1段落。お客様の言葉（「」の2つ）は1行ずつ見せる
const paragraphs: string[][] = [
  ["はじめまして。東海プレミアムリユースの松本由香里です。"],
  ["長く使ってきたものや、ご家族から受け継いだものには、値段だけでは表せない思い出があると思います。"],
  ["だからこそ、私たちはお品物を拝見することと同じくらい、お客様のお話に耳を傾けることを大切にしています。"],
  ["「こんなものを見せてもいいのかな」", "「まだ売るかどうか決めていないけれど」"],
  ["そんなときこそ、気兼ねなくご相談ください。無理に手放していただく必要はありません。"],
  ["お品物を手放すときも、手元に残すときも、ご自身で納得のいく選択をしていただけるよう、誠実に向き合ってまいります。"],
];

export function MessageSection() {
  return (
    <section
      id="message"
      className="
        [--py:72]
        md:[--py:104]
        w-full bg-white
        py-[calc(var(--py)*var(--space-unit))]
      "
    >
      <div
        className="
          [--px:20] [--gap:28] [--w:360]
          md:[--px:50] md:[--gap:80]
          mx-auto grid w-full max-w-[1280px] grid-cols-1
          gap-x-[calc(var(--gap)*var(--space-unit))] gap-y-[calc(var(--gap)*var(--space-unit))]
          px-[calc(var(--px)*var(--space-unit))]
          lg:grid-cols-[minmax(0,1fr)_calc(var(--w)*var(--unit))] lg:gap-y-0
        "
      >
        {/* 見出し */}
        <FadeIn className="flex min-w-0 flex-col lg:col-start-1 lg:row-start-1">
          <SectionLabel>A Message from Us</SectionLabel>
          <h2
            className="
              [--fs:21] [--top:12]
              md:[--fs:32] md:[--top:20]
              mt-[calc(var(--top)*var(--space-unit))]
              font-serif
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-medium leading-[1.6] tracking-[0.02em] text-ink
            "
          >
            <span className="block">
              <Phrases items={["大切なものを", "手放すとき、"]} />
            </span>
            <span className="block">
              <Phrases items={["安心して頼っていただける", "存在でありたい。"]} />
            </span>
          </h2>
        </FadeIn>

        {/* 代表写真 */}
        <FadeIn
          className="
            [--w:260] [--gap:12]
            md:[--w:360] md:[--gap:16]
            flex w-full max-w-[calc(var(--w)*var(--unit))] flex-col
            gap-[calc(var(--gap)*var(--space-unit))]
            self-start
            lg:col-start-2 lg:row-span-2 lg:row-start-1
          "
        >
          <Image
            src={asset("/main/message/representative-image.webp")}
            alt="東海プレミアムリユース代表 松本 由香里"
            width={720}
            height={960}
            sizes="(min-width: 1024px) 360px, 260px"
            className="aspect-[4/5] h-auto w-full object-cover object-top"
          />
          <p
            className="
              [--fs:12]
              md:[--fs:13]
              font-numeral
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-medium uppercase leading-[1.5] tracking-[0.12em] text-gold-dark
            "
          >
            Yukari Matsumoto / Representative
          </p>
        </FadeIn>

        {/* メッセージ・署名 */}
        <div
          className="
            [--top:0]
            lg:[--top:28]
            flex min-w-0 flex-col
            mt-[calc(var(--top)*var(--space-unit))]
            lg:col-start-1 lg:row-start-2
          "
        >
          <div
            className="
              [--gap:16]
              md:[--gap:18]
              flex flex-col
              gap-[calc(var(--gap)*var(--space-unit))]
            "
          >
            {paragraphs.map((lines, index) => (
              <FadeIn
                key={lines[0]}
                as="p"
                delay={0.06 * index}
                className="
                  [--fs:16]
                  flex flex-col
                  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                  leading-[1.9] tracking-[0.03em] text-copy
                "
              >
                {lines.map((line) => (
                  <span key={line}>
                    <KeepTail text={line} keepTogether={["松本由香里"]} />
                  </span>
                ))}
              </FadeIn>
            ))}
          </div>

          {/* 署名 */}
          <FadeIn
            delay={0.3}
            className="
              [--top:24] [--gap:4]
              md:[--top:32]
              flex flex-col items-end
              mt-[calc(var(--top)*var(--space-unit))]
              gap-[calc(var(--gap)*var(--space-unit))]
            "
          >
            <p
              className="
                [--fs:14]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.6] tracking-[0.04em] text-subcopy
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
                font-medium leading-[1.5] tracking-[0.2em] text-ink
              "
            >
              松本 由香里
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
