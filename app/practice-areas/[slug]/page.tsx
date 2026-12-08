import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Plus } from "lucide-react";
import PageHero, { JsonLd } from "@/components/page-hero";
import { Consultation } from "@/components/sections";
import { PEOPLE, PRACTICE_AREAS, SITE_URL } from "@/lib/content";
import { AREA_DETAILS } from "@/lib/practice";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRACTICE_AREAS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const d = AREA_DETAILS[params.slug];
  if (!d) return {};
  const url = `/practice-areas/${params.slug}`;
  return {
    title: d.metaTitle,
    description: d.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: `${d.metaTitle} | Kestrel Attorneys Inc.`, description: d.metaDescription, url, images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  };
}

export default async function AreaPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const area = PRACTICE_AREAS.find((p) => p.slug === params.slug);
  const d = AREA_DETAILS[params.slug];
  if (!area || !d) notFound();
  const people = PEOPLE.filter((p) => p.areas.includes(area.slug));
  const others = PRACTICE_AREAS.filter((p) => p.slug !== area.slug);

  return (
    <main>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: area.title,
            serviceType: area.title,
            provider: { "@id": `${SITE_URL}/#firm` },
            areaServed: { "@type": "State", name: "Gauteng" },
            description: d.metaDescription,
            url: `${SITE_URL}/practice-areas/${area.slug}`,
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: d.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />
      <PageHero
        label={`Practice area ${area.numeral}`}
        title={area.title}
        intro={area.summary}
        crumbs={[{ label: "Practice areas", href: "/practice-areas" }, { label: area.title, href: `/practice-areas/${area.slug}` }]}
      />

      {/* Intro and services */}
      <section className="bg-cream text-ink">
        <div className="mx-auto grid max-w-page gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-24">
          <div className="space-y-5 text-lg leading-relaxed lg:col-span-5">
            {d.intro.map((t) => <p key={t}>{t}</p>)}
          </div>
          <div className="lg:col-span-7">
            <p className="label text-gold-deep">What we handle</p>
            <div className="mt-6 border-t-2 border-gold-deep">
              {d.services.map((s) => (
                <div key={s.title} className="grid gap-2 border-b border-ink/15 py-6 sm:grid-cols-[1fr_1.4fr] sm:gap-8">
                  <h2 className="font-serif text-xl">{s.title}</h2>
                  <p className="leading-relaxed text-muted-l">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-ink">
        <div className="mx-auto max-w-page px-5 py-20 lg:px-8 lg:py-24">
          <p className="label text-gold">How it works</p>
          <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">What happens, step by step.</h2>
          <ol className="mt-12 grid border-t-2 border-gold md:grid-cols-2 lg:grid-cols-4">
            {d.process.map((s, i) => (
              <li key={s.title} className={`py-8 lg:px-6 ${i === 0 ? "lg:pl-0" : "lg:border-l lg:border-ink-3"} ${i > 0 ? "border-t border-ink-3 lg:border-t-0" : ""} ${i % 2 === 1 ? "md:border-t-0 md:pl-6 lg:pl-6" : ""}`}>
                <span className="font-serif text-lg text-gold">0{i + 1}</span>
                <h3 className="mt-3 font-serif text-2xl text-paper">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-d">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Fees and people */}
      <section className="bg-ink-2">
        <div className="mx-auto grid max-w-page gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-24">
          <div className="lg:col-span-5">
            <p className="label text-gold">Fees for this work</p>
            <p className="mt-6 text-lg font-light leading-relaxed text-paper/85">{d.fees}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <Link href={`/book?area=${area.slug}`} className="btn-gold">Book a consultation <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/fees" className="inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.14em] hit text-gold hover:text-gold-light">
                How we charge <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="label text-gold">Who you will work with</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {people.map((p) => (
                <Link key={p.slug} href={`/our-people#${p.slug}`} className="group flex gap-4">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden border border-ink-3">
                    <Image src={p.photo} alt={`Portrait of ${p.name}`} fill sizes="80px" className="object-cover" />
                  </div>
                  <div>
                    <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-gold">{p.role}</p>
                    <p className="mt-1 font-serif text-xl text-paper group-hover:text-gold-light">{p.name}</p>
                    <p className="mt-1 text-sm text-muted-d">{p.admitted}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream-2 text-ink">
        <div className="mx-auto grid max-w-page gap-10 px-5 py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-4">
            <p className="label text-gold-deep">Questions</p>
            <h2 className="mt-6 font-serif text-4xl leading-tight">What clients ask us.</h2>
          </div>
          <div className="border-t border-ink/20 lg:col-span-8">
            {d.faqs.map((f) => (
              <details key={f.q} className="group border-b border-ink/20">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-serif text-xl [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="h-5 w-5 shrink-0 text-gold-deep transition-transform duration-200 group-open:rotate-45" />
                </summary>
                <p className="-mt-1 pb-6 pr-10 leading-relaxed text-muted-l">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Other areas */}
      <section className="border-t border-ink-3 bg-ink">
        <div className="mx-auto max-w-page px-5 py-14 lg:px-8">
          <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-muted-d">Other practice areas</p>
          <div className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
            {others.map((o) => (
              <Link key={o.slug} href={`/practice-areas/${o.slug}`} className="font-serif text-xl text-paper transition-colors hover:text-gold-light">
                <span className="mr-2 text-gold">{o.numeral}.</span>{o.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Consultation />
    </main>
  );
}
