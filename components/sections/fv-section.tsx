import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, Phrases } from "@/components/ui/phrase-text";
import { hasLine, siteConfig } from "@/lib/site-config";
import { asset } from "@/lib/utils";

/*
  ファーストビュー
  - 背景写真は仮画像（IMG-01・AI生成）。濃紺のグラデーションを重ねている
    TODO: 仮画像（IMG-01）。正式な写真を受領したら public/main/fv/main-visual.webp を差し替える
  - 背景写真のパスは asset() を通す（サブディレクトリ配信でも表示されるようにするため。CSSの url() に直接書かない）
    写真 → グラデーション → 文字 の順に、Gridの同一セルへ重ねている
  - 冒頭の1画面で「何の店か（一宮市の出張買取）」「電話番号と受付時間」「安心材料（古物商許可・無理な買取をしない・費用）」がわかるようにする
  - ボタンは「LINE」（メインのお問い合わせ先）と「電話」。LINEのURLが未設定のあいだは「電話」と「メール」にする（lib/site-config.ts）
  - 下部の帯（安心材料の3点）もこのセクションに含める
*/

// text は改行してよい区切りごとの配列（画面幅が狭いときは区切りの位置で折り返す）
const trustPoints = [
  { label: "古物商許可", text: ["愛知県公安委員会 ", "第542632615600号"] },
  { label: "お約束", text: ["無理な買取や、", "売却の勧誘はいたしません"] },
  // TODO: 費用はクライアント確認用の文案。確定したら差し替える
  { label: "費用", text: ["出張費・査定料・", "キャンセル料 無料"] },
];

const leadTextClass = `
  [--fs:16]
  md:[--fs:17]
  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
  leading-[1.9] tracking-[0.04em] text-white/90
`;

