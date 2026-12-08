import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import PageHero, { JsonLd } from "@/components/page-hero";
import { Consultation } from "@/components/sections";
import { COMPANY, PRACTICE_AREAS, SITE_URL } from "@/lib/content";
import { ARTICLES, getArticle } from "@/lib/insights";

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const a = getArticle(params.slug);
  if (!a) return {};
  const url = `/insights/${a.slug}`;
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: url },
    openGraph: { type: "article", title: a.title, description: a.excerpt, url, publishedTime: a.published, images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  };
}

const AREA_FOR: Record<string, string> = { Employment: "employment", Litigation: "litigation", Property: "property" };
const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" });

export default async function ArticlePage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const a = getArticle(params.slug);
  if (!a) notFound();
  const area = PRACTICE_AREAS.find((p) => p.slug === AREA_FOR[a.category]);
  const more = ARTICLES.filter((x) => x.slug !== a.slug);

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.excerpt,
          datePublished: a.published,
          author: { "@type": "Organization", name: COMPANY.name, url: SITE_URL },
          publisher: { "@id": `${SITE_URL}/#firm` },
          mainEntityOfPage: `${SITE_URL}/insights/${a.slug}`,
          image: `${SITE_URL}/opengraph-image`,
        }}
      />
      <PageHero
        label={`${a.category} · ${a.read}`}
        title={a.title}
        intro={a.excerpt}
        crumbs={[{ label: "Insights", href: "/insights" }, { label: a.category, href: `/insights/${a.slug}` }]}
      >
        <p className="mt-8 text-sm text-muted-d">Published {fmt(a.published)} by {COMPANY.name}</p>
      </PageHero>

      <article className="bg-cream text-ink">
        <div className="mx-auto grid max-w-page gap-12 px-5 py-16 lg:grid-cols-12 lg:px-8 lg:py-24">
          <aside className="order-2 lg:order-1 lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-muted-l">In this article</p>
              <ol className="mt-4 space-y-3 border-t border-ink/15 pt-4 text-[15px]">
                {a.sections.map((s, i) => (
                  <li key={s.heading}>
                    <a href={`#s${i + 1}`} className="hit-sm text-muted-l transition-colors hover:text-ink">{s.heading}</a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
          <div className="order-1 max-w-2xl lg:order-2 lg:col-span-8 lg:col-start-5">
            {a.sections.map((s, i) => (
              <section key={s.heading} id={`s${i + 1}`} className="scroll-mt-28 border-t border-ink/15 pt-8 [&:not(:first-child)]:mt-10">
                <h2 className="font-serif text-3xl leading-tight">{s.heading}</h2>
                <div className="mt-5 space-y-5 text-[17px] leading-[1.75] text-ink/90">
                  {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
                </div>
              </section>
            ))}
            <div className="mt-14 border-l-2 border-gold-deep bg-cream-2 px-6 py-5 text-[15px] leading-relaxed text-muted-l">
              This article is general information about South African law as it stood when it was published. It is not legal advice for your matter. For advice on your own situation, book a consultation.
            </div>
            {area && (
              <Link href={`/practice-areas/${area.slug}`} className="mt-8 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.14em] hit text-gold-deep hover:text-ink">
                Our {area.title.toLowerCase()} practice <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </article>

      <section className="border-t border-ink/15 bg-cream-2 text-ink">
        <div className="mx-auto max-w-page px-5 py-14 lg:px-8">
          <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-muted-l">More insights</p>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            {more.map((m) => (
              <Link key={m.slug} href={`/insights/${m.slug}`} className="group">
                <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-gold-deep">{m.category}</p>
                <p className="mt-2 font-serif text-2xl group-hover:text-gold-deep">{m.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Consultation />
    </main>
  );
}
