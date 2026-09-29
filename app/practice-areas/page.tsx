import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import Matcher from "@/components/matcher";
import { Consultation } from "@/components/sections";
import { PRACTICE_AREAS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Practice areas",
  description: "Commercial and corporate, property and conveyancing, employment, litigation and family law for owner-run businesses and families in Gauteng.",
  alternates: { canonical: "/practice-areas" },
  openGraph: { title: "Practice areas | Kestrel Attorneys Inc.", url: "/practice-areas", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};

export default function PracticeAreasPage() {
  return (
    <main>
      <PageHero
        label="Practice areas"
        title="Five areas of law, practised properly."
        intro="We keep the practice focused on the matters that owner-run businesses and their families actually face, so the attorney on your file knows that area well."
        crumbs={[{ label: "Practice areas", href: "/practice-areas" }]}
      />
      <section className="bg-ink px-5 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-page gap-px border border-ink-3 bg-ink-3 sm:grid-cols-2 lg:grid-cols-3">
          {PRACTICE_AREAS.map((p) => (
            <Link key={p.slug} href={`/practice-areas/${p.slug}`} className="group flex flex-col bg-ink p-8 transition-colors hover:bg-ink-2 lg:p-10">
              <span className="font-serif text-3xl text-gold">{p.numeral}</span>
              <h2 className="mt-6 font-serif text-3xl text-paper">{p.title}</h2>
              <p className="mt-4 flex-1 leading-relaxed text-muted-d">{p.summary}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.14em] text-gold group-hover:text-gold-light">
                Read more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
          <div className="flex flex-col justify-center bg-ink-2 p-8 lg:p-10">
            <p className="font-serif text-2xl text-paper">Not sure which area applies?</p>
            <p className="mt-3 leading-relaxed text-muted-d">Answer two short questions below and we will point you in the right direction.</p>
            <a href="#matcher" className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.14em] hit text-gold hover:text-gold-light">
              Find the right help <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
      <Matcher />
      <Consultation />
    </main>
  );
}
