import type { Metadata } from "next";
import { Cormorant_Garamond, Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import { asset } from "@/lib/utils";
import "./globals.css";

/*
  フォントは next/font/google で読み込む（CLAUDE.md「フォント」参照）。
  デザイン画像から推定して選定（Figma受領後に確認する）。
  - 本文・ナビゲーション・ボタン：Noto Sans JP（400 / 500）
  - 見出し：Noto Serif JP（400 / 500）
  - 英字の装飾・番号・「Q」：Cormorant Garamond（400 / 500、イタリックあり）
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

const siteTitle = "一宮市の出張買取なら東海プレミアムリユース｜愛知・岐阜・三重対応";
const siteDescription =
  "愛知県一宮市を拠点に、愛知・岐阜・三重を中心に出張買取を行う東海プレミアムリユース。貴金属・時計・ブランド品・骨董品・家電など幅広く査定いたします。出張費・査定料・キャンセル料無料。生前整理やご実家のお片付けの際もお気軽にご相談ください。";

/*
  検索・SNS向けの設定
  - canonical と OGP の URL は本番ドメイン（lib/site-config.ts の siteUrl）を基準にする。確認用のURLは使わない
  - 検索避け（noindex）はここでは設定しない。公開前の閲覧制限は public/.htaccess で行っており、
    本公開のときに .htaccess の該当箇所を削除すれば、検索に載るようになる
  - OGP画像はファーストビューの写真（仮画像）。正式な写真・OGP用画像を受領したら差し替える
*/
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: { canonical: "/" },
  // ブラウザのタブに出すアイコン。既存のロゴマークを使う（未指定だと /favicon.ico を探して404になるため）
  icons: { icon: asset("/common/logo-mark.webp") },
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "/",
    siteName: siteConfig.name,
    title: siteTitle,
    description: siteDescription,
    images: [{ url: "/main/fv/main-visual.webp", width: 1376, height: 768, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/main/fv/main-visual.webp"],
  },
};

// 構造化データ（店舗情報）。サイトに掲載している事実だけを入れる（口コミ・評価は入れない）
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.name,
  description: siteDescription,
  url: siteConfig.siteUrl,
  telephone: siteConfig.phoneNumber,
  email: siteConfig.mailAddress,
  address: {
    "@type": "PostalAddress",
    postalCode: "491-0859",
    addressRegion: "愛知県",
    addressLocality: "一宮市",
    streetAddress: "本町三丁目8-6-101",
    addressCountry: "JP",
  },
  areaServed: ["愛知県", "岐阜県", "三重県"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ja"
      className={`
        ${notoSansJp.variable} ${notoSerifJp.variable} ${cormorantGaramond.variable}
        [--header-h:76] md:[--header-h:100]
        scroll-pt-[calc(var(--header-h)*var(--space-unit))]
      `}
    >
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </body>
    </html>
  );
}
