import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
  ボタン型のリンク
  - サイト内リンク・ページ内アンカーは Link、tel: / mailto: / 外部URLは <a> で出力する
  - 高さは約60px（上下の余白17px × 2 ＋ 文字16px × 行間1.5 ＋ 枠線）。指で押しやすい大きさにしている
  - variant：ボタンの色
    gold         : ゴールド（FVのメインボタン）
    navy         : 濃紺（相談ボタン）
    outlineLight : 白の枠線（濃い背景・写真背景の上）
    outlineDark  : 濃紺の枠線（明るい背景の上）
  - size：左右余白の違い
    regular : 標準
    wide    : 横に広い（相談の帯）
*/

const variantClasses = {
  gold: "border-gold bg-gold text-ink hover:opacity-85",
  navy: "border-navy-light bg-navy-light text-white hover:opacity-85",
  outlineLight: "border-white/70 text-white hover:bg-white hover:text-navy",
  outlineDark: "border-ink text-ink hover:bg-ink hover:text-white",
} as const;

const sizeClasses = {
  regular: "[--px:26]",
  wide: "[--px:42]",
} as const;

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant: keyof typeof variantClasses;
  size?: keyof typeof sizeClasses;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant,
  size = "regular",
  className,
}: ButtonLinkProps) {
  const classes = cn(
    `
      [--py:17] [--fs:16]
      inline-flex items-center justify-center text-center
      px-[calc(var(--px)*var(--space-unit))]
      py-[calc(var(--py)*var(--space-unit))]
      border
      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
      font-medium leading-[1.5] tracking-[0.08em]
      transition duration-300
    `,
    sizeClasses[size],
    variantClasses[variant],
    className,
  );

  // 外部サイト（Instagramなど）は別タブで開く
  if (/^https?:/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  // 電話・メール
  if (/^(tel:|mailto:)/.test(href)) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
