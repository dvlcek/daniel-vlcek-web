import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/hero/Hero";
import { BusinessValue } from "@/components/sections/business-value/BusinessValue";
import { System } from "@/components/sections/system/System";
import { WhatIBuild } from "@/components/sections/build/WhatIBuild";
import { SelectedWork } from "@/components/sections/work/SelectedWork";
import { Process } from "@/components/sections/process/Process";
import { WhyWorkWithDaniel } from "@/components/sections/about/WhyWorkWithDaniel";
import { HomeFAQ } from "@/components/sections/faq/HomeFAQ";
import { FinalCTA } from "@/components/sections/contact/FinalCTA";
import { Footer } from "@/components/layout/Footer";
import { IntelligentSystemsPattern } from "./IntelligentSystemsPattern";
import patternStyles from "./IntelligentSystemsPattern.module.css";

export function HomePageContent() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <div className="relative"><Hero /></div>
        <BusinessValue />
        <WhatIBuild />
        <SelectedWork />
        <div className={patternStyles.surface}>
          <IntelligentSystemsPattern placement="workflow" />
          <System />
          <Process />
        </div>
        <WhyWorkWithDaniel />
        <HomeFAQ />
        <FinalCTA />
      </main>
      <Footer variant="home" />
    </>
  );
}
