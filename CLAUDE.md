# HP制作テンプレート 制作ルール

## 0. このファイルの目的

このプロジェクトでは、Figmaで作成されたWebデザインを以下の技術構成で実装する。

- Next.js App Router（14）/ React（18）/ TypeScript / Tailwind CSS（v3）

最優先事項は、次の3点とする。

1. **基準幅（PC 1280px / SP 390px）でFigmaデザインを可能な限り正確に再現すること**
2. **基準幅以外の画面幅では、余白と文字サイズを確保し、読みやすさを優先すること**
3. **後から見ても理解しやすく、修正・保守しやすいコードにすること**

作業開始前に必ずこの `CLAUDE.md` を読み、記載されたルールをすべて守ること。
`.claude/skills/` 配下のスキルは本ファイルの詳細ガイドであり、矛盾する場合は**このファイルを優先する**。

デザインがPDF・画像等で共有された場合も、基準幅・スケール方式などは本ファイルと同じルールで実装する。

---

## 1. 使用技術（テンプレートに設定済み）

- Node.js / Next.js App Router（14）/ React（18）/ TypeScript / Tailwind CSS（v3）
- shadcn/ui（設定済み）/ react-icons / framer-motion / swiper
- `next/font/google`（`app/layout.tsx` でNoto Sans JPを読み込み済み。案件のフォントに差し替える）

ルール:

- スタイリングは原則 Tailwind CSS で実装する
- 通常のCSSファイルやCSS Modulesは、原則として追加しない
- `globals.css` は、リセット・基準幅変数・フォント変数・全体共通設定など最小限の記述に限定する
- 不要なライブラリを勝手に追加しない
- `!important` は使用しない
- インラインstyleは、動的な値が必要な場合を除いて使用しない

### テンプレートに含まれる共通コンポーネント・ヘルパー・素材

| ファイル | 用途 |
|---|---|
| `components/ui/fade-in.tsx` | テキストのフェードインアニメーション（→ セクション14） |
| `lib/use-instagram-feed.ts` | Instagram連携の投稿取得フック（→ セクション15） |
| `lib/use-design-scale.ts` | JSにスケール済みpx値を渡すヘルパー `useDesignPx` / `useDesignSpacePx`（→ セクション5） |
| `lib/utils.ts` | shadcn/ui用の `cn()` |
| `components/sections/*.tsx` | 書き方の見本となるサンプルセクション。実案件ではFigmaに合わせて作り変える |
| `public/common/instagram-icon.png` / `line-icon.png` | 同梱のSNSアイコン（→ セクション11） |
| `public/no-image.png` | 唯一の共通代替画像（→ セクション10） |

---

## 2. 案件開始時の前提

案件ごとに、原則として以下のFigmaデザインが渡される。

- **PCデザイン：幅 1280px**
- **SPデザイン：幅 390px**

どちらがPC用・SP用かはデザイン共有時に明示される。
Figmaに限らず、デザインが画像・PDF等で渡される場合も、PC用（1280px）かSP用（390px）かが伝えられる。

- 共有されたデザインがPC用かSP用か明示されていない場合は、見た目や縦横比から**推測せず、必ず確認してから**実装する
- `md` 未満（〜767px）は、幅390pxのSPデザインを基準にする
- `md` 以上（768px〜）は、幅1280pxのPCデザインを基準にする
- 幅390pxと幅1280pxでは、余白・文字サイズ・行間・字間・画像比率・配置・装飾をFigmaと可能な限り一致させる
- 390pxと1280pxの間の画面幅では、レイアウトを破綻させず、**余白と文字サイズを確保して読みやすさを優先する**（→ セクション6）
- Figmaにない要素や表現を、独自判断で追加しない（アニメーションはセクション14のルールに従う）
- 不足している画像・文言・リンク先などは勝手に確定せず、仮データまたは `TODO` として明示する

---

## 3. Figmaの数値・素材の取得方法（正確な再現の要）

デザインの数値・色・素材は、**スクリーンショットからの目測や感覚で決めない**。
FigmaのMCPツールを使い、Figma上の正確な値を取得して実装する。

| 目的 | 使うツール |
|---|---|
| サイズ・余白・色・行間・字間・角丸などの数値取得 | `get_design_context` |
| カラー変数・デザイントークンの確認 | `get_variable_defs` |
| ページ・セクションのノード構成の把握 | `get_metadata` |
| 見た目の確認・実装後の比較用スクリーンショット | `get_screenshot` |
| 写真・イラスト・ロゴなど画像素材の書き出し | `download_assets` |

ルール:

- 数値は必ずFigmaから取得し、目測で「だいたい32pxくらい」と決めない
- セクションごとに `get_design_context` を実行し、そのセクション内の全要素の数値を取得してから実装する
- 実装前にPC・SP両方のデザインを確認し、差分（構成・トリミング・順序）を把握する
- 実装後は `get_screenshot` で取得した画像とブラウザ表示を並べて比較する
- FigmaのURLやノードが共有されていない・MCPで取得できない場合は、推測で進めず確認する

### Figmaの値をコードへ変換する際の換算

