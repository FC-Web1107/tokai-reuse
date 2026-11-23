# HP制作テンプレート（Figma → Next.js）

Figma で作成された Web デザインを、Next.js + React + TypeScript + Tailwind CSS で正確に再現するためのテンプレートです。
Claude Code が自動で読み込む制作ルール [`CLAUDE.md`](./CLAUDE.md) と、その詳細ガイド（`.claude/skills/`）を中核にしています。

## このテンプレートについて

このリポジトリは GitHub Template Repository として公開されています。新しいプロジェクトを開始する際に、このテンプレートを使用してリポジトリを作成できます。

### Template Repository から作成する方法

1. このリポジトリのページで「Use this template」ボタンをクリック
2. 新しいリポジトリ名を入力
3. 「Create repository from template」をクリック

## 技術スタック

- **Next.js 16**（App Router）
- **React 19**
- **TypeScript**
- **Tailwind CSS v3**
- **shadcn/ui**
- **react-icons**
- **Framer Motion**（テキストのフェードインに使用）
- **Swiper**

## セットアップ

1. 依存関係のインストール:
```bash
npm install
```

2. 開発サーバーの起動:
```bash
npm run dev
```

3. ブラウザでターミナルに表示された Local URL（通常 [http://localhost:3000](http://localhost:3000)）を開く

## 案件開始時にやること

1. `app/layout.tsx` のフォントを Figma で使用されているフォント・ウェイトに差し替える（`tailwind.config.ts` の `fontFamily.sans` も合わせる）
2. `app/layout.tsx` の `metadata`（サイト名・説明文）を設定する
3. `lib/use-instagram-feed.ts` の `DEFAULT_INSTAGRAM_API_URL` を案件の URL に差し替える（Instagram 連携がある場合）
4. `components/sections/` のサンプルセクションを、Figma のセクション構成に合わせて作り変える
5. `app/page.tsx` のセクションの並びを Figma に合わせる

## 制作ルール（CLAUDE.md）の概要

### 全体設計の考え方

AI 実装で起きがちな失敗を想定し、それを防ぐ仕組みを4つの層に分けて定義しています。

| 層 | 防ぎたい失敗 | 仕組み |
|---|---|---|
| 1. 入力の正確性 | 目測・推測でサイズや色を決める | 数値・素材は Figma MCP（`get_design_context` / `download_assets` 等）から実測取得。不明点は推測せず確認 |
| 2. 出力の一貫性 | 実装のたびに書き方がブレる・レイアウトが破綻する | サイズは全箇所共通の「スケール方式」計算式。`absolute` 禁止・二層構造などの構造制約で破綻パターン自体を排除 |
| 3. 検証の強制 | PC だけ整えて完了扱いにする | 6画面幅チェック・Figma スクリーンショット比較・lint / build・チェックリスト・報告フォーマット |
| 4. 判断の優先順位 | ルール同士が衝突したとき勝手に解釈する | 「Figma 再現 > ユーザー指示 > CLAUDE.md > 可読性 > 保守性…」の優先順位を明文化 |

### 前提：2つの基準幅

- **PC デザイン = 幅1280px / SP デザイン = 幅390px** の2枚を基準にする
- `md`（768px）未満は SP デザイン、以上は PC デザインを基準に実装する
- デザインを共有するとき（Figma・画像・PDF いずれも）に **PC 用か SP 用かを明示する運用**。明示がない場合、AI は推測せず必ず確認する

### スケール方式（サイズ再現の中核）

「Figma 上の px 値」を CSS 変数に入れ、固定の計算式で画面幅に応じて縮小させます。

`app/globals.css` で「Figma 1px あたりの実寸」を表す単位を定義しています。

| 変数 | 意味 | SP（md 未満） | PC（md 以上） |
|---|---|---|---|
| `--unit` | 幅・高さ・角丸用。基準幅で 1px、狭い画面では等比縮小、広い画面では 1px のまま | `min(100vw/390, 1px)` | `min(100vw/1280, 1px)` |
| `--space-unit` | 余白用。`--unit` が Figma 値の 75% を下回っても 75% で止まる | `max(--unit, 0.75px)` | `max(--unit, 0.75px)` |
| `--fs-min` | テキストの下限 px | 16 | 20 |

```tsx
<section className="[--py:64] md:[--py:120] py-[calc(var(--py)*var(--space-unit))]">
  <h2
    className="
      [--fs:28] md:[--fs:48]
      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
    "
  >
    SPで28px・PCで48pxの見出し
  </h2>
  <div className="[--w:300] md:[--w:800] w-[calc(var(--w)*var(--unit))]">幅</div>
</section>
```

- 基準幅ちょうど（390px / 1280px）では **Figma の数値と完全一致**する
- それより狭い画面では **等比で縮小**し、広い画面では **それ以上拡大しない**
- **テキストの下限サイズは SP 16px / PC 20px**。Figma 値自体が下限未満の注釈などはその Figma 値で固定される
- **余白は Figma 値の 75% 未満に縮まない**ので、テキストが下限で止まっても余白だけが詰まることがない
- **計算式が全箇所で同一文字列**になるため、AI の出力が安定し、レビューは `[--fs:28]` などの数値だけ見ればよい
- ブレークポイントでは計算式を書き直さず **CSS 変数の数値だけ上書き**する

Swiper など JavaScript に px 値を渡す場合は `useDesignPx(SP値, PC値)`（幅・高さ）/ `useDesignSpacePx(SP値, PC値)`（余白）を使います。

### 中間幅での可読性

基準幅（390 / 1280px）では Figma に一致させ、その間の画面幅では読みやすさを優先します。

- `<br />` のせいで 1 文字だけ次の行に落ちる場合は、その `<br />` を削除して自然な折り返しに任せる
- セクションの高さは固定せず、余白（`--py`）と内容で決める
- 横並びが 768〜1023px で詰まる場合は `lg:` から横並びにし、タブレット幅は縦積みにしてよい

### 構造の制約

- **`position: absolute` を全面禁止**。重ね表示は Grid の同一セル配置・背景画像・余白設計で再現する
- `next/image` の `fill` も内部で absolute になるため禁止（`width` / `height` を明示する）
- 1280px を超える画面は「外側 `section`（背景）＋内側 `max-w-[1280px]`（コンテンツ）」の二層構造で、背景だけ画面端まで広げる
- **横スクロールを発生させない**ことを最優先の確認事項とする

### アニメーション

- **テキスト要素には標準でフェードイン**を適用する。テンプレート同梱の `FadeIn`（`components/ui/fade-in.tsx`）を使う
- テキスト以外（画像・カード・ボタンなど）は、ページデザインの雰囲気に合わせたアニメーションを控えめに適用する
- `transform` / `opacity` 中心、`prefers-reduced-motion` 対応

### Instagram 連携

- `lib/use-instagram-feed.ts` の `useInstagramFeed` で投稿を取得する
- **SP では横スクロール表示**、PC では Figma のレイアウトに従う
- サンプル実装は `components/sections/instagram-section.tsx`

### 素材の扱い

- 優先順位：**Figma から書き出した素材 → 支給された正式素材 → `/no-image.png`**
- `public/no-image.png` は「唯一の共通プレースホルダー」。これ以外の代替画像の作成・複製は禁止
- AI 生成画像・Web 検索画像・推測でのトレースは禁止
- 直線・波線・曲線は画像にせず、CSS（border 等）またはインライン SVG で再現する
- 画像は `public/main/セクション名/`（トップ）、`public/サブページ名/セクション名/`（下層）、`public/common/`（共通）で管理する
- `public/common/` に Instagram / LINE のアイコンを同梱している

### 保守性の規約

- ページはセクション単位でコンポーネント化し、`app/page.tsx` はセクションを並べるだけにする
- ファイル名・ディレクトリ名は小文字ケバブケース（コンポーネント識別子は PascalCase）
- 内部リンクは必ず `next/link` の `Link` を使用する
- `any` 禁止・不要な `"use client"` 禁止・不要なライブラリ追加禁止

### 検証と報告

- **390 / 768 / 1024 / 1280 / 1440 / 1920px** の6幅で確認し、特に 390px と 1280px は Figma のスクリーンショットと並べて比較する
- `npm run lint` / `npm run build` をエラーなしで通す
- 完了時は「no-image 使用箇所・仮文言・適用したアニメーション・Figma との差異」など隠れやすい情報を必ず報告させるフォーマットを定義している

### 補助スキル（.claude/skills/）

作業フェーズ別の詳細ガイドを配置しています。すべて CLAUDE.md と同じ基準（390 / 1280 二段基準・ケバブケース・absolute 禁止）で書かれています。

| スキル | 内容 |
|---|---|
| `scale-system` | スケール方式の計算式・`--unit` / `--space-unit` の使い分け・Figma 値の換算・`useDesignPx` |
| `component-structure` | ディレクトリ構成・セクション命名 |
| `code-conventions` | className の並び順・コメント・配列データ管理 |
| `images-and-accessibility` | 画像パス・`next/image`・alt・テキスト・アクセシビリティ |
| `verification-checklist` | 画面幅チェック・禁止事項・最終チェック・報告フォーマット |

## プロジェクト構造

```
.
├── CLAUDE.md                     # 制作ルール（Claude Code が自動で読み込む）
├── .claude/
│   └── skills/                   # 作業別の詳細ガイド
├── app/
│   ├── layout.tsx                # ルートレイアウト（next/font でフォント読み込み）
│   ├── page.tsx                  # トップページ（セクションを並べるだけ）
│   └── globals.css               # グローバルスタイル（--base / --fs-min / --unit / --space-unit の定義を含む）
├── components/
│   ├── sections/                 # セクションコンポーネント（サンプル3つを同梱）
│   │   ├── fv-section.tsx
│   │   ├── feature-section.tsx
│   │   └── instagram-section.tsx
│   └── ui/
│       └── fade-in.tsx           # テキストのフェードイン
├── lib/
│   ├── use-design-scale.ts       # JS に px 値を渡す用のスケールヘルパー
│   ├── use-instagram-feed.ts     # Instagram 連携フック
│   └── utils.ts                  # cn()
├── public/
│   ├── common/                   # 共通素材（instagram-icon.png / line-icon.png）
│   └── no-image.png              # 共通プレースホルダー（唯一の代替画像）
├── components.json               # shadcn/ui 設定
├── tailwind.config.ts            # Tailwind CSS 設定
└── tsconfig.json                 # TypeScript 設定
```

## 使用方法

### shadcn/ui コンポーネントの追加

```bash
npx shadcn-ui@latest add [component-name]
```

### react-icons の使用

```tsx
import { FiHeart } from "react-icons/fi"

<FiHeart className="h-4 w-4" />
```

## ビルド

```bash
npm run build
npm start
```
