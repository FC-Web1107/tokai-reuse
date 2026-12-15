import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, Phrases } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";

/*
  こんなときにご相談ください（WHEN TO CONTACT US）
  - 品物の名前からではなく、「実家の片付け」「生前整理」など利用の場面から探す人に向けた欄
  - 取扱品目のカードとは違う見せ方にするため、写真やカードは使わず、番号・細い罫線・余白で構成する
    PC：2列×2段 / SP：1列
  - 場面に合う写真は手元にないため使っていない（追加が望ましい写真は完了報告に記載）
*/

// title は改行してよい区切りごとの配列
const scenes = [
  {
    number: "01",
    title: ["ご実家の", "お片付けに"],
    text: "ご家族が長く大切にされてきたもの。何を残し、何を手放すか迷われているときも、お品物を拝見しながらご相談を承ります。",
  },
  {
    number: "02",
    title: ["使わなくなった", "時計やアクセサリーに"],
    text: "動かなくなった時計や、片方だけのピアス。処分する前に、一度価値を確かめてみませんか。",
  },
  {
    number: "03",
    title: ["生前整理や", "身の回りの整理に"],
    text: "これからの暮らしを考え、少しずつ持ち物を整理したいときに。ご自身のペースでお考えいただけます。",
  },
  {
    number: "04",
    title: ["長年集めてきた", "コレクションに"],
    text: "一つひとつに思い出のあるコレクション。手放すことを決める前に、まずはどのようなものを集めてこられたのか、お聞かせください。",
  },
];

export function ScenesSection() {
  return (
    <section
      id="scenes"
      className="
        [--py:72]
        md:[--py:104]
        w-full bg-white
        py-[calc(var(--py)*var(--space-unit))]
      "
    >
      <div
        className="
          [--px:20]
          md:[--px:50]
          mx-auto w-full max-w-[1280px]
          px-[calc(var(--px)*var(--space-unit))]
        "
      >
        {/* 見出し */}
        <FadeIn className="flex flex-col">
          <SectionLabel>When to Contact Us</SectionLabel>
          <h2
            className="
              [--fs:24] [--top:12]
              md:[--fs:38] md:[--top:20]
              mt-[calc(var(--top)*var(--space-unit))]
              font-serif
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-medium leading-[1.5] tracking-[0.03em] text-ink
            "
          >
            <Phrases items={["こんなときに、", "私たちを", "思い出してください。"]} />
          </h2>
        </FadeIn>

        {/* 4つの場面 */}
        <ul
          className="
            [--top:32] [--gap:72]
            md:[--top:48]
            grid grid-cols-1
            mt-[calc(var(--top)*var(--space-unit))]
            border-t border-gold/50
            md:grid-cols-2 md:gap-x-[calc(var(--gap)*var(--space-unit))]
          "
        >
          {scenes.map((scene, index) => (
            <FadeIn
              key={scene.number}
              as="li"
              delay={0.08 * (index % 2)}
              className="
                [--py:28] [--w:44] [--gap:8]
                md:[--py:40] md:[--w:64] md:[--gap:16]
                grid grid-cols-[calc(var(--w)*var(--unit))_minmax(0,1fr)] items-baseline
                gap-x-[calc(var(--gap)*var(--space-unit))]
                py-[calc(var(--py)*var(--space-unit))]
                border-b border-rule
              "
            >
              <p
                aria-hidden="true"
                className="
                  [--fs:26]
                  md:[--fs:32]
                  font-numeral
                  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                  italic leading-[1.2] text-gold-dark
                "
              >
                {scene.number}
              </p>
              <div className="flex min-w-0 flex-col">
                <h3
                  className="
                    [--fs:20]
                    md:[--fs:24]
                    font-serif
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    font-medium leading-[1.6] tracking-[0.03em] text-ink
                  "
                >
                  <Phrases items={scene.title} />
                </h3>
                <p
                  className="
                    [--fs:16] [--top:10]
                    md:[--top:14]
                    mt-[calc(var(--top)*var(--space-unit))]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[1.9] tracking-[0.03em] text-copy
                  "
                >
                  <KeepTail text={scene.text} />
                </p>
              </div>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
