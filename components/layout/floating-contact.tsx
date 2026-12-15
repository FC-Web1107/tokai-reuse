"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FiMail, FiPhone } from "react-icons/fi";
import { hasLine, siteConfig } from "@/lib/site-config";
import { asset } from "@/lib/utils";

/*
  SP用の画面下部の固定ボタン（左：電話で相談 / 右：LINEで相談）
  - md未満で表示する
  - LINE の URL が未設定のあいだは、右を「メールで相談」にする（押しても動かないLINEボタンは出さない）。lib/site-config.ts
  - position: fixed / absolute は使わず、ページ末尾に置いた要素を sticky で画面下に固定する
    （ページの最後では通常の位置に収まるため、フッターを隠さない）
  - お問い合わせ欄（#contact）が画面に入っているあいだは隠す（同じ連絡先がすでに見えているため）
  - 高さは約62px。幅の狭い端末でも56px未満にはしない（指で押しやすい大きさを保つ）
  - iPhone の画面下の余白（セーフエリア）ぶん、下に余白を足す
  - ヘッダーのメニュー（z-50）より下の重なり順（z-40）
*/

const buttonClass = `
  [--h:62] [--gap:8] [--fs:16]
  flex items-center justify-center
  h-[calc(var(--h)*var(--space-unit))] min-h-[56px]
  gap-[calc(var(--gap)*var(--space-unit))]
  text-[max(min(calc(var(--fs-min)*1px),calc(var(--fs)*1px)),calc(var(--fs)*var(--unit)))]
  font-medium leading-[1.4] tracking-[0.06em] text-white
`;

const iconClass = `
  [--w:20] [--h:20]
  shrink-0
  w-[calc(var(--w)*var(--unit))]
  h-[calc(var(--h)*var(--unit))]
`;

export function FloatingContact() {
  const [isContactVisible, setIsContactVisible] = useState(false);

  // お問い合わせ欄が画面に入っているかを監視する
  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsContactVisible(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(contact);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden={isContactVisible}
      className={`
        sticky bottom-0 z-40
        grid grid-cols-2
        pb-[env(safe-area-inset-bottom)]
        border-t border-white/20
        bg-navy
        transition duration-300
        md:hidden
        ${isContactVisible ? "pointer-events-none translate-y-full opacity-0" : ""}
      `}
    >
      <a href={siteConfig.phoneHref} tabIndex={isContactVisible ? -1 : undefined} className={`${buttonClass} bg-navy`}>
        <FiPhone aria-hidden="true" className={iconClass} />
        電話で相談
      </a>
      {hasLine ? (
        <a
          href={siteConfig.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isContactVisible ? -1 : undefined}
          className={`${buttonClass} bg-[#06a94d]`}
        >
          <Image
            src={asset("/common/line-icon-white.svg")}
            alt=""
            width={40}
            height={40}
            unoptimized
            className="
              [--w:26] [--h:26]
              shrink-0
              w-[calc(var(--w)*var(--unit))]
              h-[calc(var(--h)*var(--unit))]
            "
          />
          LINEで相談
        </a>
      ) : (
        <a
          href={siteConfig.mailHref}
          tabIndex={isContactVisible ? -1 : undefined}
          className={`${buttonClass} bg-[#8a6f3c]`}
        >
          <FiMail aria-hidden="true" className={iconClass} />
          メールで相談
        </a>
      )}
    </div>
  );
}
