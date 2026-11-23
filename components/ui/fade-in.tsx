"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/*
  テキスト用フェードインアニメーション（CLAUDE.md「アニメーション」参照）
  - 見出し・本文・注釈・ボタン文言などのテキスト要素は、原則この FadeIn で包む
  - 画面内に入ったときに 1 回だけ opacity 0 → 1 でフェードインする
  - prefers-reduced-motion が有効な場合はアニメーションしない
  - as で描画するタグを指定できる（見出しは h2 など、意味のあるタグを保つ）
*/

const motionTags = {
  div: motion.div,
  p: motion.p,
  span: motion.span,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  li: motion.li,
} as const;

type FadeInTag = keyof typeof motionTags;

type FadeInProps = {
  /** 描画するタグ。デフォルトは div */
  as?: FadeInTag;
  /** アニメーション開始までの遅延（秒）。複数要素を順番に出すときに使う */
  delay?: number;
  className?: string;
  children: ReactNode;
};

export function FadeIn({ as = "div", delay = 0, className, children }: FadeInProps) {
  const reduceMotion = useReducedMotion();
  const Tag = motionTags[as];

  return (
    <Tag
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
    >
      {children}
    </Tag>
  );
}
