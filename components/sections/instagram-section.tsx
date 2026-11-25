"use client";

import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";
import { useInstagramFeed } from "@/lib/use-instagram-feed";
import { asset } from "@/lib/utils";

/*
  リファレンス用サンプルセクション（Instagram 連携）
  - useInstagramFeed で取得した投稿を表示する
  - SP（md 未満）は横スクロール表示、PC（md 以上）は Figma のレイアウト（ここでは 4 カラム）に従う
  - 投稿画像は Instagram の CDN を参照するため、unoptimized を付けて next/image で表示する
*/

export function InstagramSection() {
  const { posts, loading, error } = useInstagramFeed({ limit: 8 });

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
          [--gap:24]
          md:[--gap:40]
          mx-auto flex w-full max-w-[1280px] flex-col
          gap-[calc(var(--gap)*var(--space-unit))]
        "
      >
        {/* 見出し */}
        <FadeIn
          as="h2"
          className="
            [--px:20] [--fs:28]
            md:[--px:64] md:[--fs:40]
            px-[calc(var(--px)*var(--space-unit))]
            text-center
            text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
            font-bold leading-[1.4]
          "
        >
          Instagram
        </FadeIn>

        {/* 投稿一覧（SP: 横スクロール / PC: グリッド） */}
        {posts.length > 0 && (
          <ul
            className="
              [--px:20] [--gap:12]
              md:[--px:64] md:[--gap:24]
              flex w-full snap-x snap-mandatory overflow-x-auto
              gap-[calc(var(--gap)*var(--space-unit))]
              px-[calc(var(--px)*var(--space-unit))]
              [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
              md:grid md:grid-cols-4 md:snap-none md:overflow-visible
            "
          >
            {posts.map((post) => (
              <li
                key={post.id}
                className="
                  [--w:240]
                  w-[calc(var(--w)*var(--unit))]
                  shrink-0 snap-start
                  md:w-auto
                "
              >
                <a
                  href={post.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-opacity hover:opacity-80"
                >
                  <Image
                    src={asset(post.media_type === "VIDEO" ? post.thumbnail_url ?? post.media_url : post.media_url)}
                    alt="Instagramの投稿を見る"
                    width={400}
                    height={400}
                    unoptimized
                    className="aspect-square h-auto w-full object-cover"
                  />
                </a>
              </li>
            ))}
          </ul>
        )}

        {/* 取得中・取得失敗・投稿なし */}
        {(loading || error || posts.length === 0) && (
          <p
            className="
              [--px:20] [--fs:16]
              md:[--px:64] md:[--fs:20]
              px-[calc(var(--px)*var(--space-unit))]
              text-center
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.8] text-muted-foreground
            "
          >
            {loading ? "読み込み中..." : error ? "投稿を取得できませんでした。" : "投稿がありません。"}
          </p>
        )}
      </div>
    </section>
  );
}