| Figmaの値 | 実装 |
|---|---|
| font-size（px） | `[--fs:値]`（→ セクション5） |
| line-height（px） | `leading-[行間px ÷ font-size]`（例：28px / 16px → `leading-[1.75]`） |
| line-height（%） | `leading-[% ÷ 100]`（例：150% → `leading-[1.5]`） |
| letter-spacing（%） | `tracking-[% ÷ 100 em]`（例：5% → `tracking-[0.05em]`） |
| letter-spacing（px） | `tracking-[px ÷ font-size em]` |
| font-weight | `font-normal`(400) / `font-medium`(500) / `font-bold`(700) など、Figmaのウェイトに対応するもの |
| 色（HEX） | `text-[#xxxxxx]` / `bg-[#xxxxxx]`。同じ色を3回以上使う場合は `tailwind.config.ts` の `colors` に登録する |
| 不透明度 | `opacity-[値]` または `bg-[#xxxxxx]/50` |
| Auto Layout の gap | `[--gap:値]` |
| Auto Layout の padding | `[--px:値]` `[--py:値]` |

---

## 4. デザイン再現の優先順位

実装時は、以下の順番でデザインを確認する。

1. セクション構成
2. コンテンツの表示順
3. レイアウト
4. 横幅と高さ
5. 余白
6. 画像サイズとトリミング
7. フォント
8. 文字サイズ
9. 文字の太さ
10. 行間
11. 文字間
12. 色
13. 角丸
14. 枠線
15. 影
16. 背景
17. 装飾
18. ホバー・スクロール・表示アニメーション

見た目が近いだけの実装ではなく、Figma上の数値・比率・整列・余白の意図を確認して実装すること。

---

## 5. サイズ指定ルール（スケール方式・最重要）

すべてのサイズは「Figma上のpx値」をCSS変数に入れ、**固定の計算式**で画面幅に応じて縮小させる。
`html` の `font-size` は16px固定。remベースのスケールには依存しない。

### 全体設定（`globals.css` で定義済み・再宣言しない）

| 変数 | 意味 | md未満（SP） | md以上（PC） |
|---|---|---|---|
| `--base` | 基準となるFigma幅 | 390 | 1280 |
| `--fs-min` | テキストの下限サイズ（px） | 16 | 20 |
| `--unit` | Figma 1pxあたりの実寸。基準幅で1px、狭い画面では等比縮小、広い画面では1pxのまま | `min(100vw / 390, 1px)` | `min(100vw / 1280, 1px)` |
| `--space-unit` | 余白用の1px。`--unit` がFigma値の**75%**（`--space-min`）を下回っても75%で止まる | `max(--unit, 0.75px)` | `max(--unit, 0.75px)` |

これらは `app/globals.css` の `:root` で定義済み。各セクション・各要素で**再宣言しない**。
Figmaの基準幅が1280px / 390px以外の案件の場合のみ、`globals.css` 側の値を変更する。

### 要素ごとに設定する変数

| 用途 | 変数名 | 掛ける単位 |
|---|---|---|
| font-size | `--fs` | `--unit`（下限つき） |
| width | `--w` | `--unit` |
| height | `--h` | `--unit` |
| 左右padding | `--px` | `--space-unit` |
| 上下padding | `--py` | `--space-unit` |
| gap | `--gap` | `--space-unit` |
| margin（要素間の余白） | `--top` / `--right` / `--bottom` / `--left` | `--space-unit` |
| 位置合わせ（重なり量・ずらし量など、サイズと連動させたいもの） | `--top` / `--right` / `--bottom` / `--left` | `--unit` |
| border-radius | `--radius` | `--unit` |

### 文字サイズ（標準の計算式）

```tsx
<h2
  className="
    [--fs:28] md:[--fs:48]
    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
  "
>
  見出し
</h2>
```

計算式の意味:

- `var(--fs) * var(--unit)` … 基準幅（390px / 1280px）ちょうどでFigma値と一致し、狭い画面では等比で縮小、広い画面では拡大しない
- `max(min(下限, Figma値), …)` … **テキストの下限サイズ**。画面が狭くなっても、SPでは16px未満、PCでは20px未満に縮小されない
  - Figma上の値自体が下限未満の場合（SPの14px注釈など）は、そのFigma値で固定され、それ以上縮小されない

### 幅・高さ・角丸（等比縮小）

```tsx
w-[calc(var(--w)*var(--unit))]
h-[calc(var(--h)*var(--unit))]
rounded-[calc(var(--radius)*var(--unit))]
```

### 余白（下限つき）

padding / gap / margin は `--space-unit` を使う。Figma値の75%未満には縮小されないため、中間幅でも余白が詰まらない。

```tsx
px-[calc(var(--px)*var(--space-unit))]
py-[calc(var(--py)*var(--space-unit))]
gap-[calc(var(--gap)*var(--space-unit))]
mt-[calc(var(--top)*var(--space-unit))]
```

- 幅・高さに `--space-unit` を使わない（固定幅に下限を付けると横スクロールの原因になる）
- 重ね配置の位置合わせなど、サイズと連動させたい値は `--unit` を使う

### ブレークポイント別の変更

