import { ButtonLink } from "@/components/ui/button-link";
import { FadeIn } from "@/components/ui/fade-in";
import { Phrases } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";

/*
  BY APPOINTMENT（ご相談から始まる、出張買取。）の帯
  - PC：左にテキスト、右にボタン
  - SP：縦積みでボタンを幅いっぱいに（独自設計）
*/

export function CtaSection() {
  return (
    <section className="w-full border-y border-[#e3e0d7] bg-cream">
      <div
        className="
          [--px:20] [--py:32] [--gap:20]
          md:[--px:50] md:[--py:32] md:[--gap:40]
          mx-auto flex w-full max-w-[1280px] flex-col
          gap-[calc(var(--gap)*var(--space-unit))]
          px-[calc(var(--px)*var(--space-unit))]
          py-[calc(var(--py)*var(--space-unit))]
          md:flex-row md:items-center md:justify-between
        "
      >
        {/* テキスト */}
        <FadeIn className="flex min-w-0 flex-col">
          <SectionLabel>By Appointment</SectionLabel>
          <h2
            className="
              [--fs:20] [--top:8]
              md:[--fs:23] md:[--top:6]
              mt-[calc(var(--top)*var(--space-unit))]
              font-serif text-balance [word-break:auto-phrase]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-normal leading-[1.6] tracking-[0.02em] text-ink
            "
          >
            ご相談から始まる、出張買取。
          </h2>
          <p
            className="
              [--fs:12] [--top:10]
              md:[--top:12]
              mt-[calc(var(--top)*var(--space-unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.7] tracking-[0.02em] text-copy [word-break:auto-phrase]
            "
          >
            <Phrases
              items={["東海3県を中心に全国対応可。", "品物や訪問日について、", "お気軽にお聞かせください。"]}
            />
          </p>
        </FadeIn>

        {/* ボタン */}
        <FadeIn delay={0.2} className="shrink-0">
          <ButtonLink href="#contact" variant="navy" size="wide" className="w-full md:w-auto">
            まずは、相談
          </ButtonLink>
        </FadeIn>
      </div>
    </section>
  );
}
