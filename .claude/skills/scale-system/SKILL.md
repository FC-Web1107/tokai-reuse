---
name: scale-system
description: HP制作テンプレートのスケール方式(CSS変数 --unit / --space-unit)の詳細な計算式・命名規則・コード例。フォントサイズ/余白/幅/高さ/角丸/gapの実装時、Figmaの行間・字間を換算する時、またはuseDesignPx/useDesignSpacePxでJSにpxを渡す時に読み込む。
---

# スケール方式 詳細ガイド

CLAUDE.md セクション5の通り、すべての数値は「Figma上の px 値」を CSS 変数に入れ、固定の計算式で画面幅に応じて縮小させる。
ここでは具体的な書き方をまとめる。矛盾がある場合は CLAUDE.md を優先する。

## 前提（globals.css で定義済み）

| 変数 | 意味 | md 未満（SP） | md 以上（PC） |
|---|---|---|---|
| `--base` | 基準となる Figma 幅 | 390 | 1280 |
| `--fs-min` | テキストの下限 px | 16 | 20 |
| `--unit` | Figma 1px あたりの実寸。基準幅で 1px、狭い画面では等比縮小、広い画面でも 1px | `min(100vw/390, 1px)` | `min(100vw/1280, 1px)` |
| `--space-unit` | 余白用の 1px。`--unit` が 0.75px（`--space-min`）を下回っても 0.75px で止まる | `max(--unit, 0.75px)` | `max(--unit, 0.75px)` |

これらは `app/globals.css` で定義済みなので、**セクションや要素で再宣言しない**。
計算式の中の `var(--unit)` `var(--space-unit)` `var(--fs-min)` を数値に置き換えない。

## 文字サイズ

```tsx
// SP: 28px / PC: 48px の見出し
className="
  [--fs:28] md:[--fs:48]
  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
"
```

- 基準幅（390px / 1280px）ちょうどで Figma 値と一致し、狭い画面では等比で縮小、広い画面では拡大しない
- 下限は `--fs-min`（SP 16px / PC 20px）。Figma 値が下限未満（SP の 14px 注釈など）なら、その Figma 値で固定される
- サイズを変えたいときは `[--fs:28]` の数値だけ変更する（計算式は触らない）

## 幅・高さ・角丸・位置合わせ（`--unit`・等比縮小）

```tsx
// SP: 350px / PC: 1000px の幅
className="
  [--w:350] md:[--w:1000]
  w-[calc(var(--w)*var(--unit))]
"

// SP: 200px / PC: 320px の高さ（画像・装飾など高さが必要なものだけ）
className="
  [--h:200] md:[--h:320]
  h-[calc(var(--h)*var(--unit))]
"

// SP: 12px / PC: 24px の角丸
className="
  [--radius:12] md:[--radius:24]
  rounded-[calc(var(--radius)*var(--unit))]
"

// 重ね配置のずらし量（サイズと連動させたい位置合わせ）
className="
  [--top:-40] md:[--top:-80]
  mt-[calc(var(--top)*var(--unit))]
"
```

## 余白（`--space-unit`・下限つき）

padding / gap / 要素間の margin は `--space-unit` を使う。Figma 値の 75% 未満には縮小されないため、中間幅でも余白が詰まらない。

```tsx
// SP: 20px / PC: 64px の左右余白
className="
  [--px:20] md:[--px:64]
  px-[calc(var(--px)*var(--space-unit))]
"

// SP: 64px / PC: 120px の上下余白
className="
  [--py:64] md:[--py:120]
  py-[calc(var(--py)*var(--space-unit))]
"

// SP: 16px / PC: 32px の gap
className="
  [--gap:16] md:[--gap:32]
  gap-[calc(var(--gap)*var(--space-unit))]
"

// 要素間の margin-top
className="
  [--top:24] md:[--top:40]
  mt-[calc(var(--top)*var(--space-unit))]
"
```

- 幅・高さには `--space-unit` を使わない（固定幅に下限を付けると横スクロールの原因になる）
- 余白が詰まって見える場合も Figma 値を変えず、縦積み・カラム数などレイアウト側で対応する（CLAUDE.md セクション6）

## CSS 変数の命名ルール

