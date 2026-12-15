import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
  セクション見出しの上に置く英字ラベル（OUR APPROACH など）
  - 書体は装飾用の欧文（Cormorant Garamond / 500）
  - tone は背景に合わせて切り替える
    gold       : 明るい背景（ゴールド文字）
    goldOnDark : 濃紺の背景（ゴールド文字）
    white      : 写真背景（白文字）
*/

const toneClasses = {
  gold: "text-gold-dark",
  goldOnDark: "text-gold",
  white: "text-white/75",
} as const;

type SectionLabelProps = {
  children: ReactNode;
  tone?: keyof typeof toneClasses;
  className?: string;
};

export function SectionLabel({ children, tone = "gold", className }: SectionLabelProps) {
  return (
    <p
      className={cn(
        `
          [--fs:13]
          md:[--fs:14]
          font-numeral
          text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
          font-medium uppercase leading-[1.5] tracking-[0.18em]
        `,
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </p>
  );
}
