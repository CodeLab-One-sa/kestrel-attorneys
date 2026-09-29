import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import { Consultation } from "@/components/sections";
import { PEOPLE, PRACTICE_AREAS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our people",
  description: "The directors and attorneys of Kestrel Attorneys Inc., with qualifications, admission dates and areas of practice.",
  alternates: { canonical: "/our-people" },
  openGraph: { title: "Our people | Kestrel Attorneys Inc.", url: "/our-people", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};

export default function PeoplePage() {
  return (
    <main>
      <PageHero
        label="Our people"
        title="The attorneys on your file."
        intro="Every matter has a named director accountable for it. Every attorney listed here is admitted to practise in South Africa, with qualifications and admission dates shown."
        crumbs={[{ label: "Our people", href: "/our-people" }]}
      />
      <section className="bg-ink">
        <div className="mx-auto max-w-page px-5 py-16 lg:px-8 lg:py-24">
          <div className="grid gap-16">
            {PEOPLE.map((p, i) => (
              <article key={p.slug} id={p.slug} className="grid scroll-mt-28 items-start gap-8 border-t border-ink-3 pt-12 md:grid-cols-12 md:gap-12">
                <div className={`relative aspect-[4/5] w-full max-w-sm overflow-hidden border border-ink-3 md:col-span-4 ${i % 2 === 1 ? "md:order-2 md:col-start-9" : ""}`}>
                  <Image src={p.photo} alt={`Portrait of ${p.name}`} fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover" />
                </div>
                <div className={`md:col-span-7 ${i % 2 === 1 ? "md:order-1 md:col-start-1" : "md:col-start-6"}`}>
                  <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-gold">{p.role}</p>
                  <h2 className="mt-3 font-serif text-4xl text-paper sm:text-5xl">{p.name}</h2>
                  <p className="mt-2 text-lg text-paper/80">{p.focus}</p>
                  <p className="mt-6 max-w-xl text-lg font-light leading-relaxed text-muted-d">{p.bio}</p>
                  <dl className="mt-8 grid max-w-xl gap-px bg-ink-3 sm:grid-cols-2">
                    <div className="bg-ink py-4 sm:pr-6">
                      <dt className="text-[12px] font-medium uppercase tracking-[0.18em] text-muted-d">Qualifications</dt>
                      <dd className="mt-1 text-paper">{p.quals}</dd>
                    </div>
                    <div className="bg-ink py-4 sm:pl-6">
                      <dt className="text-[12px] font-medium uppercase tracking-[0.18em] text-muted-d">Admission</dt>
                      <dd className="mt-1 text-paper">{p.admitted}</dd>
                    </div>
                  </dl>
                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                    {p.areas.map((a) => {
                      const area = PRACTICE_AREAS.find((x) => x.slug === a)!;
                      return (
                        <Link key={a} href={`/practice-areas/${a}`} className="hit-sm text-[13px] font-medium uppercase tracking-[0.14em] text-gold hover:text-gold-light">
                          {area.title}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Consultation />
    </main>
  );
}