計算式は1回だけ書き、`md:` / `lg:` では**CSS変数の数値だけ**を上書きする。
SP用の値を無印、PC用の値を `md:` に書く。`lg:` は、PCデザインの中でさらに調整が必要な場合のみ使う。

```tsx
<p
  className="
    [--fs:16] md:[--fs:20]
    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
  "
>
  本文
</p>
```

### セクション全体の例

```tsx
<section
  className="
    [--py:64] md:[--py:120]
    w-full
    py-[calc(var(--py)*var(--space-unit))]
  "
>
  <div
    className="
      [--px:20] [--gap:24]
      md:[--px:64] md:[--gap:40]
      mx-auto flex w-full max-w-[1280px] flex-col
      gap-[calc(var(--gap)*var(--space-unit))]
      px-[calc(var(--px)*var(--space-unit))]
    "
  >
    ...
  </div>
</section>
```

### 禁止

- `text-[min(2.5vw,32px)]` のように vw を手計算する
- 同じ計算式をブレークポイントごとに重複して書く
- 計算式の中の `var(--unit)` `var(--space-unit)` `var(--fs-min)` を数値に置き換える
- `--base` / `--fs-min` / `--unit` / `--space-unit` / `--space-min` をセクションや要素で再宣言する
- 固定pxだけで画面全体を組む（横スクロール・SP崩れの原因になる）
- `text-sm` `p-4` `gap-6` などTailwind標準のサイズクラスでFigmaの値を近似する

### JSにpx値を渡す場合

Swiperなど、JavaScriptにpx数値を渡す必要がある場合は `lib/use-design-scale.ts` のフックを使う。
className側の計算式と同じ縮小率で、現在の画面幅に応じたpx値が返る。

| 用途 | フック |
|---|---|
| 幅・高さ（`--unit` 相当） | `useDesignPx(SP値, PC値)` |
| 余白（`--space-unit` 相当） | `useDesignSpacePx(SP値, PC値)` |

```tsx
"use client";
import { useDesignPx, useDesignSpacePx } from "@/lib/use-design-scale";

const slideWidth = useDesignPx(280, 400);      // スライド幅
const spaceBetween = useDesignSpacePx(16, 32);  // スライド間の余白
```

---

## 6. レスポンシブと可読性の原則

基準幅（390px / 1280px）ではFigmaと完全に一致させ、**その間の中間幅では読みやすさを優先する**。
中間幅はFigmaに存在しない画面なので、以下のルールで余白と文字サイズを確保する。

### 共通

- **横スクロールを発生させない**（最優先で確認する）
- 固定pxだけで画面全体を組まない
- コンテンツ・通常画像・テキスト・ボタンなどは、原則として1280px相当を最大値とする
- 画面幅が1280pxを超えても、背景以外の要素は拡大し続けない
- `100vw` の多用を避け、通常は `w-full` を使用する（`100vw` は `globals.css` の `--unit` 定義でのみ使う）
- 要素の順番が変わる場合は `order-*`、カラム数の変化は `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` のように管理する
- PCだけ整えてSPを崩れたままにしない

### 文字サイズの下限

- テキストは、SPでは16px未満、PCでは20px未満にしない（`--fs-min`。Figma値が下限未満の場合はそのFigma値を下限とする）
- 計算式に組み込み済みなので、標準の文字サイズ計算式を使えば自動的に守られる

### 余白の下限

- padding / gap / margin は `--space-unit` を使い、Figma値の75%未満に縮めない
- 文字サイズが下限で止まる一方で余白だけが縮むと詰まった表示になるため、余白側にも下限を持たせている
- 余白が詰まって見える場合も、計算式やFigma由来の値は変えず、縦積み・カラム数などレイアウト側で対応する（→ 横並びレイアウトの縦積み）

### セクション・要素の高さ

- セクションの高さを固定しない。上下padding（`--py`）と内容で高さを決める
- `--h` は画像・装飾・アイコンなど、高さが必要なものだけに使う
- テキストを含む要素に固定の高さを設定しない
- `aspect-ratio` / `min-height` / 内容依存の高さを優先する

### 改行指定（`<br />`）の扱い

- Figmaの改行位置を `<br />` で再現する場合は、390px / 768px / 1024px / 1280px で表示を確認する
- 中間幅で、`<br />` のせいで**1文字〜数文字だけが次の行に落ちる場合は、その `<br />` を削除し、自然な折り返しに任せる**（可読性を優先する）
- 1280pxちょうどでのFigma通りの改行を保ちたい場合のみ `<br className="hidden xl:block" />`（1280px以上でだけ改行）とし、1280px以上で1文字落ちが起きないことを確認する
- 見出しには `text-balance` を使ってよい（行ごとの文字数が揃い、1文字落ちを防ぎやすい）
- 文章を勝手に変えたり、字間を詰めて無理に1行へ収めたりしない
- 削除した `<br />` は完了報告に含める

### 横並びレイアウトの縦積み

