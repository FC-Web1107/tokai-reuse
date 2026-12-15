import { FloatingContact } from "@/components/layout/floating-contact";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AboutSection } from "@/components/sections/about-section";
import { AppraisalSection } from "@/components/sections/appraisal-section";
import { AreaSection } from "@/components/sections/area-section";
import { ColumnSection } from "@/components/sections/column-section";
import { CompanySection } from "@/components/sections/company-section";
import { ContactSection } from "@/components/sections/contact-section";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FlowSection } from "@/components/sections/flow-section";
import { FvSection } from "@/components/sections/fv-section";
import { ItemsSection } from "@/components/sections/items-section";
import { MessageSection } from "@/components/sections/message-section";
import { PolicySection } from "@/components/sections/policy-section";
import { ScenesSection } from "@/components/sections/scenes-section";

/*
  トップページ。セクションコンポーネントを順番に並べるだけにする。
  - 並び順は、出張買取を探して初めて来た人が知りたい順
    （品物 → 相談の場面 → 流れ・費用 → 安心 → エリア → 人 → 質問 → 連絡）
  - 「私たちについて」は、東海プレミアムリユースについて（about）・査定担当者の紹介（appraisal）・代表挨拶（message）の3つ
*/

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="w-full">
        <FvSection />
        <ItemsSection />
        <ScenesSection />
        <FlowSection />
        <PolicySection />
        <CtaSection />
        <AreaSection />
        <AboutSection />
        <AppraisalSection />
        <MessageSection />
        <FaqSection />
        <ColumnSection />
        <ContactSection />
        <CompanySection />
      </main>
      <SiteFooter />
      <FloatingContact />
    </>
  );
}
