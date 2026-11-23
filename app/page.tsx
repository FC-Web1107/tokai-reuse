import { FvSection } from "@/components/sections/fv-section";
import { FeatureSection } from "@/components/sections/feature-section";
import { InstagramSection } from "@/components/sections/instagram-section";

/*
  トップページ。セクションコンポーネントを順番に並べるだけにする。
  以下はリファレンス用サンプル。実案件では Figma のセクション構成に合わせて差し替える。
*/

export default function Home() {
  return (
    <main className="w-full">
      <FvSection />
      <FeatureSection />
      <InstagramSection />
    </main>
  );
}