| 用途 | 変数名 |
|---|---|
| フォントサイズ | `--fs` |
| 横幅 | `--w` |
| 高さ | `--h` |
| 左右余白（padding） | `--px` |
| 上下余白（padding） | `--py` |
| gap | `--gap` |
| 角丸 | `--radius` |
| 上下左右の位置・margin | `--top` / `--right` / `--bottom` / `--left` |

同じ要素で複数の値が必要な場合（左右 padding が違うなど）は `[--left:20] [--right:40]` のように用途別の変数を使う。
`--top` などは、要素間の余白なら `--space-unit`、位置合わせなら `--unit` を掛ける。
`--radius` は shadcn/ui のトークンとは別物（shadcn 側は `--ui-radius`）。

## md: / lg: での上書き

計算式はブレイクポイントごとに重複して書かず、1回だけ書いて CSS 変数だけ上書きする。
無印 = SP デザインの値、`md:` = PC デザインの値。`lg:` は PC デザインの中でさらに調整が必要な場合のみ使う。

```tsx
// SP:20 / md:24 / lg:32
className="
  [--fs:20]
  md:[--fs:24]
  lg:[--fs:32]
  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
"
```

md だけ（768〜1023px）変えたい場合は `md:max-lg:` を使う。

```tsx
className="
  [--fs:20]
  md:max-lg:[--fs:24]
  lg:[--fs:32]
  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
"
```

## Figma の行間・字間・ウェイトの換算

| Figma の値 | 実装 |
|---|---|
| line-height 28px（font-size 16px） | `leading-[1.75]`（28 ÷ 16） |
| line-height 150% | `leading-[1.5]` |
| letter-spacing 5% | `tracking-[0.05em]` |
| letter-spacing 1px（font-size 20px） | `tracking-[0.05em]`（1 ÷ 20） |
| Regular / Medium / Bold | `font-normal` / `font-medium` / `font-bold` |

行間は必ず明示する（`line-height: normal` に依存しない）。

## Swiper など JS に px を渡す場合

CSS ではなく JavaScript に px 数値を渡す必要がある場合は `lib/use-design-scale.ts` のフックを使う。
className 側と同じ縮小率で、現在の画面幅に応じた px を返す。

| 用途 | フック |
|---|---|
| 幅・高さ（`--unit` 相当・等比） | `useDesignPx(SP値, PC値)` |
| 余白（`--space-unit` 相当・下限つき） | `useDesignSpacePx(SP値, PC値)` |

```tsx
"use client";
import { useDesignPx, useDesignSpacePx } from "@/lib/use-design-scale";

const slideWidth = useDesignPx(280, 400);       // スライド幅
const spaceBetween = useDesignSpacePx(16, 32);   // スライド間の余白
const slidesOffset = useDesignSpacePx(20, 64);   // 左右の余白
```

## サンプル：セクションの className 全体構成

```tsx
<section
  className="
    [--py:64]
    md:[--py:120]
    w-full bg-[#f5f5f5]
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
      lg:flex-row lg:items-center
    "
  >
    {/* テキスト＋画像の横並びは、768〜1023px で詰まる場合 lg: から横並びにしてよい */}
    ...
  </div>
</section>
```

## 中間幅での可読性（CLAUDE.md セクション6）

- 基準幅（390 / 1280）では Figma と一致させ、中間幅では読みやすさを優先する
- `<br />` のせいで 1 文字〜数文字だけ次の行に落ちる場合は、その `<br />` を削除する。1280px 以上でだけ改行したい場合は `<br className="hidden xl:block" />`
- 横並びが 768〜1023px で詰まる場合は `lg:` から横並びにし、md 帯は縦積みにする
- セクションの高さは固定せず、`--py` と内容で決める

## 禁止

- `text-[min(2.5vw,32px)]` のように vw を手計算する
- 計算式をブレイクポイントごとに重複して書く
- `--base` / `--fs-min` / `--unit` / `--space-unit` をセクションや要素で再宣言する、または数値に置き換える
- 幅・高さに `--space-unit` を使う／余白に `--unit` を使う
- `text-sm` `p-4` `gap-6` など Tailwind 標準のサイズクラスで Figma の値を近似する
- 固定 px だけで画面全体を組む
