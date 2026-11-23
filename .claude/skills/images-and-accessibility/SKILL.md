---
name: images-and-accessibility
description: HP制作テンプレートの画像(next/image・パス命名・sizes・alt・PC/SP切り替え)とテキスト/アクセシビリティのルール。画像やテキストを配置する時、alt属性を書く時に読み込む。
---

# 画像・テキスト・アクセシビリティ 詳細ガイド

CLAUDE.md セクション10〜13・20の詳細。矛盾がある場合は CLAUDE.md を優先する。

## 画像のルール

画像は原則 `next/image` を使用する。`fill` は使わず、`width` / `height` を明示し、表示領域の比率を `aspect-[w/h]` で指定する。

```tsx
import Image from "next/image";

{/* メイン画像 */}
<Image
  src="/main/concept/concept-image.webp"
  alt="自然光が入る落ち着いたサロン空間"
  width={1280}
  height={720}
  className="aspect-[16/9] h-auto w-full object-cover"
  sizes="100vw"
/>
```

### 素材の優先順位

1. Figma から `download_assets` で書き出した素材
2. 支給された正式素材
3. どちらも無い場合のみ `/no-image.png`（`public` 直下の1枚のみ。複製・別名の代替画像は禁止）

### 画像パスの命名

| 種類 | ディレクトリ | 例 |
|---|---|---|
| トップページ | `public/main/セクション名/` | `/main/fv/main-visual-pc.webp` |
| サブページ | `public/サブページ名/セクション名/` | `/about/fv/about-fv-sp.webp` |
| 複数ページ共通 | `public/common/` | `/common/logo.svg` `/common/instagram-icon.png` |

テンプレートには `public/common/instagram-icon.png` と `line-icon.png` を同梱している。Figma 上のアイコンが標準のブランドロゴならこれを使ってよく、色・形状が異なる場合は Figma から書き出す。

- セクション名はコンポーネントのファイル名（`fv-section.tsx` → `fv`）と一致させる（[[component-structure]]）
- ファイル名は用途が分かる小文字ケバブケース。PC 用は `-pc`、SP 用は `-sp`、連番は `-01` `-02`
- `1.png` `image1.webp` `img02.png` のような名前は禁止

### PC / SP の切り替え

構図・トリミングが違う場合は別ファイルで書き出し、2枚を出し分ける。

```tsx
<Image src="/main/fv/main-visual-pc.webp" alt="" width={1280} height={720} className="hidden aspect-[1280/720] h-auto w-full object-cover md:block" fetchPriority="high" />
<Image src="/main/fv/main-visual-sp.webp" alt="" width={390} height={560} className="aspect-[390/560] h-auto w-full object-cover md:hidden" fetchPriority="high" />
```

### sizes

- 画面幅いっぱい：`sizes="100vw"`
- カード内：`sizes="(min-width: 768px) 33vw, 100vw"` のように、`md` 以上のカラム数に合わせる
- 幅が固定されている画像：`sizes="400px"` のように最大表示幅を指定する

### alt

- 内容が分かる説明を入れる（`alt="施術前にカウンセリングを受けている女性"`）
- `alt="画像"` `alt="img"` `alt="photo"` のような意味のない alt は禁止
- 装飾目的で意味を持たない画像のみ `alt=""`
- `no-image.png` は、意味のある画像の代替なら `alt="画像準備中"`、装飾なら `alt=""`
- リンク内の画像は、リンク先が分かる alt にする（`alt="Instagramの投稿を見る"`）

### 外部画像

`public` 配下のローカル画像のみ参照する。
唯一の例外は Instagram 連携の投稿画像で、`next/image` に `unoptimized` を付けて表示する（CLAUDE.md セクション15）。

### 線・装飾

直線・波線・曲線は画像化せず、`border` やインライン SVG で再現する（CLAUDE.md セクション13）。

## テキスト

- 勝手に文章を変更しない／改行位置はデザインに近づけるが、中間幅で 1 文字落ちが起きる `<br />` は削除して可読性を優先する（1280px 以上でだけ改行するなら `<br className="hidden xl:block" />`）
- 見出し・本文・注釈・ボタン文言を分けて管理する
- 日本語に不自然なスペースを入れない（英数字と日本語の間はデザインに合わせる）
- 強調文字は太字・色・サイズ差で再現する
- テキストを画像化しない
- テキスト要素は `FadeIn` で包む（CLAUDE.md セクション14）
- テキストの下限は SP 16px / PC 20px、余白の下限は Figma 値の 75%（[[scale-system]]）
- テキストを含む要素やセクションに固定の高さを付けない

## アクセシビリティ

- 画像に適切な alt を設定する（装飾目的のみ `alt=""`）
- ボタン・リンクは意味のあるテキストにする
- 見出し階層は h1 → h2 → h3 の順序を守る（h1 はページに1つ）
- クリック要素は `button` / `Link` / `a` を適切に使い分ける（`div` にクリックイベントだけを付けない）
- フォームには `label` を設定する
- キーボード操作ができ、フォーカス表示を完全に消さない
- 装飾目的の SVG には `aria-hidden="true"` を付ける
- アニメーションは `prefers-reduced-motion` を考慮する（`FadeIn` は対応済み）