- PCデザインの横並び（テキスト＋画像・複数カラム）が、768〜1023pxで画像やテキスト列が小さくなり読みにくい場合は、`md:` ではなく **`lg:` から横並び**にし、768〜1023pxでは縦積みにしてよい
- 縦積みにした場合、要素の順番はFigmaの読み順（見出し → 本文 → 画像など）に従い、必要なら `order-*` で調整する
- 縦積みにした箇所は完了報告に含める

### 画像

- 画像は、内容を判別できなくなるほど小さくしない。見づらくなる場合は、単純縮小ではなくSP用画像・トリミング変更・縦積み・最小幅の設定などで対応する
- 画像の表示領域は `aspect-[w/h]` で比率を固定し、幅に応じて高さが決まるようにする

---

## 7. 1280pxを超える画面の処理

背景以外の主要コンテンツは、幅1280pxを最大とする。

```tsx
<section className="w-full">{/* 背景色・背景画像はこちら */}
  <div className="mx-auto w-full max-w-[1280px]">
    {/* テキスト・画像・カード・ボタンはこちら */}
  </div>
</section>
```

- 背景色・画面幅いっぱいの背景画像は、外側の `section` に設定する
- テキスト・通常画像・イラスト・カード・ボタンは、内側の `max-w-[1280px]` に配置する
- 1920pxなどの広い画面でも、通常コンテンツを1280px以上に引き伸ばさない
- Figma上で背景として扱われている画像のみ、必要に応じて画面端まで拡張する
- 1280pxを超える画面では、コンテンツを中央配置する

---

## 8. `position: absolute` の禁止

`position: absolute` は使用しない。

### 代替手段

- Flexbox / CSS Grid
- **Gridの同一セルへの重ね配置**（要素を重ねる場合の第一候補）
- `gap` / `margin` / `padding` / 負のmargin
- `transform`
- CSS背景画像
- `sticky`
- `aspect-ratio`

```tsx
{/* 画像の上にテキストを重ねる例（Grid同一セル） */}
<section className="grid w-full">
  <div className="col-start-1 row-start-1">{/* 画像 */}</div>
  <div className="col-start-1 row-start-1 flex items-center justify-center">{/* テキスト */}</div>
</section>
```

Figmaの見た目を再現するために `absolute` が必要に見える場合も、まずGrid・Flexbox・背景画像・余白設計で再現できないか検討する。
`next/image` の `fill` も内部で `absolute` になるため使用しない（→ セクション12）。

---

## 9. フォント

フォントは、原則としてGoogle Fontsを使用する。

- `next/font/google` を使用して `app/layout.tsx` で読み込む（CSSの `@import` は使用しない）
- テンプレートではNoto Sans JP（400 / 500 / 700）を `--font-noto-sans-jp` として読み込み、`tailwind.config.ts` の `fontFamily.sans` に割り当て済み。**案件のFigmaで使用されているフォントとウェイトに差し替える**
- Figmaで使用されているフォントとウェイトを確認し、**使用するウェイトをすべて明示**して読み込む
- 見出し用など複数フォントを使う場合は、フォントごとに `variable` を定義し、`tailwind.config.ts` の `fontFamily` に追加する
- フォントが指定されていない、またはGoogle Fontsにない場合は、デザインの印象に近いGoogle Fontsを選び、選定内容を報告する
- `line-height: normal` に依存せず、行間を明示する
- テキストに固定高さを設定しない
- フォント読み込み前後でレイアウトが大きく変わらないようにする（`display: "swap"`）

```tsx
import { Noto_Sans_JP } from "next/font/google";

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-noto-sans-jp",
});
```

---

## 10. 画像・イラストの取得

### 優先順位

1. **Figmaから書き出した素材**（`download_assets`）を使用する
2. クライアント・担当者から**支給された正式素材**を使用する
3. 取得・特定できない場合のみ **`/no-image.png`** を使用する

Figmaから保存できるにもかかわらず、`no-image.png` や独自プレースホルダーで代用してはならない。

### Figmaからの書き出しルール

- 保存可能な写真・画像・イラスト・ロゴ・画像アイコンは、必ず書き出して使用する
- 複数レイヤーで構成されていても、一つの素材として扱うべきものは適切な単位で書き出す
- PC用とSP用で構図・トリミング・比率が異なる場合は、別ファイルとして書き出す
- 写真は原則WebPを優先する
- 透過が必要な画像はPNG / WebP / SVGを使用する
- ロゴ・単色アイコン・ベクターイラストは、正しく書き出せる場合はSVGを優先する
- SVGに不要な編集情報・埋め込みフォント・巨大なキャンバスが含まれていないか確認する
- 書き出し後は、Figma上の縦横比・トリミング・角丸・配置を再現する
- 元画像の解像度を超える過度な拡大を避ける

### `no-image.png` を使用する場合

以下の場合は、`public` 直下にある共通の `no-image.png` を使用する。

- Figmaから画像を保存できない／画像レイヤーを特定できない
- 元画像にアクセスできない／書き出し権限がない
- 画像がスクリーンショット内にしか存在せず、正しく抽出できない
- 支給予定だが、まだ正式素材が届いていない

```tsx
<Image
  src="/no-image.png"
  alt="画像準備中"
  width={1280}
  height={720}
  className="aspect-[3/2] h-auto w-full object-cover"
/>
```

