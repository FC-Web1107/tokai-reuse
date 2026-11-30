import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionLabel } from "@/components/ui/section-label";
import { asset } from "@/lib/utils";

/*
  お役立ちコラム（JOURNAL / USEFUL GUIDES）
  - PC：3カラムのカード / 768〜1023px：2カラム / SP：1カラムの縦積み（独自設計）
  - カード画像は仮画像（IMG-10〜12・AI生成）。正式写真を受領したら public/main/column/ の同名ファイルを差し替える
*/

// TODO: 元サイトではコラム一覧（/column/）と各記事（/column/broken-jewelry/ など）のページがある。ページ作成後にリンク先を差し替える
const columns = [
  {
    id: "necklace-pierce",
    category: "貴金属・ジュエリー",
    title: "切れたネックレス・片方だけのピアスも査定できる？",
    excerpt:
      "切れたり片方をなくしたりしたアクセサリーも、当店では査定の相談ができます。素材・重さ・石・状態を実物で確認して判断します。",
    date: "2026-11-16",
    dateLabel: "2026/11/16",
    href: "#",
    image: "/main/column/column-image-01.webp",
    alt: "切れたネックレスと片方のパールピアスのイメージ写真",
  },
  {
    id: "before-request",
    category: "はじめての出張買取",
    title: "出張買取を頼む前に確認したい、5つのこと",
    excerpt:
      "依頼先・査定する品物・費用・判断の時間・書面。予約前にこの5つを確認しておくと、落ち着いて相談できます。",
    date: "2026-11-16",
    dateLabel: "2026/11/16",
    href: "#",
    image: "/main/column/column-image-02.webp",
    alt: "ノートとペン、紅茶のイメージ写真",
  },
  {
    id: "family-belongings",
    category: "実家・生前整理",
    title: "親の持ち物を整理するとき、家族で確認したいこと",
    excerpt:
      "整理の最初は「売れるもの探し」より、ご本人の気持ちと残す品物の確認から。売却を急がず、家族で範囲を決めましょう。",
    date: "2026-11-16",
    dateLabel: "2026/11/16",
    href: "#",
    image: "/main/column/column-image-03.webp",
    alt: "家族の思い出の品を整理しているイメージ写真",
  },
];

export function ColumnSection() {
  return (
    <section
      id="column"
      className="
        [--py:64]
        md:[--py:100]
        w-full bg-cream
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
        {/* 見出し・一覧ボタン */}
        <div
          className="
            [--gap:24]
            md:[--gap:40]
            flex flex-col items-start
            gap-[calc(var(--gap)*var(--space-unit))]
            md:flex-row md:items-end md:justify-between
          "
        >
          <FadeIn className="flex min-w-0 flex-col">
            <SectionLabel>Journal / Useful Guides</SectionLabel>
            <h2
              className="
                [--fs:24] [--top:12]
                md:[--fs:40] md:[--top:20]
                mt-[calc(var(--top)*var(--space-unit))]
                font-serif text-balance [word-break:auto-phrase]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-normal leading-[1.5] tracking-[0.03em] text-ink
              "
            >
              売る前に、知っておきたいこと。
            </h2>
            <p
              className="
                [--fs:14] [--top:12]
                md:[--fs:13] md:[--top:18]
                mt-[calc(var(--top)*var(--space-unit))]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.7] tracking-[0.02em] text-copy text-pretty [word-break:auto-phrase]
              "
            >
              大切なお品物の整理に役立つ、買取と暮らしのコラム。
            </p>
          </FadeIn>
          <FadeIn delay={0.15} className="shrink-0">
            <ButtonLink href="#" variant="outlineDark">
              コラム一覧を見る →
            </ButtonLink>
          </FadeIn>
        </div>

        {/* コラムカード */}
        <div
          className="
            [--top:28] [--gap:20]
            md:[--top:38] md:[--gap:29]
            grid grid-cols-1
            mt-[calc(var(--top)*var(--space-unit))]
            gap-[calc(var(--gap)*var(--space-unit))]
            md:grid-cols-2 lg:grid-cols-3
          "
        >
          {columns.map((column, index) => (
            <article
              key={column.id}
              className="group flex min-w-0 flex-col overflow-hidden border border-rule bg-white"
            >
              {/* カード画像 */}
              <div className="overflow-hidden">
                <Image
                  src={asset(column.image)}
                  alt={column.alt}
                  width={960}
                  height={717}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="
                    aspect-[3/2] h-auto w-full object-cover
                    transition-transform duration-700 ease-out
                    group-hover:scale-[1.03]
                  "
                />
              </div>

              {/* カード本文 */}
              <FadeIn
                delay={0.1 * index}
                className="
                  [--px:20] [--top:22] [--bottom:24]
                  md:[--px:24] md:[--top:24] md:[--bottom:28]
                  flex flex-col items-start
                  px-[calc(var(--px)*var(--space-unit))]
                  pt-[calc(var(--top)*var(--space-unit))]
                  pb-[calc(var(--bottom)*var(--space-unit))]
                "
              >
                <p
                  className="
                    [--fs:11]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[1.5] tracking-[0.04em] text-gold-dark
                  "
                >
                  {column.category}
                </p>
                <h3
                  className="
                    [--fs:19] [--top:10]
                    md:[--fs:21] md:[--top:13]
                    mt-[calc(var(--top)*var(--space-unit))]
                    font-serif
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    font-normal leading-[1.8] tracking-[0.02em] text-ink
                    text-balance
                  "
                >
                  {column.title}
                </h3>
                <p
                  className="
                    [--fs:13] [--top:10]
                    md:[--fs:12] md:[--top:12]
                    mt-[calc(var(--top)*var(--space-unit))]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[2] text-copy
                  "
                >
                  {column.excerpt}
                </p>
                <time
                  dateTime={column.date}
                  className="
                    [--fs:11] [--top:14]
                    md:[--top:20]
                    mt-[calc(var(--top)*var(--space-unit))]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[1.5] tracking-[0.04em] text-copy
                  "
                >
                  {column.dateLabel}
                </time>
                <Link
                  href={column.href}
                  className="
                    [--fs:12] [--top:12]
                    md:[--top:16]
                    mt-[calc(var(--top)*var(--space-unit))]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[1.6] tracking-[0.04em] text-ink
                    transition-opacity duration-300 hover:opacity-60
                  "
                >
                  記事を読む<span className="sr-only">：{column.title}</span> →
                </Link>
              </FadeIn>
            </article>
          ))}
        </div>

        {/* 注記 */}
        <FadeIn
          as="p"
          className="
            [--fs:11] [--top:20]
            md:[--top:28]
            mt-[calc(var(--top)*var(--space-unit))]
            text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
            leading-[1.6] tracking-[0.02em] text-copy
          "
        >
          コラム画像はイメージです。買取実績・在庫ではありません。
        </FadeIn>
      </div>
    </section>
  );
}
