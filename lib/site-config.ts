/*
  サイト共通の連絡先・外部リンクの設定
  - 電話・メール・LINE・Instagram のリンク先は、このファイルだけで管理する
  - LINE と Instagram は、URL が空のあいだはボタンやリンクを表示しない（押しても動かないボタンを出さないため）
    URL を入れると、ファーストビュー・お問い合わせ・画面下の固定ボタン・案内文が自動で切り替わる
*/

// 公式LINEの友だち追加URL（メインのお問い合わせ先）
const LINE_URL: string = "https://line.me/R/ti/p/%40976cwlca";
// TODO: InstagramのプロフィールURL（例：https://www.instagram.com/アカウント名/）。受領したら設定する
const INSTAGRAM_URL: string = "";
// Instagram連携APIのURL（コラム欄に投稿を表示する。取得できないときはサイト内の写真を表示）
const INSTAGRAM_API_URL: string = "https://admin.five-cluv.co.jp/api/external/instagram/bc46869f-be06-476d-8a6a-887b5ec1ea39";

const PHONE_NUMBER = "0586-50-2840";
const MAIL_ADDRESS = "info@tokai-reuse.jp";

export const siteConfig = {
  name: "東海プレミアムリユース",
  // 本番ドメイン（public/.htaccess・sitemap.xml と同じ）。canonical と OGP に使う
  siteUrl: "https://www.tokai-reuse.jp",
  phoneNumber: PHONE_NUMBER,
  phoneHref: `tel:${PHONE_NUMBER.replace(/-/g, "")}`,
  mailAddress: MAIL_ADDRESS,
  mailHref: `mailto:${MAIL_ADDRESS}?subject=${encodeURIComponent("出張買取のご相談")}`,
  // TODO: 受付時間はクライアント確認用の文案。確定したら差し替える
  receptionHours: "9:00〜18:00",
  lineUrl: LINE_URL,
  instagramUrl: INSTAGRAM_URL,
  instagramApiUrl: INSTAGRAM_API_URL,
};

/** 公式LINEのURLが設定されているか */
export const hasLine = siteConfig.lineUrl !== "";

/** InstagramのプロフィールURLが設定されているか */
export const hasInstagram = siteConfig.instagramUrl !== "";

/** 案内文に使う問い合わせ方法（LINEのURLを設定すると「電話・LINE・メール」になる） */
export const contactMethodsLabel = hasLine ? "電話・LINE・メール" : "電話・メール";
