import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, Phrases } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";
import { asset } from "@/lib/utils";

/*
  取扱品目（FIND YOUR ITEMS）
  - 6つの品目を一覧で表示する（PC：3列×2段 / タブレット：2列×3段 / SP：1列）
    以前は横スライダーだったが、すべての品目が最初から見えるよう一覧にした
  - 同じ段のカードは高さをそろえる（grid の既定の stretch ＋ カード内を flex で伸ばす）
  - カード画像は仮画像（IMG-02〜07・AI生成）。正式写真を受領したら public/main/items/ の同名ファイルを差し替える
  - imageClass：写真ごとの拡大・位置の調整。貴金属・ジュエリーは被写体が小さいため、指輪を中心に拡大している
  - 一覧の下に、注意事項（内容ごとに箇条書き）と「載っていないお品物」の相談ボタンを置く
*/

type Item = {
  id: string;
  label: string;
  title: string;
  tags: string[];
  text: string;
  image: string;
  alt: string;
  imageClass?: string;
};

const items: Item[] = [
  {
    id: "jewelry",
    label: "01 / Jewelry",
    title: "貴金属・ジュエリー",
    tags: [],
    text: "金・プラチナ・指輪・ネックレスなど。片方だけのピアスや、切れたアクセサリーもご相談ください。",
    // TODO: 仮画像（IMG-02〜07・AI生成）。正式写真に差し替える
    image: "/main/items/items-jewelry.webp",
    alt: "指輪とネックレスのイメージ写真",
    // 指輪とネックレスが見えるよう、指輪の位置を基点に135%へ拡大
    imageClass: "origin-[58%_52%] scale-[1.35]",
  },
  {
    id: "watches",
    label: "02 / Watches",
    title: "時計",
    tags: ["ロレックス", "オメガ", "カルティエ", "ほか"],
    text: "腕時計・機械式時計など。動かないものや、箱・保証書がないものもご相談ください。掲載以外のブランドも拝見します。",
    image: "/main/items/items-watches.webp",
    alt: "腕時計のイメージ写真",
  },
  {
    id: "brand-goods",
    label: "03 / Brand Goods",
    title: "ブランド品",
    tags: ["ルイ・ヴィトン", "シャネル", "エルメス", "ほか"],
    text: "バッグ・財布・革小物・アクセサリーなど。長く使ったものや、傷・汚れが気になるものもご相談ください。",
    image: "/main/items/items-brand-goods.webp",
    alt: "革のバッグと財布のイメージ写真",
  },
  {
    id: "art-antiques",
    label: "04 / Art & Antiques",
    title: "美術品・骨董品",
    tags: [],
    text: "絵画・茶道具・陶磁器・掛軸など。作者や年代が不明なものや、ご家族から受け継いだお品物もご相談ください。",
    image: "/main/items/items-art-antiques.webp",
    alt: "花瓶と漆器のイメージ写真",
  },
  {
    id: "hobbies",
    label: "05 / Hobbies",
    title: "趣味・コレクション",
    tags: [],
    text: "御在位記念金貨・記念硬貨・切手・ミニカー・鉄道模型・フィギュア・カメラなど。大切に集めたコレクションも、まとめてご相談いただけます。",
    image: "/main/items/items-collection.webp",
    alt: "フィルムカメラと古銭のイメージ写真",
  },
  {
    id: "home-living",
    label: "06 / Home & Living",
    title: "食器・家電・雑貨",
    tags: [],
    text: "カップ・皿・陶磁器、炊飯器・コーヒーメーカー・電気ケトル、照明など。小型家具もご相談ください。家電は原則製造5年以内が対象です。",
    image: "/main/items/items-household.webp",
    alt: "食器と小さなテーブルのイメージ写真",
  },
];

// 注意事項（内容ごとに1項目）
const notes = [
  "掲載画像は取扱品目を伝えるイメージです。実際の買取実績・在庫ではありません。",
  "お品物の種類・状態・需要等によって、買取できない場合があります。",
  "家電は、原則として製造5年以内のものが対象です。",
  "小型家具は、状態と搬出条件を確認します。",
  "大型品は、専門業者をご案内できる場合があります。",
  "お酒は取り扱っておりません。",
];

