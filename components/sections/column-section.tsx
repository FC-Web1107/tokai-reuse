"use client";

import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, Phrases } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";
import { hasInstagram, siteConfig } from "@/lib/site-config";
import { useInstagramFeed } from "@/lib/use-instagram-feed";
import { asset } from "@/lib/utils";

/*
  お役立ちコラム（Instagram連携）
  - コラムはInstagramで発信し、最新の投稿をこの欄に表示する（記事ページは作らない）
  - SP：投稿を横スクロール / PC：4カラムのグリッド
  - 投稿を取得できない・0件・連携前のときは、サイト内の写真を投稿の枠に並べる
*/

// 連携APIのURLとプロフィールURLは lib/site-config.ts で設定する
// プロフィールURLが未設定のあいだは「Instagramでコラムを見る」ボタンを表示しない

const POST_LIMIT = 4;
// 連携前・取得できないときに並べる写真（サイト内の写真。投稿を取得できると自動で投稿に切り替わる）
const samplePosts = [
  { id: "sample-01", src: "/main/column/column-image-01.webp" },
  { id: "sample-02", src: "/main/column/column-image-02.webp" },
  { id: "sample-03", src: "/main/column/column-image-03.webp" },
  { id: "sample-04", src: "/main/items/items-collection.webp" },
];

// 投稿1件の枠（SP：横スクロールの1枚・中央で止まる / PC：グリッドの1マス）
const postItemClasses = `
  aspect-square w-[calc(var(--w)*var(--unit))] shrink-0 snap-center
  md:w-auto
`;

export function ColumnSection() {
  const { posts } = useInstagramFeed({ apiUrl: siteConfig.instagramApiUrl, limit: POST_LIMIT });

  return (
    <section
      id="column"
      className="
        [--py:72]
        md:[--py:104]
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
            <SectionLabel>Journal on Instagram</SectionLabel>
            <h2
              className="
                [--fs:24] [--top:12]
                md:[--fs:40] md:[--top:20]
                mt-[calc(var(--top)*var(--space-unit))]
                font-serif text-balance [word-break:auto-phrase]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-medium leading-[1.5] tracking-[0.03em] text-ink
              "
            >
              <Phrases items={["売る前に、", "知っておきたいこと。"]} />
            </h2>
            <p
              className="
                [--fs:16] [--top:12]
                md:[--top:18]
                mt-[calc(var(--top)*var(--space-unit))]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.9] tracking-[0.03em] text-copy
              "
            >
              <KeepTail text="Instagramで、大切なお品物の整理に役立つ、買取と暮らしのコラムをお届けしています。" />
            </p>
          </FadeIn>
          {hasInstagram && (
            <FadeIn delay={0.15} className="w-full shrink-0 md:w-auto">
              <ButtonLink href={siteConfig.instagramUrl} variant="outlineDark" className="w-full md:w-auto">
                Instagramでコラムを見る →
              </ButtonLink>
            </FadeIn>
          )}
        </div>

        {/*
          投稿一覧（SP: 横スクロール / PC: グリッド）
          SPは画面幅いっぱいに広げ、前後に余白（before / after）を置いて、1枚目から中央に表示する
        */}
        <ul
          className="
            [--top:28] [--gap:12] [--w:240] [--left:-20] [--right:-20]
            md:[--top:38] md:[--gap:20] md:[--left:0] md:[--right:0]
            flex snap-x snap-mandatory overflow-x-auto
            mt-[calc(var(--top)*var(--space-unit))]
            ml-[calc(var(--left)*var(--space-unit))]
            mr-[calc(var(--right)*var(--space-unit))]
            gap-[calc(var(--gap)*var(--space-unit))]
            [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
            before:shrink-0 before:content-['']
            before:w-[calc((100%-var(--w)*var(--unit))/2-var(--gap)*var(--space-unit))]
            after:shrink-0 after:content-['']
            after:w-[calc((100%-var(--w)*var(--unit))/2-var(--gap)*var(--space-unit))]
            md:grid md:grid-cols-4 md:snap-none md:overflow-visible
            md:before:hidden md:after:hidden
          "
        >
          {posts.length > 0
            ? posts.map((post, index) => (
                <FadeIn key={post.id} as="li" delay={0.08 * index} className={postItemClasses}>
                  <a
                    href={post.permalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full w-full transition-opacity duration-300 hover:opacity-80"
                  >
                    <Image
                      src={post.media_type === "VIDEO" ? post.thumbnail_url ?? post.media_url : post.media_url}
                      alt="Instagramの投稿を見る"
                      width={400}
                      height={400}
                      unoptimized
                      className="h-full w-full object-cover"
                    />
                  </a>
                </FadeIn>
              ))
            : samplePosts.map((post, index) => (
                <FadeIn key={post.id} as="li" delay={0.08 * index} className={postItemClasses}>
                  <Image
                    src={asset(post.src)}
                    alt=""
                    width={960}
                    height={717}
                    className="h-full w-full object-cover"
                  />
                </FadeIn>
              ))}
        </ul>
      </div>
    </section>
  );
}