- 装飾目的の場合は `alt=""`、意味のある画像の代替の場合は `alt="画像準備中"` のように未設定であることが分かるaltにする
- `no-image.png` を使用した箇所も、Figma上の表示領域の縦横比（`aspect-[w/h]`）・角丸・配置を再現しておき、正式画像へ差し替えやすい構造にする

### 禁止

- 類似画像をWeb検索して勝手に使用する
- AIで類似画像・イラストを生成して勝手に使用する
- 人物や写真をCSSで疑似的に描画する／取得できない画像を推測でトレースする
- `no-image-01.png` `dummy-image.png` など、`no-image.png` 以外の代替画像を新しく作る
- `no-image.png` を各セクションフォルダへ複製する
- 外部URLの画像を直接参照する（Instagram連携の投稿画像のみ例外 → セクション15）
- 出典や利用権限が不明な素材を使用する

---

## 11. 画像ディレクトリの管理

画像はページ・セクション単位でディレクトリを分けて管理する。
すべての画像を一つのフォルダへまとめて保存してはならない。

```text
public/
  no-image.png            ← 共通の代替画像。public直下に一つだけ

  common/                 ← 複数ページ共通の素材（ロゴ・SNSアイコンなど）
    instagram-icon.png    ← テンプレート同梱
    line-icon.png         ← テンプレート同梱
    logo.svg

  main/                   ← トップページ
    fv/
      main-visual-pc.webp
      main-visual-sp.webp
    concept/
      concept-image.webp
    service/
      service-image-01.webp
      service-image-02.webp

  about/                  ← サブページ（URLパス名と一致させる）
    fv/
      about-fv-pc.webp
      about-fv-sp.webp
    message/
      representative-image.webp
```

### 同梱のSNSアイコン

`public/common/` にInstagramとLINEの標準アイコン（PNG）を同梱している。

- Figma上のアイコンが標準のブランドロゴであれば、同梱のアイコンを使用してよい
- Figma上で色・形状・単色化などが異なる場合は、Figmaから書き出したものを `public/common/` に追加して使用する

### 命名ルール

- トップページは `public/main/セクション名/`、サブページは `public/サブページ名/セクション名/`、複数ページ共通の素材は `public/common/`
- セクション名は、セクションコンポーネントのファイル名（`fv-section.tsx` → `fv`）と一致させる
- サブページ名は、原則としてURLのパス名と一致させる
- ディレクトリ名・ファイル名は、すべて**小文字のケバブケース**にする
- ファイル名は用途が分かる名称にする（`image1.webp` `img02.png` は禁止）
- PC用には `-pc`、SP用には `-sp` を付ける
- 同じ用途の連番画像には `-01` `-02` のように番号を付ける

---

## 12. `next/image` の実装

- 通常画像には、原則 `next/image` の `Image` を使用する
- `width` と `height` を明示するか、画像比率を維持できる構造にする
- **`fill` は使用しない**（内部で `position: absolute` になり、absolute禁止ルールに抵触するため）
- Figmaのトリミングに合わせて `object-cover` / `object-contain` を使い分ける
- 画像表示領域には、Figma上の表示領域の比率を `aspect-[w/h]` で指定する
- 意味のある画像には適切な `alt` を設定し、装飾目的の画像は `alt=""` とする
- ファーストビューの画像には `priority` を付ける
- 外部画像URLを使用せず、`public` 配下のローカル画像を参照する（Instagram連携の投稿画像のみ例外）

### PC・SP画像の切り替え

```tsx
<div>
  <Image
    src="/main/fv/main-visual-pc.webp"
    alt=""
    width={1280}
    height={720}
    className="hidden aspect-[1280/720] h-auto w-full object-cover md:block"
    priority
  />
  <Image
    src="/main/fv/main-visual-sp.webp"
    alt=""
    width={390}
    height={560}
    className="aspect-[390/560] h-auto w-full object-cover md:hidden"
    priority
  />
</div>
```

---

## 13. 背景画像・装飾線

### 背景画像

- Figma上の背景画像は、保存できる場合は書き出して使用し、できない場合は背景領域に `/no-image.png` を使用する
- 背景画像の表示領域・縦横比・余白・画面端までの広がり方をFigmaと一致させる
- 背景は外側の `section`、背景上のコンテンツは内側の `max-w-[1280px]` に配置する
- 背景上にコンテンツを重ねる場合も `absolute` は使用せず、**Gridの同一セル配置**・背景指定・セクション構造で再現する
- PCとSPで背景の比率・構図が異なる場合は、表示領域・高さ・比率を切り替える

### 直線・波線・曲線

Figma内の直線・区切り線・波線・曲線・下線・囲み線は、**画像として書き出さず、コードで再現する**。

- 単純な直線：`border`、幅と高さを持つ要素、またはCSSグラデーション
- 点線・破線：`border-dashed` / `border-dotted`
- 波線・複雑な曲線：インラインSVGの `path`
- Figma上の線幅・長さ・色・透明度・角度・波の周期を可能な限り再現する
- 線の色は、可能な限り `currentColor` またはCSS変数で管理する
- SVGは `viewBox` と外側のクラスでサイズ調整できるようにし、固定サイズを持たせない
- 装飾目的のSVGには `aria-hidden="true"` を設定する
- 線の配置にも `absolute` は使用しない（Grid・Flexbox・margin・transform・同一セル重ねで調整）

