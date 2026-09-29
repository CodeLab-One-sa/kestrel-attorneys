import Hero from "@/components/hero";
import { JsonLd } from "@/components/page-hero";
import { FAQS } from "@/lib/content";
import Matcher from "@/components/matcher";
import { Approach, Consultation, Faq, Fees, Insights, People, PracticeAreas } from "@/components/sections";

export default function Home() {
  return (
    <main>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <Hero />
      <Matcher />
      <PracticeAreas />
      <Approach />
      <Fees />
      <People />
      <Insights />
      <Faq />
      <Consultation />
    </main>
  );
}