export function FvSection() {
  return (
    <section className="w-full bg-navy">
      {/* メインビジュアル（背景写真＋グラデーション＋文字） */}
      <div
        style={{ backgroundImage: `url('${asset("/main/fv/main-visual.webp")}')` }}
        className="
          grid w-full
          bg-navy bg-cover bg-[position:62%_center]
          md:bg-center
        "
      >
        {/* 文字を読みやすくする濃紺のグラデーション */}
        <div
          aria-hidden="true"
          className="
            col-start-1 row-start-1
            bg-[linear-gradient(180deg,rgba(24,37,54,0.84)_0%,rgba(24,37,54,0.92)_100%)]
            md:bg-[linear-gradient(90deg,rgba(24,37,54,1)_0%,rgba(24,37,54,0.96)_38%,rgba(24,37,54,0.55)_64%,rgba(24,37,54,0.38)_100%)]
          "
        />

        <div
          className="
            [--px:20] [--top:56] [--bottom:56]
            md:[--px:50] md:[--top:92] md:[--bottom:88]
            z-[1] col-start-1 row-start-1
            mx-auto flex w-full max-w-[1280px] flex-col items-start
            px-[calc(var(--px)*var(--space-unit))]
            pt-[calc(var(--top)*var(--space-unit))]
            pb-[calc(var(--bottom)*var(--space-unit))]
          "
        >
          {/* サービス内容（どこの・何の店か） */}
          <FadeIn
            as="p"
            className="
              [--fs:14]
              md:[--fs:16]
              flex flex-col
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-medium leading-[1.8] tracking-[0.1em] text-white/90
            "
          >
            <span>
              <Phrases items={["愛知県一宮市を拠点に、", "愛知・岐阜・三重へ。"]} />
            </span>
            <span className="text-gold-light">ご予約制の出張買取</span>
          </FadeIn>

          {/* キャッチコピー */}
          <FadeIn
            as="h1"
            delay={0.15}
            className="
              [--fs:34] [--top:20]
              md:[--fs:60] md:[--top:28]
              mt-[calc(var(--top)*var(--space-unit))]
              font-serif
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              font-medium leading-[1.5] tracking-[0.02em] text-white
              md:leading-[1.45]
            "
          >
            <span className="block">大切なお品物に、</span>
            <span
              className="
                [--left:36]
                md:[--left:46]
                block
                ml-[calc(var(--left)*var(--unit))]
              "
            >
              ふさわしい価値を。
            </span>
          </FadeIn>

          {/* リード文（PCは文字サイズが固定のため、幅も画面に合わせて縮めず、1行目が途中で折り返さない幅にする） */}
          <div
            className="
              [--top:24] [--gap:14] [--w:350]
              md:[--top:32] md:[--gap:16]
              flex w-full max-w-[calc(var(--w)*var(--unit))] flex-col md:max-w-[34rem]
              mt-[calc(var(--top)*var(--space-unit))]
              gap-[calc(var(--gap)*var(--space-unit))]
            "
          >
            <FadeIn as="p" delay={0.3} className={leadTextClass}>
              <Phrases
                items={["「これも、買い取ってもらえるのかな？」", "そう思ったときは、", "どうぞお気軽にご相談ください。"]}
              />
            </FadeIn>
            <FadeIn as="p" delay={0.35} className={leadTextClass}>
              <KeepTail text="長く愛用された時計も、ご家族から受け継いだアクセサリーも。ご自宅へ伺い、一点ずつ丁寧に拝見します。" />
            </FadeIn>
          </div>

          {/* ボタン（電話・LINE。LINEが未設定のあいだは電話・メール） */}
          <FadeIn
            delay={0.45}
            className="
              [--top:28] [--gap:12]
              md:[--top:36] md:[--gap:16]
              flex w-full flex-col
              mt-[calc(var(--top)*var(--space-unit))]
              gap-[calc(var(--gap)*var(--space-unit))]
              sm:w-auto sm:flex-row
            "
          >
            {/* LINE がメインのお問い合わせ先。URLが未設定のあいだは電話とメールにする */}
            {hasLine ? (
              <>
                <ButtonLink href={siteConfig.lineUrl} variant="gold">
                  LINEで相談する
                </ButtonLink>
                <ButtonLink href={siteConfig.phoneHref} variant="outlineLight">
                  電話で相談する
                </ButtonLink>
              </>
            ) : (
              <>
                <ButtonLink href={siteConfig.phoneHref} variant="gold">
                  電話で相談する
                </ButtonLink>
                <ButtonLink href={siteConfig.mailHref} variant="outlineLight">
                  メールで相談する
                </ButtonLink>
              </>
            )}
          </FadeIn>

          {/* ボタン下のテキストリンク */}
          <FadeIn
            as="p"
            delay={0.5}
            className="
              [--fs:14] [--top:16]
              md:[--fs:15] md:[--top:18]
              mt-[calc(var(--top)*var(--space-unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.7] tracking-[0.04em] text-white/90
            "
          >
            {hasLine ? (
              <a
                href={siteConfig.mailHref}
                className="underline underline-offset-4 transition-opacity duration-300 hover:opacity-70"
              >
                メールでのご相談はこちら
              </a>
            ) : (
              <Link
                href="#contact"
                className="underline underline-offset-4 transition-opacity duration-300 hover:opacity-70"
              >
                ご相談方法を詳しく見る
              </Link>
            )}
          </FadeIn>

          {/* 電話番号・受付時間 */}
          <FadeIn
            as="p"
            delay={0.55}
            className="
              [--fs:14] [--top:20]
              md:[--fs:15] md:[--top:24]
              mt-[calc(var(--top)*var(--space-unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.7] tracking-[0.04em] text-white/90
            "
          >
            <span className="inline-block">お電話でのご相談：</span>
            <a
              href={siteConfig.phoneHref}
              className="
                [--fs:24]
                md:[--fs:26]
                inline-block
                font-serif
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-medium tracking-[0.06em] text-white
              "
            >
              {siteConfig.phoneNumber}
            </a>
            <span className="inline-block">（受付時間 {siteConfig.receptionHours}）</span>
          </FadeIn>

          {/* 注記 */}
          <FadeIn
            as="p"
            delay={0.6}
            className="
              [--fs:13] [--top:14]
              md:[--top:16]
              mt-[calc(var(--top)*var(--space-unit))]
              text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
              leading-[1.8] tracking-[0.03em] text-white/75
            "
          >
            <Phrases items={["査定担当：松本 祐輝 ／ ", "売れるか分からないお品物も、", "ご相談ください。"]} />
          </FadeIn>
        </div>
      </div>

      {/* 下部の帯（安心材料） */}
      <ul
        className="
          [--px:20] [--py:24] [--gap:16]
          md:[--px:50] md:[--py:28] lg:[--gap:0]
          mx-auto grid w-full max-w-[1280px] grid-cols-1
          gap-[calc(var(--gap)*var(--space-unit))]
          px-[calc(var(--px)*var(--space-unit))]
          py-[calc(var(--py)*var(--space-unit))]
          lg:grid-cols-3
        "
      >
        {trustPoints.map((point, index) => (
          <FadeIn
            key={point.label}
            as="li"
            delay={0.1 * index}
            className="
              [--px:28] [--gap:4]
              flex flex-col
              gap-[calc(var(--gap)*var(--space-unit))]
              lg:px-[calc(var(--px)*var(--space-unit))]
              lg:first:pl-0
              lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-white/20
            "
          >
            <span
              className="
                [--fs:13]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-medium leading-[1.6] tracking-[0.08em] text-gold-light
              "
            >
              {point.label}
            </span>
            <span
              className="
                [--fs:16]
                md:[--fs:17]
                font-serif
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-medium leading-[1.6] tracking-[0.04em] text-white
              "
            >
              <Phrases items={point.text} />
            </span>
          </FadeIn>
        ))}
      </ul>
    </section>
  );
}
