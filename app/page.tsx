import Header from "@/components/header";
import Hero from "@/components/hero";
import Matcher from "@/components/matcher";
import { Approach, Consultation, Faq, Fees, Footer, Insights, People, PracticeAreas } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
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
      <Footer />
    </>
  );
}
