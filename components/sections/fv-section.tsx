import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/ui/fade-in";
import { asset } from "@/lib/utils";

/*
  リファレンス用サンプルセクション（ファーストビュー）
  - PC / SP 画像の切り替え、Grid 同一セルでの重ね配置、テキストの FadeIn の見本
  - 実案件では Figma に合わせて作り変え、画像は public/main/fv/ に書き出したものへ差し替える
*/

export function FvSection() {
  return (
    <section className="grid w-full">
      {/* メインビジュアル（PC / SP 切り替え。実案件では public/main/fv/ の画像に差し替える） */}
      <div className="col-start-1 row-start-1">
        <Image
          src={asset("/no-image.png")}
          alt="画像準備中"
          width={1280}
          height={720}
          className="hidden aspect-[1280/720] h-auto w-full object-cover md:block"
          fetchPriority="high"
        />
        <Image
          src={asset("/no-image.png")}
          alt="画像準備中"
          width={390}
          height={560}
          className="aspect-[390/560] h-auto w-full object-cover md:hidden"
          fetchPriority="high"
        />
      </div>

      {/* テキスト（画像と同一セルに重ねる） */}
      <div
        className="
          [--px:20] [--gap:16]
          md:[--px:64] md:[--gap:24]
          col-start-1 row-start-1
          mx-auto flex w-full max-w-[1280px] flex-col items-start justify-center
          gap-[calc(var(--gap)*var(--space-unit))]
          px-[calc(var(--px)*var(--space-unit))]
        "
      >
        {/* 見出し */}
        <FadeIn
          as="h1"
          className="
            [--fs:32]
            md:[--fs:56]
            text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
            font-bold leading-[1.4]
          "
        >
          見出しテキスト
        </FadeIn>

        {/* リード文 */}
        <FadeIn
          as="p"
          delay={0.2}
          className="
            [--fs:16]
            md:[--fs:20]
            text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
            leading-[1.8]
          "
        >
          ファーストビューのリード文が入ります。
        </FadeIn>

        {/* CTAボタン */}
        <FadeIn delay={0.4}>
          <Link
            href="#contact"
            className="
              [--px:32] [--py:14] [--fs:16] [--radius:9999]
              md:[--px:40] md:[--py:16] md:[--fs:20]
              inline-flex items-center justify-center
              px-[calc(var(--px)*var(--space-unit))]
              py-[calc(var(--py)*var(--space-unit))]
              rounded-[calc(var(--radius)*var(--unit))]
              bg-foreground
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-bold leading-[1.5] text-background
              transition-opacity hover:opacity-80
            "
          >
            お問い合わせ
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
