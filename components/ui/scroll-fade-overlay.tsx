"use client";

import {
  motion,
  transform,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/*
  スクロールに合わせて濃さが変わる重ね色（背景写真の上に置く）
  - 自分自身が画面に入ってから出るまでのスクロール量に合わせて、不透明度を変える
    入るとき：edgeOpacity → 画面中央：centerOpacity → 出るとき：edgeOpacity
  - 色・配置（Gridの同一セル重ねなど）は className で指定する
  - prefers-reduced-motion が有効な場合は reducedOpacity で固定する
    （サーバー描画時は設定が分からないため、表示後に不透明度を反映する）
*/

type ScrollFadeOverlayProps = {
  className?: string;
  /** 画面に入るとき・出るときの不透明度 */
  edgeOpacity?: number;
  /** セクションが画面中央にあるときの不透明度 */
  centerOpacity?: number;
  /** 動きを減らす設定のときに固定する不透明度 */
  reducedOpacity?: number;
};

export function ScrollFadeOverlay({
  className,
  edgeOpacity = 0.75,
  centerOpacity = 0.4,
  reducedOpacity = 0.55,
}: ScrollFadeOverlayProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const opacity = useMotionValue(edgeOpacity);

  const updateOpacity = (progress: number) => {
    const nextOpacity = reduceMotion
      ? reducedOpacity
      : transform(progress, [0, 0.5, 1], [edgeOpacity, centerOpacity, edgeOpacity]);
    opacity.set(nextOpacity);
  };

  // スクロールに合わせて更新
  useMotionValueEvent(scrollYProgress, "change", updateOpacity);

  // 表示直後・設定が変わったときに現在の位置で反映
  useEffect(() => {
    updateOpacity(scrollYProgress.get());
  });

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
      style={{ opacity }}
    />
  );
}
