import type { Metadata } from "next";
import { Cormorant_Garamond, Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import "./globals.css";

/*
  フォントは next/font/google で読み込む（CLAUDE.md「フォント」参照）。
  デザイン画像から推定して選定（Figma受領後に確認する）。
  - 本文：Noto Sans JP（400 / 500）
  - 見出し：Noto Serif JP（400 / 500）
  - 番号・「Q」：Cormorant Garamond（400 / 500、イタリックあり）
  ページ内リンクで移動したとき、固定ヘッダーの下に見出しが隠れないよう html に scroll-padding-top を設定
*/
const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-noto-sans-jp",
});

const notoSerifJp = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-noto-serif-jp",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant-garamond",
});

export const metadata: Metadata = {
  // タイトルは元サイトに合わせる。TODO: 説明文はデザイン内の文言から仮設定。正式な文言が決まったら差し替える
  title: "東海プレミアムリユース｜大切なお品物に、ふさわしい価値を。",
  description:
    "愛知・岐阜・三重を中心に全国対応可。ご予約制の出張買取です。時計やジュエリーも、ご自宅に眠る小さなものも。お品物と、その向こうにある想いを丁寧に拝見します。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ja"
      className={`
        ${notoSansJp.variable} ${notoSerifJp.variable} ${cormorantGaramond.variable}
        [--header-h:72] md:[--header-h:95]
        scroll-pt-[calc(var(--header-h)*var(--space-unit))]
      `}
    >
      <body>{children}</body>
    </html>
  );
}
