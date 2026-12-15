import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config = {
  darkMode: ["class"],
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    extend: {
      fontFamily: {
        // app/layout.tsx で next/font/google から読み込んだフォント変数を割り当てる
        sans: [
          "var(--font-noto-sans-jp)",
          "Hiragino Sans",
          "Hiragino Kaku Gothic ProN",
          "Yu Gothic",
          "sans-serif",
        ],
        // 見出し用の明朝体
        serif: [
          "var(--font-noto-serif-jp)",
          "Hiragino Mincho ProN",
          "Yu Mincho",
          "serif",
        ],
        // 番号・「Q」などの欧文数字用
        numeral: ["var(--font-cormorant-garamond)", "var(--font-noto-serif-jp)", "serif"],
      },
      colors: {
        /*
          案件カラー（デザイン画像からの推定値。Figma受領後に差し替える）
          - navy       : 濃紺の背景（FV・取扱品目など）
          - navy-light : 濃紺のボタン
          - ink        : 見出し・強調テキスト
          - copy       : 本文（読みやすさのため、濃いグレーにしている）
          - subcopy    : 補足文章・注記
          - gold       : ボタン・装飾のゴールド
          - gold-dark  : 明るい背景上のゴールド文字（小さい文字でも読めるよう、濃いゴールドにしている）
          - gold-light : 写真背景（お問い合わせ）上のゴールド文字
          - cream / beige / sand : 背景のベージュ系
          - rule       : 罫線
        */
        navy: {
          DEFAULT: "#142434",
          light: "#1d2e40",
        },
        ink: "#1f2b38",
        copy: "#30343a",
        subcopy: "#565b62",
        gold: {
          DEFAULT: "#b29b69",
          dark: "#786139",
          light: "#d9bd83",
        },
        cream: "#f7f6f1",
        beige: "#eeeadf",
        sand: "#f4f1ea",
        rule: "#dddcd7",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      // shadcn/ui 用。スケール方式の --radius とは別の --ui-radius を参照する
      borderRadius: {
        lg: "var(--ui-radius)",
        md: "calc(var(--ui-radius) - 2px)",
        sm: "calc(var(--ui-radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;

export default config;
