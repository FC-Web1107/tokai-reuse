import { FloatingContact } from "@/components/layout/floating-contact";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AboutSection } from "@/components/sections/about-section";
import { ApproachSection } from "@/components/sections/approach-section";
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

/*
  トップページ。セクションコンポーネントを順番に並べるだけにする。
  FAQ以降（お問い合わせ・会社情報・フッター・SP下部の固定ボタン）は元サイトの内容をもとに実装
*/

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="w-full">
        <FvSection />
        <ApproachSection />
        <CtaSection />
        <AboutSection />
        <ItemsSection />
        <AppraisalSection />
        <PolicySection />
        <FlowSection />
        <MessageSection />
        <AreaSection />
        <ColumnSection />
        <FaqSection />
        <ContactSection />
        <CompanySection />
      </main>
      <SiteFooter />
      <FloatingContact />
    </>
  );
}