export function ItemsSection() {
  return (
    <section
      id="items"
      className="
        [--py:72]
        md:[--py:104]
        w-full bg-navy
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
        <div
          className="
            [--gap:20] [--w:440]
            md:[--gap:48]
            grid grid-cols-1
            gap-[calc(var(--gap)*var(--space-unit))]
            lg:grid-cols-[minmax(0,1fr)_calc(var(--w)*var(--unit))] lg:items-end
          "
        >
          <FadeIn className="flex min-w-0 flex-col">
            <SectionLabel tone="goldOnDark">Find Your Items</SectionLabel>
            <h2
              className="
                [--fs:23] [--top:12]
                md:[--fs:40] md:[--top:20]
                mt-[calc(var(--top)*var(--space-unit))]
                font-serif
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-medium leading-[1.5] tracking-[0.02em] text-white
              "
            >
              <span className="block">
                <Phrases items={["暮らしの中の", "身近なものから、"]} />
              </span>
              <span className="block">
                <Phrases items={["大切に受け継いだ", "お品物まで。"]} />
              </span>
            </h2>
          </FadeIn>
          <FadeIn
            as="p"
            delay={0.15}
            className="
              [--fs:16]
              min-w-0
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.9] tracking-[0.03em] text-white/85
            "
          >
            <KeepTail text="掲載されていないお品物や、名前が分からないものもご相談いただけます。まずは、どのようなお品物をお持ちかお聞かせください。" />
          </FadeIn>
        </div>

        {/* 品目カード（一覧） */}
        <ul
          className="
            [--top:32] [--gap:20]
            md:[--top:48] md:[--gap:24]
            grid grid-cols-1
            mt-[calc(var(--top)*var(--space-unit))]
            gap-[calc(var(--gap)*var(--space-unit))]
            md:grid-cols-2
            lg:grid-cols-3
          "
        >
          {items.map((item, index) => (
            <li key={item.id} className="flex min-w-0">
              <article className="flex w-full flex-col bg-white">
                {/* カード画像（4:3。枠からはみ出す分は切り取る） */}
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={asset(item.image)}
                    alt={item.alt}
                    width={960}
                    height={717}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className={`h-full w-full object-cover ${item.imageClass ?? ""}`}
                  />
                </div>

                {/* カード本文 */}
                <FadeIn
                  delay={0.06 * (index % 3)}
                  className="
                    [--px:22] [--top:24] [--bottom:28] [--gap:14]
                    md:[--px:30] md:[--top:28] md:[--bottom:32] md:[--gap:16]
                    flex flex-1 flex-col
                    gap-[calc(var(--gap)*var(--space-unit))]
                    px-[calc(var(--px)*var(--space-unit))]
                    pt-[calc(var(--top)*var(--space-unit))]
                    pb-[calc(var(--bottom)*var(--space-unit))]
                  "
                >
                  <div className="flex flex-col">
                    <p
                      className="
                        [--fs:12]
                        md:[--fs:13]
                        font-numeral
                        text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                        font-medium uppercase leading-[1.5] tracking-[0.12em] text-gold-dark
                      "
                    >
                      {item.label}
                    </p>
                    <h3
                      className="
                        [--fs:21] [--top:10]
                        md:[--fs:24] md:[--top:12]
                        mt-[calc(var(--top)*var(--space-unit))]
                        font-serif
                        text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                        font-medium leading-[1.5] tracking-[0.03em] text-ink
                      "
                    >
                      {item.title}
                    </h3>
                  </div>

                  {item.tags.length > 0 && (
                    <ul
                      className="
                        [--gap:6]
                        flex flex-wrap
                        gap-[calc(var(--gap)*var(--space-unit))]
                      "
                    >
                      {item.tags.map((tag) => (
                        <li
                          key={tag}
                          className="
                            [--px:9] [--py:4] [--fs:13]
                            px-[calc(var(--px)*var(--space-unit))]
                            py-[calc(var(--py)*var(--space-unit))]
                            bg-beige
                            text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                            leading-[1.5] tracking-[0.04em] text-ink
                          "
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}

                  <p
                    className="
                      [--fs:16]
                      text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                      leading-[1.85] tracking-[0.03em] text-copy
                    "
                  >
                    <KeepTail text={item.text} />
                  </p>
                </FadeIn>
              </article>
            </li>
          ))}
        </ul>

        {/* 注意事項 */}
        <FadeIn
          className="
            [--top:32]
            md:[--top:40]
            mt-[calc(var(--top)*var(--space-unit))]
          "
        >
          <h3
            className="
              [--fs:14]
              md:[--fs:15]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-medium leading-[1.6] tracking-[0.06em] text-white/90
            "
          >
            ご相談の前にご確認ください
          </h3>
          <ul
            className="
              [--top:12] [--gap:6]
              md:[--gap:8]
              grid grid-cols-1
              mt-[calc(var(--top)*var(--space-unit))]
              gap-x-[calc(var(--gap)*4*var(--space-unit))] gap-y-[calc(var(--gap)*var(--space-unit))]
              lg:grid-cols-2
            "
          >
            {notes.map((note) => (
              <li
                key={note}
                className="
                  [--fs:13] [--gap:8]
                  md:[--fs:14]
                  flex items-baseline
                  gap-[calc(var(--gap)*var(--space-unit))]
                  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                  leading-[1.8] tracking-[0.02em] text-white/75
                "
              >
                <span aria-hidden="true" className="shrink-0 text-gold">
                  ―
                </span>
                <span className="min-w-0">
                  <KeepTail text={note} />
                </span>
              </li>
            ))}
          </ul>
        </FadeIn>

        {/* 載っていないお品物の相談 */}
        <FadeIn
          className="
            [--top:40] [--px:22] [--py:32] [--gap:24]
            md:[--top:56] md:[--px:48] md:[--py:44] md:[--gap:48]
            flex flex-col
            mt-[calc(var(--top)*var(--space-unit))]
            gap-[calc(var(--gap)*var(--space-unit))]
            px-[calc(var(--px)*var(--space-unit))]
            py-[calc(var(--py)*var(--space-unit))]
            border border-gold/60
            lg:flex-row lg:items-center lg:justify-between
          "
        >
          <div className="flex min-w-0 flex-col">
            <h3
              className="
                [--fs:20]
                md:[--fs:26]
                font-serif
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-medium leading-[1.6] tracking-[0.03em] text-white
              "
            >
              <Phrases items={["ここに載っていない", "お品物も、", "ご相談ください。"]} />
            </h3>
            <p
              className="
                [--fs:16] [--top:12] [--w:600]
                md:[--top:14]
                mt-[calc(var(--top)*var(--space-unit))]
                max-w-[calc(var(--w)*var(--unit))]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.9] tracking-[0.03em] text-white/85
              "
            >
              <KeepTail text="名前や使い方が分からないもの、古くて価値があるか分からないものも、まずは分かる範囲でお聞かせください。" />
            </p>
          </div>
          <div className="shrink-0">
            <ButtonLink href="#contact" variant="gold" className="w-full [--px:12] md:[--px:26] lg:w-auto">
              {/* ボタンは inline-flex のため、語句を1つの span にまとめて折り返す */}
              <span>
                <Phrases items={["この品物が", "査定できるか", "相談する"]} />
              </span>
            </ButtonLink>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