```tsx
{/* 直線 */}
<div aria-hidden="true" className="h-px w-full bg-current opacity-30" />

{/* 波線（viewBox と path はFigmaの曲線に合わせて調整する） */}
<svg
  aria-hidden="true"
  viewBox="0 0 1200 40"
  preserveAspectRatio="none"
  className="h-auto w-full"
  fill="none"
>
  <path
    d="M0 20C100 0 200 40 300 20C400 0 500 40 600 20C700 0 800 40 900 20C1000 0 1100 40 1200 20"
    stroke="currentColor"
    strokeWidth="2"
    vectorEffect="non-scaling-stroke"
  />
</svg>
```

---

## 14. アニメーション

### テキストのフェードイン（標準で適用する）

見出し・本文・注釈・ボタン文言などの**テキスト要素には、標準でフェードインアニメーションを適用する**。
テンプレートの `FadeIn`（`components/ui/fade-in.tsx`）を使い、独自にアニメーションを実装しない。

- 画面内に入ったときに1回だけ、`opacity: 0 → 1`（わずかな上方向への移動を含む）でフェードインする
- `as` で描画するタグを指定し、見出しは `h2` など意味のあるタグを保つ
- 同じブロック内で複数のテキストを順番に表示する場合は `delay` で時間差を付ける（0.1〜0.3秒程度）
- 見出しとリード文がまとまっている場合は、ブロック単位で `FadeIn` に包んでもよい
- `prefers-reduced-motion` が有効な場合はアニメーションしない（`FadeIn` 内で対応済み）
- `FadeIn` はClient Componentだが、使う側のセクションは `"use client"` にしなくてよい

```tsx
import { FadeIn } from "@/components/ui/fade-in";

<FadeIn as="h2" className="...">見出し</FadeIn>
<FadeIn as="p" delay={0.2} className="...">本文</FadeIn>
```

### その他のアニメーション（ページデザインに合わせて適用する）

テキスト以外の要素（画像・カード・ボタン・区切り線・背景など）には、**ページのデザインの雰囲気に合ったアニメーション**を適用する。

- Figmaや案件指示にアニメーションの指定がある場合は、その指定に従う
- 指定がない場合は、デザインのトーン（落ち着いた・親しみやすい・高級感など）に合わせて控えめに選ぶ
  - 例：画像・カードのフェードイン／スライドイン、ボタンや画像のホバー時の透明度・拡大、ヘッダーのスクロール追従
- アニメーションは `transform` と `opacity` を中心に実装し、レイアウトを動かさない
- 見やすさを損なう過度な動き・レイアウトを崩す動き・読ませる前に消える動きを付けない
- `prefers-reduced-motion` を考慮する（framer-motionの `useReducedMotion` を使う）
- スクロールアニメーションは、表示位置のズレや初期ちらつきがないようにする
- Swiper使用時は、フォント・画像読み込み後のサイズ変化を確認する
- 適用したアニメーションの内容は、完了報告で一覧にする

---

## 15. Instagram連携

Instagramの投稿を表示するセクションは、`lib/use-instagram-feed.ts` の `useInstagramFeed` で取得したデータを表示する。
サンプル実装は `components/sections/instagram-section.tsx`。

- 案件ごとに `lib/use-instagram-feed.ts` の `DEFAULT_INSTAGRAM_API_URL` を差し替える（`apiUrl` オプションでの上書きも可）
- **SP（`md` 未満）では、投稿一覧を横スクロールで表示する**
  - 一覧要素に `flex overflow-x-auto snap-x snap-mandatory` を付け、各投稿は `shrink-0 snap-start` とFigmaの幅（`[--w:値]`）で並べる
  - スクロールバーは `[scrollbar-width:none] [&::-webkit-scrollbar]:hidden` で非表示にする
  - 横スクロールは一覧要素の内側だけで発生させ、ページ全体には横スクロールを出さない
- PC（`md` 以上）では、Figmaのレイアウト（グリッドのカラム数・gap・投稿の比率）に従う
- 投稿画像はInstagramのCDNを参照するため、`next/image` に `unoptimized` を付けて表示する（外部画像の唯一の例外）
- 動画投稿は `thumbnail_url`、それ以外は `media_url` を表示し、投稿へのリンクは `<a target="_blank" rel="noopener noreferrer">` にする
- 投稿を取得できない場合・0件の場合の表示を用意する
- `useInstagramFeed` を使うセクションは `"use client"` にする
- Instagramのアイコンが必要な場合は `public/common/instagram-icon.png` を使用できる（→ セクション11）

---

## 16. コンポーネント設計

