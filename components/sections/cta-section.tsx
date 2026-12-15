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
          [--px:20] [--py:44] [--gap:24]
          md:[--px:50] md:[--py:56] md:[--gap:40]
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
              [--fs:22] [--top:8]
              md:[--fs:28] md:[--top:10]
              mt-[calc(var(--top)*var(--space-unit))]
              font-serif text-balance [word-break:auto-phrase]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-medium leading-[1.6] tracking-[0.02em] text-ink
            "
          >
            ご相談から始まる、出張買取。
          </h2>
          <p
            className="
              [--fs:16] [--top:10]
              md:[--top:12]
              mt-[calc(var(--top)*var(--space-unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.9] tracking-[0.03em] text-copy [word-break:auto-phrase]
            "
          >
            <Phrases
              items={["お品物のことや", "訪問日のご希望など、", "まずは分かる範囲で", "お聞かせください。"]}
            />
          </p>
        </FadeIn>

        {/* ボタン */}
        <FadeIn delay={0.2} className="shrink-0">
          <ButtonLink href="#contact" variant="navy" size="wide" className="w-full md:w-auto">
            出張買取について相談する
          </ButtonLink>
        </FadeIn>
      </div>
    </section>
  );
}
