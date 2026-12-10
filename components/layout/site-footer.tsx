import Link from "next/link";

/*
  フッター（リンクとコピーライト）
  - 元サイト（tokai-premium-reuse-original-comparison）の内容・数値をもとに実装
  - SP：リンクを折り返し、コピーライトを下に置く（独自設計）
*/

const footerLinks = [
  { label: "トップ", href: "#top" },
  { label: "取扱品目", href: "#items" },
  { label: "ご利用の流れ・費用", href: "#flow" },
  { label: "対応エリア", href: "#area" },
  { label: "私たちについて", href: "#our-story" },
  { label: "よくある質問", href: "#faq" },
  { label: "コラム", href: "#column" },
  { label: "お問い合わせ", href: "#contact" },
  { label: "会社概要", href: "#company" },
  { label: "個人情報の取り扱い", href: "#privacy" },
];

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-[#d9d9cb] bg-cream">
      <div
        className="
          [--px:20] [--py:24] [--gap:14]
          md:[--px:50] md:[--py:30] md:[--gap:20]
          mx-auto flex w-full max-w-[1280px] flex-col
          gap-[calc(var(--gap)*var(--space-unit))]
          px-[calc(var(--px)*var(--space-unit))]
          py-[calc(var(--py)*var(--space-unit))]
          md:flex-row md:items-center md:justify-between
        "
      >
        <nav aria-label="フッターメニュー">
          <ul
            className="
              [--gap:16]
              md:[--gap:20]
              flex flex-wrap
              gap-[calc(var(--gap)*var(--space-unit))]
            "
          >
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="
                    [--fs:11]
                    md:[--fs:10]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[2] text-copy
                    transition-opacity duration-300 hover:opacity-60
                  "
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p
          className="
            [--fs:10]
            text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
            leading-[2] tracking-[0.04em] text-copy
          "
        >
          © 2026 TOKAI PREMIUM REUSE
        </p>
      </div>
    </footer>
  );
}