- ページをセクション単位でコンポーネント化する
- `app/page.tsx` は、原則として各セクションを順番に並べるだけにする
- 同じUIが複数回使われる場合は共通コンポーネント化する
- 一度しか使わない小さな要素を過度に分割しない（再利用性より可読性・修正しやすさを優先）
- propsの型を必ず定義する／`any` は使用しない
- イベント処理・ブラウザAPI・状態管理が必要な場合のみ `"use client"` を付ける

```text
app/
  layout.tsx
  page.tsx
  globals.css

components/
  layout/
    site-header.tsx
    site-footer.tsx
  sections/
    fv-section.tsx
    about-section.tsx
    service-section.tsx
    instagram-section.tsx
    contact-section.tsx
  ui/
    fade-in.tsx
    primary-button.tsx
    section-heading.tsx

lib/
  use-design-scale.ts
  use-instagram-feed.ts
  utils.ts

public/
  no-image.png
  common/
  main/
    fv/
    about/
    service/
```

---

## 17. 命名規則

- ディレクトリ名・ファイル名は、すべて**小文字のケバブケース**にする（大文字・スネークケース・スペース・日本語は禁止）
- ファイル名だけで用途が分かる名称にする
- セクションコンポーネントは `セクション名-section.tsx`、識別子は `〇〇Section` にする
- Reactコンポーネントの識別子は、TypeScriptの慣例に従いPascalCaseを使用してよい

```text
✅ site-header.tsx / main-visual-pc.webp / contact-form.tsx / fv-section.tsx / instagram-icon.png
❌ SiteHeader.tsx / main_visual.webp / お問い合わせ.tsx / HeroSection.tsx / Instagram.png
```

```tsx
// ファイル名は site-header.tsx、識別子は PascalCase
export function SiteHeader() {
  return <header>...</header>;
}
```

---

## 18. リンク実装

- サイト内のページ遷移・アンカーリンクには、必ず `next/link` の `Link` を使用する
- 内部ページへの遷移に直接 `<a>` を使用しない（本番ビルド後の遷移が不安定になるため）
- 外部サイト・`mailto:`・`tel:`・ファイルダウンロードは `<a>` を使用する

```tsx
import Link from "next/link";

<Link href="/about">私たちについて</Link>
<Link href="#contact">お問い合わせ</Link>

<a href="https://example.com" target="_blank" rel="noopener noreferrer">
  外部サイト
</a>
<a href="tel:0000000000">電話をかける</a>
```

---

## 19. レイアウトの安定性

Mac / Windows、Chrome / Safariで見た目が大きく崩れないようにする。

- `box-sizing: border-box`・`overflow-x: clip`・`font-size: 16px` 固定は `globals.css` に設定済み
- テキスト要素に固定の高さを設定しない
- Flexbox / Gridの子要素には、必要に応じて `min-w-0` を設定する
- 長文で崩れる可能性がある箇所は、折り返しを確認する
- `whitespace-nowrap` を多用しない
- `<br />` による改行指定は、中間幅で1文字落ちが起きる場合は削除する（→ セクション6）
- フォントのウェイトと行間を明示する
- ブラウザ標準のフォームデザインに依存しない
- スクロールバーの有無でレイアウト幅が変わらないようにする
- 横スクロールが発生していないことを確認する

---

## 20. アクセシビリティ

- 見出しレベル（h1 → h2 → h3）を順番に使用する
- クリック可能な要素は、`button` / `Link` / `a` を用途に応じて正しく使う（`div` にクリックイベントだけを付けない）
- 画像に適切な `alt` を設定する（`alt="画像"` のような意味のないaltは禁止）
- フォームには `label` を設定する
- キーボード操作ができ、フォーカス表示を完全に消さない
- 文字と背景のコントラストを確保する
- テキストを画像化しない／文章を勝手に変更しない

---

## 21. 実装手順

### 1. 既存プロジェクトの確認

`package.json` / `app/` / `components/` / `public/` / Tailwind設定 / 既存フォント・ライブラリ・命名規則・共通コンポーネントを確認する。
既存の意図が分からないコードを安易に削除しない。

### 2. Figmaデザインの確認（MCPで取得）

PC 1280px / SP 390px の両方について、フォント・ウェイト・色・画像・余白・セクション順・リンク先・アニメーション・PCとSPの差分を確認する。

### 3. 実装計画

実装前に以下を整理する。

- 作成するセクション・コンポーネント
- Figmaから書き出す画像・イラスト・背景画像（`download_assets`）
- `/no-image.png` を使用する領域
- コードで再現する直線・波線・曲線
- PC・SPで切り替える要素／共通化するUI
- 中間幅で縦積みにする可能性がある横並びレイアウト
- テキスト以外に適用するアニメーション
- 不足している情報

### 4. 実装

- セクション単位で作成し、途中で画面幅を確認しながら進める
- 1280pxと390pxのFigmaを基準にする
- 本ファイルのスケール方式・absolute禁止・`Link`・命名規則・画像ルール・アニメーションルールに従う

### 5. 検証

最低限、以下の画面幅で確認する。

**390px / 768px / 1024px / 1280px / 1440px / 1920px**

