import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import { Consultation } from "@/components/sections";
import { ARTICLES } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Insights",
  description: "Plain-language articles on South African employment, property and litigation questions from Kestrel Attorneys Inc. General information, not legal advice.",
  alternates: { canonical: "/insights" },
  openGraph: { title: "Insights | Kestrel Attorneys Inc.", url: "/insights", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" });

export default function InsightsPage() {
  const [lead, ...rest] = [...ARTICLES].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <main>
      <PageHero
        label="Insights"
        title="Straight answers to common questions."
        intro="Short, practical articles on the questions clients ask us most. General information only, not legal advice for your specific matter."
        crumbs={[{ label: "Insights", href: "/insights" }]}
      />
      <section className="bg-cream text-ink">
        <div className="mx-auto max-w-page px-5 py-20 lg:px-8 lg:py-24">
          <Link href={`/insights/${lead.slug}`} className="group grid gap-8 border-b-2 border-gold-deep pb-14 lg:grid-cols-12 lg:gap-12">
            <div className="relative aspect-[3/2] w-full overflow-hidden lg:col-span-6">
              <Image src="/images/insights.webp" alt="Shelves of law reports" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
            </div>
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-gold-deep">Latest · {lead.category} · {lead.read}</p>
              <h2 className="mt-4 font-serif text-3xl leading-tight group-hover:text-gold-deep sm:text-4xl">{lead.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-l">{lead.excerpt}</p>
              <p className="mt-6 text-sm text-muted-l">{fmt(lead.published)}</p>
            </div>
          </Link>
          <div className="grid md:grid-cols-2">
            {rest.map((a, i) => (
              <Link key={a.slug} href={`/insights/${a.slug}`} className={`group border-b border-ink/15 py-10 ${i % 2 === 0 ? "md:pr-10" : "md:border-l md:pl-10"}`}>
                <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-gold-deep">{a.category} · {a.read}</p>
                <h2 className="mt-3 font-serif text-2xl leading-snug group-hover:text-gold-deep sm:text-3xl">{a.title}</h2>
                <p className="mt-3 leading-relaxed text-muted-l">{a.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.14em] text-gold-deep">
                  Read the article <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Consultation />
    </main>
  );
}
