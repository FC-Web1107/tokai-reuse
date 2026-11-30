import Link from "next/link";

/*
  SP用の画面下部の固定ボタン（電話で相談 / LINE・お問い合わせ）
  - 元サイト（tokai-premium-reuse-original-comparison）では幅650px以下で表示。
    このテンプレートのSP基準（md未満）に合わせ、md未満で表示する
  - position: fixed / absolute は使わず、ページ末尾に置いた要素を sticky で画面下に固定する
*/

export function FloatingContact() {
  return (
    <div
      className="
        sticky bottom-0 z-40
        grid grid-cols-[1fr_1.3fr]
        pb-[env(safe-area-inset-bottom)]
        border-t border-[rgba(172,180,166,0.33)]
        bg-navy
        md:hidden
      "
    >
      <a
        href="tel:0586502840"
        className="
          [--px:8] [--py:14] [--fs:12]
          px-[calc(var(--px)*var(--space-unit))]
          py-[calc(var(--py)*var(--space-unit))]
          text-center
          text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
          leading-[1.5] text-white
        "
      >
        電話で相談
      </a>
      <Link
        href="#contact"
        className="
          [--px:8] [--py:14] [--fs:12]
          px-[calc(var(--px)*var(--space-unit))]
          py-[calc(var(--py)*var(--space-unit))]
          bg-[#97773f]
          text-center
          text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
          leading-[1.5] text-white
        "
      >
        LINE・お問い合わせ
      </Link>
    </div>
  );
}
