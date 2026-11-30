"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { asset } from "@/lib/utils";

/*
  ヘッダー＋お知らせ帯
  - PC（lg以上）：ロゴ・ナビゲーション・お問い合わせボタンを横並び
  - SP・タブレット（lg未満）：ナビゲーションが収まらないため、メニューボタンで開閉する
    （SPデザインがないため独自設計。SPデザイン受領後に差し替える）
  - 元サイトに合わせ、ヘッダーはスクロールしても画面上部に固定（sticky）。お知らせ帯は固定しない
*/

const navItems = [
  { label: "私たちの想い", href: "#about" },
  { label: "取扱品目", href: "#items" },
  { label: "ご利用の流れ", href: "#flow" },
  { label: "対応エリア", href: "#area" },
  { label: "代表挨拶", href: "#message" },
  { label: "よくある質問", href: "#faq" },
  { label: "お役立ちコラム", href: "#column" },
];

const contactHref = "#contact";

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header
        id="top"
        className="
          sticky top-0 z-50
          w-full
          border-b border-[#d9d9cb]
          bg-cream/[0.96] backdrop-blur-md
        "
      >
        <div
          className="
            [--px:20] [--py:14] [--gap:16]
            md:[--px:50] md:[--py:24.5]
            mx-auto flex w-full max-w-[1280px] items-center justify-between
            gap-[calc(var(--gap)*var(--space-unit))]
            px-[calc(var(--px)*var(--space-unit))]
            py-[calc(var(--py)*var(--space-unit))]
          "
        >
          {/* ロゴ */}
          <Link
            href="/"
            className="
              [--gap:14]
              md:[--gap:20]
              flex shrink-0 items-center
              gap-[calc(var(--gap)*var(--space-unit))]
            "
          >
            {/* ロゴマーク（社名は右のテキストで示すため alt は空） */}
            <Image
              src={asset("/common/logo-mark.webp")}
              alt=""
              width={320}
              height={244}
              className="
                [--w:38] [--h:29]
                md:[--w:47] md:[--h:36]
                w-[calc(var(--w)*var(--unit))]
                h-[calc(var(--h)*var(--unit))]
                object-contain
              "
              fetchPriority="high"
            />
            <span className="flex flex-col">
              <span
                className="
                  [--fs:15]
                  md:[--fs:17]
                  font-serif
                  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                  leading-[1.5] tracking-[0.15em] text-ink
                "
              >
                東海プレミアムリユース
              </span>
              <span
                className="
                  [--fs:8] [--top:2]
                  md:[--fs:8.5]
                  mt-[calc(var(--top)*var(--space-unit))]
                  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                  leading-[1.4] tracking-[0.16em] text-gold-dark
                "
              >
                TOKAI PREMIUM REUSE
              </span>
            </span>
          </Link>

          {/* ナビゲーション（PC） */}
          <nav aria-label="メインメニュー" className="hidden lg:block">
            <ul
              className="
                [--gap:19]
                flex items-center
                gap-[calc(var(--gap)*var(--space-unit))]
              "
            >
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="
                      [--fs:11.5]
                      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                      leading-[1.6] tracking-[0.04em] text-ink
                      transition-opacity duration-300 hover:opacity-60
                    "
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={contactHref}
                  className="
                    [--px:14] [--py:13] [--fs:11.5]
                    inline-flex items-center justify-center
                    px-[calc(var(--px)*var(--space-unit))]
                    py-[calc(var(--py)*var(--space-unit))]
                    bg-navy-light
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[1.6] tracking-[0.05em] text-white
                    transition-opacity duration-300 hover:opacity-85
                  "
                >
                  お問い合わせ
                </Link>
              </li>
            </ul>
          </nav>

          {/* メニューボタン（SP・タブレット） */}
          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="sp-menu"
            aria-label={isMenuOpen ? "メニューを閉じる" : "メニューを開く"}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="
              [--w:44] [--h:44] [--gap:6]
              flex shrink-0 flex-col items-center justify-center
              w-[calc(var(--w)*var(--unit))]
              h-[calc(var(--h)*var(--unit))]
              gap-[calc(var(--gap)*var(--space-unit))]
              lg:hidden
            "
          >
            <span
              aria-hidden="true"
              className={`
                [--w:24]
                block h-px w-[calc(var(--w)*var(--unit))]
                bg-ink
                transition-transform duration-300
                ${isMenuOpen ? "translate-y-[calc(var(--gap)*var(--space-unit)_+_1px)] rotate-45" : ""}
              `}
            />
            <span
              aria-hidden="true"
              className={`
                [--w:24]
                block h-px w-[calc(var(--w)*var(--unit))]
                bg-ink
                transition-opacity duration-300
                ${isMenuOpen ? "opacity-0" : ""}
              `}
            />
            <span
              aria-hidden="true"
              className={`
                [--w:24]
                block h-px w-[calc(var(--w)*var(--unit))]
                bg-ink
                transition-transform duration-300
                ${isMenuOpen ? "-translate-y-[calc(var(--gap)*var(--space-unit)_+_1px)] -rotate-45" : ""}
              `}
            />
          </button>
        </div>

        {/* メニュー（SP・タブレット） */}
        <nav
          id="sp-menu"
          aria-label="メインメニュー"
          className={`
            border-t border-[#dedbd4] bg-cream
            lg:hidden
            ${isMenuOpen ? "block" : "hidden"}
          `}
        >
          <ul
            className="
              [--px:20] [--bottom:24]
              md:[--px:50]
              mx-auto flex w-full max-w-[1280px] flex-col
              px-[calc(var(--px)*var(--space-unit))]
              pb-[calc(var(--bottom)*var(--space-unit))]
            "
          >
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-rule">
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  className="
                    [--py:16] [--fs:15]
                    block
                    py-[calc(var(--py)*var(--space-unit))]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[1.6] tracking-[0.04em] text-ink
                  "
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="[--top:24] mt-[calc(var(--top)*var(--space-unit))]">
              <Link
                href={contactHref}
                onClick={closeMenu}
                className="
                  [--py:16] [--fs:15]
                  flex w-full items-center justify-center
                  py-[calc(var(--py)*var(--space-unit))]
                  bg-navy-light
                  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                  leading-[1.6] tracking-[0.1em] text-white
                "
              >
                お問い合わせ
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      {/* お知らせ帯 */}
      <div className="w-full bg-beige">
        <p
          className="
            [--px:20] [--py:12] [--fs:12]
            md:[--px:50] md:[--py:14] md:[--fs:11.5]
            mx-auto w-full max-w-[1280px]
            px-[calc(var(--px)*var(--space-unit))]
            py-[calc(var(--py)*var(--space-unit))]
            text-center
            text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
            leading-[1.6] tracking-[0.02em] text-ink
          "
        >
          開業準備中｜現在は事前のご相談を承っています。訪問・買取の開始は許可取得後にご案内します。
        </p>
      </div>
    </>
  );
}
