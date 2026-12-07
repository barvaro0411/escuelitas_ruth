import Hero from "@/components/sections/Hero";
import AgeCalculator from "@/components/sections/AgeCalculator";
import StepByStepAdmission from "@/components/sections/StepByStepAdmission";
import ProgramsSummary from "@/components/sections/ProgramsSummary";
import SedesSelector from "@/components/sections/SedesSelector";
import FAQPreview from "@/components/sections/FAQPreview";
import CTASection from "@/components/sections/CTASection";
import JsonLd from "@/components/seo/JsonLd";
import { buildFaqJsonLd } from "@/lib/site";
import { homeFaqs } from "@/content/school-data";
import FiestasPatriasMode from "@/components/seasonal/FiestasPatriasMode";
import FiestasPatriasSection from "@/components/seasonal/FiestasPatriasSection";
import ChristmasMode from "@/components/seasonal/ChristmasMode";
import ChristmasSection from "@/components/seasonal/ChristmasSection";
import HomeUpdatesBand from "@/components/sections/HomeUpdatesBand";
import CommunityPreview from "@/components/sections/CommunityPreview";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import SpeechChecklist from "@/components/sections/SpeechChecklist";

export default function Home() {
  const faqJsonLd = buildFaqJsonLd([...homeFaqs]);

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <Hero />
      {/* Primero resolvemos las decisiones de matrícula: ubicación y nivel. */}
      <SedesSelector />
      <ProgramsSummary />
      <AgeCalculator />
      <StepByStepAdmission compact />
      <FiestasPatriasMode>
        <FiestasPatriasSection />
      </FiestasPatriasMode>
      <ChristmasMode>
        <ChristmasSection />
      </ChristmasMode>
      <HomeUpdatesBand />
      <CommunityPreview />
      <TestimonialsSection />
      <SpeechChecklist />
      <FAQPreview />
      <CTASection />
    </>
  );
}
