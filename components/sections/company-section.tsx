import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";
import { KeepTail, PhraseText, Phrases } from "@/components/ui/phrase-text";
import { asset } from "@/lib/utils";

/*
  会社情報（屋号・所在地など）と「個人情報の取り扱いについて」
  - 元サイト（tokai-premium-reuse-original-comparison）の内容・数値をもとに実装
  - PC：左にロゴ・屋号、右に会社情報の表 / SP：縦積み（独自設計）
  - 項目名の列は、768〜1023pxで「古物商許可」などが折り返さないよう最低幅（5rem）を設ける
*/

type CompanyInfo = {
  label: string;
  lines: string[];
  href?: string;
  note?: string;
};

const companyInfo: CompanyInfo[] = [
  { label: "屋号", lines: ["東海プレミアムリユース"] },
  { label: "代表", lines: ["松本 由香里"] },
  // 郵便番号は日本郵便の郵便番号検索で確認（一宮市本町＝491-0859）
  { label: "所在地", lines: ["〒491-0859", "愛知県一宮市本町三丁目8-6-101"] },
  { label: "電話番号", lines: ["0586-50-2840"], href: "tel:0586502840" },
  { label: "メール", lines: ["info@tokai-reuse.jp"], href: "mailto:info@tokai-reuse.jp" },
  // TODO: 受付時間・定休日はクライアント確認用の文案。確定したら差し替える
  { label: "受付時間", lines: ["9:00〜18:00"] },
  { label: "定休日", lines: ["不定休"] },
  { label: "古物商許可", lines: ["愛知県公安委員会", "第542632615600号"] },
  { label: "ご利用方法", lines: ["ご予約制の出張買取"] },
  { label: "対応エリア", lines: ["愛知・岐阜・三重を中心に全国対応可"] },
];

// 途中で改行させない語（番地のような「数字-数字」と「全国対応可」）
const KEEP_TOGETHER = /(\d+(?:-\d+)+|全国対応可)/;

export function CompanySection() {
  return (
    <section
      id="company"
      className="
        [--py:72]
        md:[--py:104]
        w-full bg-cream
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
        <div
          className="
            [--gap:32]
            md:[--gap:80]
            grid grid-cols-1 items-start
            gap-[calc(var(--gap)*var(--space-unit))]
            md:grid-cols-[500fr_600fr]
          "
        >
          {/* ロゴ・屋号 */}
          <FadeIn className="flex min-w-0 flex-col items-start">
            <Image
              src={asset("/common/logo-mark.webp")}
              alt=""
              width={320}
              height={244}
              className="
                [--w:84] [--h:64]
                md:[--w:100] md:[--h:80]
                w-[calc(var(--w)*var(--unit))]
                h-[calc(var(--h)*var(--unit))]
                object-contain object-left
              "
            />
            <h2
              className="
                [--fs:22] [--top:16]
                md:[--fs:24] md:[--top:20]
                mt-[calc(var(--top)*var(--space-unit))]
                font-serif
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                font-medium leading-[1.95] text-ink
              "
            >
              東海プレミアムリユース
            </h2>
            <p
              className="
                [--fs:16] [--top:12]
                md:[--top:20]
                mt-[calc(var(--top)*var(--space-unit))]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.9] tracking-[0.03em] text-copy [word-break:auto-phrase]
              "
            >
              <Phrases items={["お品物の価値と、", "お客様の想いを大切に。", "東海3県を中心に全国対応可。"]} />
            </p>
          </FadeIn>

          {/* 会社情報 */}
          <dl className="flex min-w-0 flex-col">
            {companyInfo.map((info, index) => (
              <FadeIn
                key={info.label}
                delay={0.04 * index}
                className="
                  [--py:17] [--gap:20] [--w:95]
                  grid grid-cols-[max(calc(var(--w)*var(--unit)),5rem)_minmax(0,1fr)]
                  gap-[calc(var(--gap)*var(--space-unit))]
                  py-[calc(var(--py)*var(--space-unit))]
                  border-b border-[#d9d9cb]
                "
              >
                <dt
                  className="
                    [--fs:16]
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[1.95] text-copy
                  "
                >
                  {info.label}
                </dt>
                <dd
                  className="
                    [--fs:16]
                    min-w-0
                    text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                    leading-[1.95] text-ink
                  "
                >
                  {info.href ? (
                    <a
                      href={info.href}
                      className="break-all transition-opacity duration-300 hover:opacity-60"
                    >
                      {info.lines.join(" ")}
                    </a>
                  ) : (
                    info.lines.map((line) => (
                      <span key={line} className="block">
                        {/* 番地・「全国対応可」は途中で改行させない */}
                        {line.split(KEEP_TOGETHER).map((part, index) =>
                          index % 2 === 1 ? (
                            <span key={index} className="whitespace-nowrap">
                              {part}
                            </span>
                          ) : (
                            <PhraseText key={index} text={part} />
                          ),
                        )}
                      </span>
                    ))
                  )}
                  {info.note && (
                    <span
                      className="
                        [--fs:13] [--top:5]
                        block
                        mt-[calc(var(--top)*var(--space-unit))]
                        text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                        leading-[1.95] text-[#8b7860]
                      "
                    >
                      {info.note}
                    </span>
                  )}
                </dd>
              </FadeIn>
            ))}
          </dl>
        </div>

        {/* 個人情報の取り扱いについて */}
        <FadeIn
          className="
            [--top:40]
            md:[--top:45]
            mt-[calc(var(--top)*var(--space-unit))]
          "
        >
          <details
            id="privacy"
            className="
              [--px:20] [--py:18]
              md:[--px:25] md:[--py:20]
              px-[calc(var(--px)*var(--space-unit))]
              py-[calc(var(--py)*var(--space-unit))]
              border border-[#d9d9cb]
            "
          >
            <summary
              className="
                [--fs:16]
                cursor-pointer
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.95] text-ink
              "
            >
              個人情報の取り扱いについて
            </summary>
            <p
              className="
                [--fs:16] [--top:15]
                mt-[calc(var(--top)*var(--space-unit))]
                text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
                leading-[1.9] tracking-[0.03em] text-copy
              "
            >
              <KeepTail text="お問い合わせでお預かりする個人情報は、ご相談への回答、予約・取引への対応、法令に基づく記録のために利用し、適切に管理します。法令に基づく場合等を除き、ご本人の同意なく第三者へ提供しません。個人情報に関するお問い合わせは、上記の連絡先へお願いいたします。" />
            </p>
          </details>
        </FadeIn>
      </div>
    </section>
  );
}
