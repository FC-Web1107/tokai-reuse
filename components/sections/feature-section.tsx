import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";
import { asset } from "@/lib/utils";

/*
  リファレンス用サンプルセクション（特徴）
  - 配列データ + map()、カードのグリッド、next/image、テキストの FadeIn の見本
  - 実案件では Figma に合わせて作り変え、画像は public/main/feature/ に書き出したものへ差し替える
*/

const features = [
  {
    title: "特徴タイトル 01",
    text: "特徴の説明文が入ります。",
    image: "/no-image.png",
    alt: "画像準備中",
  },
  {
    title: "特徴タイトル 02",
    text: "特徴の説明文が入ります。",
    image: "/no-image.png",
    alt: "画像準備中",
  },
  {
    title: "特徴タイトル 03",
    text: "特徴の説明文が入ります。",
    image: "/no-image.png",
    alt: "画像準備中",
  },
];

export function FeatureSection() {
  return (
    <section
      className="
        [--py:64]
        md:[--py:120]
        w-full
        py-[calc(var(--py)*var(--space-unit))]
      "
    >
      <div
        className="
          [--px:20] [--gap:32]
          md:[--px:64] md:[--gap:48]
          mx-auto flex w-full max-w-[1280px] flex-col
          gap-[calc(var(--gap)*var(--space-unit))]
          px-[calc(var(--px)*var(--space-unit))]
        "
      >
        {/* 見出し */}
        <FadeIn
          as="h2"
          className="
            [--fs:28]
            md:[--fs:40]
            text-center
            text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
            font-bold leading-[1.4]
          "
        >
          特徴
        </FadeIn>

        {/* 特徴カード一覧 */}
        <div
          className="
            [--gap:24]
            md:[--gap:32]
            grid grid-cols-1 md:grid-cols-3
            gap-[calc(var(--gap)*var(--space-unit))]
          "
        >
          {features.map((feature) => (
            <article
              key={feature.title}
              className="
                [--gap:16]
                flex min-w-0 flex-col
                gap-[calc(var(--gap)*var(--space-unit))]
              "
            >
              {/* カード画像 */}
              <Image
                src={asset(feature.image)}
                alt={feature.alt}
                width={1280}
                height={720}
                className="
                  [--radius:16]
                  aspect-[3/2] h-auto w-full object-cover
                  rounded-[calc(var(--radius)*var(--unit))]
                "
              />

              {/* カード見出し */}
              <FadeIn
                as="h3"
                className="
                  [--fs:20]
                  md:[--fs:24]
                  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                  font-bold leading-[1.5]
                "
              >
                {feature.title}
              </FadeIn>

              {/* カード本文 */}
              <FadeIn
                as="p"
                className="
                  [--fs:16]
                  md:[--fs:20]
                  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                  leading-[1.8] text-muted-foreground
                "
              >
                {feature.text}
              </FadeIn>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
