"use client";

import Image from "next/image";
import { useState } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, Phrases } from "@/components/ui/phrase-text";
import { SectionLabel } from "@/components/ui/section-label";
import { useDesignSpacePx } from "@/lib/use-design-scale";
import { asset } from "@/lib/utils";

/*
  取扱品目（FIND YOUR ITEMS）
  - カードをスライダーで表示（PC：3枚表示 / 768〜1023px：2枚表示 / SP：1枚を中央に置き、前後のカードを左右に少し見せる）
  - ドット・前後ボタンはデザインに合わせて独自に描画し、Swiper を操作する
  - カード画像は仮画像（IMG-02〜07・AI生成）。正式写真を受領したら public/main/items/ の同名ファイルを差し替える
*/

type Item = {
  id: string;
  label: string;
  title: string;
  tags: string[];
  text: string;
  image: string;
  alt: string;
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

type SliderState = {
  snapIndex: number;
  snapCount: number;
  isBeginning: boolean;
  isEnd: boolean;
};

function readSliderState(swiper: SwiperInstance): SliderState {
  return {
    snapIndex: swiper.snapIndex,
    snapCount: swiper.snapGrid.length,
    isBeginning: swiper.isBeginning,
    isEnd: swiper.isEnd,
  };
}

export function ItemsSection() {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [sliderState, setSliderState] = useState<SliderState>({
    snapIndex: 0,
    snapCount: items.length,
    isBeginning: true,
    isEnd: false,
  });
  const spaceBetween = useDesignSpacePx(16, 22);

  const syncSliderState = (instance: SwiperInstance) => {
    setSliderState(readSliderState(instance));
  };

  return (
    <section
      id="items"
      className="
        [--top:64] [--bottom:64]
        md:[--top:80] md:[--bottom:90]
        w-full bg-navy
        pt-[calc(var(--top)*var(--space-unit))]
        pb-[calc(var(--bottom)*var(--space-unit))]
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
            [--gap:16]
            md:[--gap:40]
            flex flex-col
            gap-[calc(var(--gap)*var(--space-unit))]
            md:flex-row md:items-end md:justify-between
          "
        >
          <FadeIn className="flex flex-col">
            <SectionLabel tone="goldOnDark">Find Your Items</SectionLabel>
            <h2
              className="
                [--fs:26] [--top:12]
                md:[--fs:40] md:[--top:22]
                mt-[calc(var(--top)*var(--space-unit))]
                font-serif text-balance [word-break:auto-phrase]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-normal leading-[1.5] tracking-[0.02em] text-white
              "
            >
              <Phrases items={["身近なものから、", "大切な資産まで。"]} />
            </h2>
          </FadeIn>
          <FadeIn
            as="p"
            delay={0.15}
            className="
              [--fs:14] [--w:350]
              md:[--fs:13] md:[--w:345]
              w-full max-w-[calc(var(--w)*var(--unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[2] tracking-[0.02em] text-white/75
            "
          >
            <Phrases
              items={["掲載のない品物も、", "名前がわからないものも。", "幅広いジャンルの査定を", "ご相談いただけます。"]}
            />
          </FadeIn>
        </div>

        {/* 品目カード（スライダー）。SPは画面幅いっぱいに広げ、表示中のカードを中央に置いて左右に前後のカードを見せる */}
        <div
          className="
            [--top:28] [--left:-20] [--right:-20]
            md:[--top:38] md:[--left:0] md:[--right:0]
            mt-[calc(var(--top)*var(--space-unit))]
            ml-[calc(var(--left)*var(--space-unit))]
            mr-[calc(var(--right)*var(--space-unit))]
          "
        >
          <Swiper
            slidesPerView="auto"
            centeredSlides
            spaceBetween={spaceBetween}
            breakpoints={{
              768: { slidesPerView: 2, centeredSlides: false },
              1024: { slidesPerView: 3, centeredSlides: false },
            }}
            onSwiper={(instance) => {
              setSwiper(instance);
              syncSliderState(instance);
            }}
            onSlideChange={syncSliderState}
            onBreakpoint={syncSliderState}
            onResize={syncSliderState}
            className="
              [--w:302]
              w-full
              [&_.swiper-slide]:h-auto
              [&_.swiper-slide]:w-[calc(var(--w)*var(--unit))]
            "
          >
            {items.map((item) => (
              <SwiperSlide key={item.id}>
                <article className="flex h-full flex-col bg-white">
                  {/* カード画像 */}
                  <Image
                    src={asset(item.image)}
                    alt={item.alt}
                    width={960}
                    height={717}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 90vw"
                    className="aspect-[4/3] h-auto w-full object-cover"
                  />

                  {/* カード本文 */}
                  <div
                    className="
                      [--px:20] [--top:22] [--bottom:28] [--gap:14]
                      md:[--px:25] md:[--top:26] md:[--bottom:32] md:[--gap:16]
                      flex flex-1 flex-col
                      gap-[calc(var(--gap)*var(--space-unit))]
                      px-[calc(var(--px)*var(--space-unit))]
                      pt-[calc(var(--top)*var(--space-unit))]
                      pb-[calc(var(--bottom)*var(--space-unit))]
                    "
                  >
                    <FadeIn className="flex flex-col">
                      <p
                        className="
                          [--fs:11]
                          text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                          uppercase leading-[1.5] tracking-[0.1em] text-gold-dark
                        "
                      >
                        {item.label}
                      </p>
                      <h3
                        className="
                          [--fs:20] [--top:14]
                          md:[--fs:22] md:[--top:18]
                          mt-[calc(var(--top)*var(--space-unit))]
                          font-serif text-balance [word-break:auto-phrase]
                          text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                          font-normal leading-[1.5] tracking-[0.02em] text-ink
                        "
                      >
                        {item.title}
                      </h3>
                    </FadeIn>

                    {item.tags.length > 0 && (
                      <ul
                        className="
                          [--gap:5]
                          flex flex-wrap
                          gap-[calc(var(--gap)*var(--space-unit))]
                        "
                      >
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="
                              [--px:8] [--py:5] [--fs:10.5]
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

                    <FadeIn
                      as="p"
                      delay={0.1}
                      className="
                        [--fs:13]
                        md:[--fs:12]
                        text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                        leading-[2.05] tracking-[0.02em] text-copy
                      "
                    >
                      <KeepTail text={item.text} />
                    </FadeIn>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* スライダー操作（ドット・前後ボタン） */}
        <div
          className="
            [--top:22]
            md:[--top:25]
            flex items-center justify-between
            mt-[calc(var(--top)*var(--space-unit))]
          "
        >
          <div
            className="
              [--gap:9]
              flex items-center
              gap-[calc(var(--gap)*var(--space-unit))]
            "
          >
            {Array.from({ length: sliderState.snapCount }, (_, index) => {
              const isActive = index === sliderState.snapIndex;

              return (
                <button
                  key={index}
                  type="button"
                  aria-label={`${index + 1}番目の位置へ移動`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => swiper?.slideTo(index)}
                  className={`
                    [--w:8] [--h:8]
                    w-[calc(var(--w)*var(--unit))]
                    h-[calc(var(--h)*var(--unit))]
                    rounded-full border border-gold
                    transition-colors duration-300
                    ${isActive ? "bg-gold" : "bg-transparent hover:bg-gold/40"}
                  `}
                />
              );
            })}
          </div>

          <div
            className="
              [--gap:8]
              flex items-center
              gap-[calc(var(--gap)*var(--space-unit))]
            "
          >
            <SliderArrowButton
              direction="prev"
              disabled={sliderState.isBeginning}
              onClick={() => swiper?.slidePrev()}
            />
            <SliderArrowButton
              direction="next"
              disabled={sliderState.isEnd}
              onClick={() => swiper?.slideNext()}
            />
          </div>
        </div>

        {/* 注記 */}
        <FadeIn
          as="p"
          className="
            [--fs:11] [--top:22]
            md:[--top:25]
            mt-[calc(var(--top)*var(--space-unit))]
            text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
            leading-[2.05] tracking-[0.02em] text-white/60
          "
        >
          <KeepTail text="掲載画像は取扱品目を伝えるイメージです。実際の買取実績・在庫ではありません。品目・状態・需要等によって買取できない場合があります。小型家具は状態・搬出条件を確認します。大型品は専門業者をご案内できる場合があります。お酒は取り扱っておりません。" />
        </FadeIn>
      </div>
    </section>
  );
}

type SliderArrowButtonProps = {
  direction: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
};

function SliderArrowButton({ direction, disabled, onClick }: SliderArrowButtonProps) {
  const isPrev = direction === "prev";

  return (
    <button
      type="button"
      aria-label={isPrev ? "前のカードへ" : "次のカードへ"}
      disabled={disabled}
      onClick={onClick}
      className="
        [--w:43] [--h:43]
        flex items-center justify-center
        w-[calc(var(--w)*var(--unit))]
        h-[calc(var(--h)*var(--unit))]
        border border-white/80
        text-white
        transition-colors duration-300
        hover:bg-white hover:text-navy
        disabled:cursor-default disabled:border-white/20 disabled:text-white/30
        disabled:hover:bg-transparent disabled:hover:text-white/30
      "
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 8 14"
        fill="none"
        className={`
          [--w:7]
          h-auto w-[calc(var(--w)*var(--unit))]
          ${isPrev ? "rotate-180" : ""}
        `}
      >
        <path d="M1 1l6 6-6 6" stroke="currentColor" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      </svg>
    </button>
  );
}
