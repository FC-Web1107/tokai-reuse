import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

/*
  フォントは next/font/google で読み込む（CLAUDE.md「フォント」参照）。
  以下はデフォルト設定。実案件では Figma で使用されているフォントとウェイトに差し替える。
*/
const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-noto-sans-jp",
});

export const metadata: Metadata = {
  // TODO: 案件ごとにサイト名・説明文を設定する
  title: "サイト名",
  description: "サイトの説明文",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={notoSansJp.variable}>
      <body>{children}</body>
    </html>
  );
}