- 特に **390pxと1280pxでは、Figmaのスクリーンショットと並べて比較**する
- **768pxと1024pxでは、余白が詰まっていないか・1文字落ちの改行がないか・画像やテキスト列が小さすぎないか**を確認する
- 各幅で横スクロールが発生していないことを確認する
- テキストがSPで16px未満、PCで20px未満になっていないことを確認する（Figma値が下限未満の場合を除く）

---

## 22. 完了前の確認項目

### デザイン

- [ ] 幅1280pxでPCデザイン、幅390pxでSPデザインと一致している
- [ ] セクション順・余白・文字サイズ・行間・字間・ウェイト・色が正しい
- [ ] 画像の縦横比・トリミング・角丸がFigmaと一致している
- [ ] 背景の表示領域と広がり方がFigmaと一致している
- [ ] 直線・波線・曲線が画像ではなくコードで再現され、線幅・色・形状が一致している
- [ ] 1280px以上で通常コンテンツが拡大していない
- [ ] テキストがSPで16px未満、PCで20px未満になっていない（Figma値が下限未満の場合はFigma値未満になっていない）
- [ ] 768px / 1024pxで余白が詰まっておらず、読みやすい
- [ ] `<br />` による1文字落ちの改行が、どの幅でも起きていない
- [ ] 画像が判別できないほど縮小されていない
- [ ] テキストに `FadeIn` が適用され、その他のアニメーションがデザインの雰囲気に合っている
- [ ] Instagram連携セクションがSPで横スクロール表示になっている

### コード

- [ ] `absolute`・`fill` を使用していない
- [ ] Figmaから保存可能な素材を実ファイルで反映し、取得できない画像のみ `/no-image.png` を使用している
- [ ] 画像がページ・セクション単位のディレクトリで管理されている
- [ ] 内部リンクに `Link` を使用している
- [ ] ファイル名・ディレクトリ名が小文字のケバブケースになっている
- [ ] `any`・不要な `"use client"`・不要なライブラリがない
- [ ] `app/page.tsx` に全実装を詰め込んでいない
- [ ] スケール方式の計算式が重複しておらず、CSS変数の上書きだけでサイズ調整できる
- [ ] 余白に `--space-unit`、幅・高さ・角丸に `--unit` を使い分けている
- [ ] `--base` / `--fs-min` / `--unit` / `--space-unit` をセクションや要素で再宣言していない
- [ ] 横スクロールが発生していない／コンソールエラーがない

### ビルド

以下を実行し、エラーがないことを確認する。

```bash
npm run lint
npm run build
```

---

## 23. 作業完了時の報告

作業完了時は、以下を簡潔に報告する。

1. 実装した内容／作成・変更したファイル
2. PC・SPで切り替えた要素
3. 使用したフォント
4. Figmaから書き出して反映した画像・イラストと保存先ディレクトリ
5. `/no-image.png` を使用した箇所
6. CSSまたはSVGで再現した直線・波線・曲線
7. テキスト以外に適用したアニメーションの一覧
8. 可読性のために削除した `<br />`、中間幅で縦積みにした箇所
9. 仮文言・未確定リンク
10. Figmaとの差異が残っている箇所
11. `npm run lint` / `npm run build` の結果

問題を隠さず、未完了箇所や確認が必要な箇所を明示すること。

---

## 24. 最重要禁止事項

- Figmaにない要素を独自判断で追加する
- Figma確認なしで余白やサイズを感覚的に決める
- Figmaから保存可能な素材を保存せずに代替画像で済ませる
- 取得・トレースできない画像を推測で再現する／AI生成・Web検索画像で代用する
- `no-image.png` 以外の代替画像を作成する／`no-image.png` を複製する
- 画像を一つのフォルダへまとめて保存する
- 直線・波線・曲線を画像ファイルとして実装する
- `position: absolute`・`next/image` の `fill` を使用する
- 内部リンクに直接 `<a>` を使用する
- ファイル名・ディレクトリ名に大文字を使用する
- 1ファイルにページ全体を詰め込む
- `any` を使用する／不要なClient Component化
- テキストをSPで16px未満、PCで20px未満に縮小する（Figma値が下限未満の場合を除く）
- 余白をFigma値の75%未満に縮める／セクションの高さを固定して詰まった表示にする
- 中間幅で1文字落ちが起きる `<br />` を残す
- 通常コンテンツを1280px以上に拡大する
- スケール計算式をブレークポイントごとに重複して書く／全体設定の変数を再宣言する
- テキストのフェードインを省略する／`FadeIn` を使わず独自にアニメーションを実装する
- Instagram連携セクションをSPで横スクロール以外の表示にする
- `!important` を使用する／不要なライブラリを追加する
- エラーを残したまま完了扱いにする

---

## 25. 最終原則

迷った場合は、以下を優先する。

1. 基準幅（390px / 1280px）でのFigmaの再現性
2. ユーザーの明示指示
3. 中間幅での可読性（余白・文字サイズ・改行）
4. この `CLAUDE.md`
5. 可読性
6. 保守性
7. レスポンシブの安定性
8. 実装の簡潔さ

見た目を合わせるためだけに、保守できないコードを作らない。
保守性を理由に、Figmaの再現を大きく崩さない。
デザイン再現と保守性の両方を満たす構造を選択すること。
