---
name: code-conventions
description: HP制作テンプレートのコードの書き方・className並び順・コメントアウト・配列データ管理のルール。TSXコンポーネントを実装/編集する時に読み込む。
---

# コードの書き方 詳細ガイド

## 基本ルール

- TypeScript で記述する
- 関数コンポーネントで作成する（`export function 〇〇Section() {}`）
- コンポーネント識別子は PascalCase、ファイル名は小文字ケバブケース
- props の型は `type` で定義する。`any` は使用しない
- 配列データはコンポーネント上部に定義する
- 同じ HTML 構造の繰り返しは `map()` で管理する
- 複雑な三項演算子を JSX 内に直接書かない
- 不要な `div` を増やさない
- 命名は意味が分かるものにする
- 使っていない import / 変数 / 関数を残さない
- 同じ Tailwind 指定を何度も繰り返す場合は、データ化・コンポーネント化で整理する
- `style={{ }}` は動的な値が必要な場合のみ使う
- 内部リンクは `next/link` の `Link`、外部リンク・`tel:`・`mailto:` は `<a>`

## className の並び順

`className` は複数行で書き、以下の順に行を分ける。

1. CSS 変数（無印 = SP の値）
2. CSS 変数（`md:` = PC の値）
3. 通常のクラス（下記の順）
4. スケール計算式（`text-[...]` `px-[...]` など。余白は `--space-unit`、幅・高さ・角丸は `--unit`）
5. レスポンシブ指定（`md:flex-row` など）

通常のクラスは、原則として以下の順番で並べる。

1. position / z-index / grid の配置（`col-start-1 row-start-1`）
2. display（`flex` `grid` `hidden`）
3. flex / grid の詳細（`flex-col` `items-center` `grid-cols-3`）
4. width / height / aspect-ratio
5. margin / padding
6. border / radius / overflow
7. background
8. typography（`text-center` `font-bold` `leading-[...]` `tracking-[...]` `text-[#...]`）
9. shadow / opacity
10. transform / transition / animation

```tsx
<div
  className="
    [--px:20] [--gap:16]
    md:[--px:64] md:[--gap:24]
    mx-auto flex w-full max-w-[1280px] flex-col items-center
    gap-[calc(var(--gap)*var(--space-unit))]
    px-[calc(var(--px)*var(--space-unit))]
    md:flex-row
  "
>
```

具体的な計算式の書き方は [[scale-system]] を参照。

## コメントアウト

「何の表示か」が分かるタイトルのみ残す。

```tsx
{/* 見出し */}
{/* 本文 */}
{/* メイン画像（PC / SP 切り替え） */}
{/* CTAボタン */}
{/* 投稿一覧（SP: 横スクロール / PC: グリッド） */}
```

編集履歴・作業メモ（`{/* ここを修正しました */}` など）は残さない。
未確定の文言・リンク・画像は `TODO:` コメントで明示する。

```tsx
{/* TODO: リンク先が未確定。確定後に差し替える */}
<Link href="#">詳しく見る</Link>
```

## データ管理

メニュー・特徴・口コミ・FAQ・流れなど、同じ構造の繰り返しは配列データで管理し、`map()` で表示する。
画像パスは CLAUDE.md セクション11のディレクトリ規則に従う。

```tsx
const features = [
  {
    title: "特徴タイトル",
    text: "本文。",
    image: "/main/feature/feature-image-01.webp",
    alt: "特徴を説明する画像",
  },
  {
    title: "特徴タイトル",
    text: "本文。",
    image: "/main/feature/feature-image-02.webp",
    alt: "特徴を説明する画像",
  },
];
```

```tsx
{features.map((feature) => (
  <article key={feature.title}>{/* ... */}</article>
))}
```

`key` には配列内で一意な値を使う（同じタイトルが重複する場合は `id` を持たせる）。

## テキストのフェードイン

テキスト要素は `FadeIn`（`components/ui/fade-in.tsx`）で包む。詳細は CLAUDE.md セクション14。

```tsx
import { FadeIn } from "@/components/ui/fade-in";

<FadeIn as="h2" className="...">見出し</FadeIn>
<FadeIn as="p" delay={0.2} className="...">本文</FadeIn>
```

`map()` で繰り返す要素にも同様に適用する（`as="li"` や `as="h3"` を使う）。

## 改行指定（`<br />`）

- Figma の改行位置を `<br />` で再現した場合は、390 / 768 / 1024 / 1280px で 1 文字落ちが起きていないか確認する
- 中間幅で 1 文字〜数文字だけ次の行に落ちる場合は、その `<br />` を削除して自然な折り返しに任せる
- 1280px 以上でだけ改行したい場合は `<br className="hidden xl:block" />`
- 見出しには `text-balance` を使ってよい
