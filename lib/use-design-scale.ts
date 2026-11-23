"use client";

import * as React from "react";

/*
  デザイン基準幅とスケール率。CLAUDE.md のスケール方式（globals.css の --base / --unit / --space-unit）と揃える。
  - md 未満（〜767px）: SP デザイン 390px 基準
  - md 以上（768px〜）: PC デザイン 1280px 基準
*/
const SP_BASE = 390;
const PC_BASE = 1280;
const MD_BREAKPOINT = 768;
/** 余白の下限率。globals.css の --space-min と揃える */
const SPACE_MIN = 0.75;

type DesignScale = {
  /** md 以上（PC デザイン基準）かどうか */
  isPc: boolean;
  /** 幅・高さ用の縮小率（0〜1）。className 側の var(--unit) と同じ */
  scale: number;
  /** 余白用の縮小率（SPACE_MIN〜1）。className 側の var(--space-unit) と同じ */
  spaceScale: number;
};

function readDesignScale(): DesignScale {
  if (typeof window === "undefined") {
    return { isPc: true, scale: 1, spaceScale: 1 };
  }

  const width = window.innerWidth;
  const isPc = width >= MD_BREAKPOINT;
  const base = isPc ? PC_BASE : SP_BASE;
  const scale = Math.min(width / base, 1);

  return { isPc, scale, spaceScale: Math.max(scale, SPACE_MIN) };
}

export function useDesignScale() {
  const [designScale, setDesignScale] = React.useState<DesignScale>({
    isPc: true,
    scale: 1,
    spaceScale: 1,
  });

  React.useEffect(() => {
    const updateScale = () => {
      setDesignScale(readDesignScale());
    };

    updateScale();
    window.addEventListener("resize", updateScale);

    return () => {
      window.removeEventListener("resize", updateScale);
    };
  }, []);

  return designScale;
}

/**
 * Figma 上の px 値（幅・高さ用）を、現在の画面幅に合わせて等比縮小した px として返す。
 * Swiper の slide 幅など、CSS ではなく JS に px を渡すライブラリで使う。
 *
 * @param spValue SP デザイン（390px 基準）での px 値
 * @param pcValue PC デザイン（1280px 基準）での px 値。省略時は spValue と同じ
 *
 * @example
 * const slideWidth = useDesignPx(280, 400);
 */
export function useDesignPx(spValue: number, pcValue: number = spValue) {
  const { isPc, scale } = useDesignScale();

  return React.useMemo(() => (isPc ? pcValue : spValue) * scale, [isPc, scale, spValue, pcValue]);
}

/**
 * Figma 上の px 値（余白用）を、下限つきで縮小した px として返す。
 * Swiper の spaceBetween など、余白に相当する値はこちらを使う。
 *
 * @example
 * const spaceBetween = useDesignSpacePx(16, 32);
 */
export function useDesignSpacePx(spValue: number, pcValue: number = spValue) {
  const { isPc, spaceScale } = useDesignScale();

  return React.useMemo(
    () => (isPc ? pcValue : spValue) * spaceScale,
    [isPc, spaceScale, spValue, pcValue],
  );
}
