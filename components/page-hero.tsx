import Link from "next/link";
import { SITE_URL } from "@/lib/content";

type Crumb = { label: string; href: string };

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function PageHero({
  label,
  title,
  intro,
  crumbs,
  children,
}: {
  label: string;
  title: React.ReactNode;
  intro?: string;
  crumbs: Crumb[];
  children?: React.ReactNode;
}) {
  const all = [{ label: "Home", href: "/" }, ...crumbs];
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${SITE_URL}${c.href === "/" ? "" : c.href}` })),
  };
  return (
    <section className="relative overflow-hidden border-b border-ink-3 bg-ink">
      <JsonLd data={breadcrumb} />
      <div className="mx-auto max-w-page px-5 pb-16 pt-36 lg:px-8 lg:pb-20 lg:pt-44">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] uppercase tracking-[0.16em] text-muted-d">
            {all.map((c, i) => (
              <li key={c.href} className="flex items-center gap-3">
                {i > 0 && <span className="block h-1 w-1 rotate-45 bg-gold/70" aria-hidden />}
                {i < all.length - 1 ? (
                  <Link href={c.href} className="hit-sm transition-colors hover:text-paper">{c.label}</Link>
                ) : (
                  <span aria-current="page" className="text-paper/80">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="label mt-12 text-gold">{label}</p>
        <h1 className="mt-6 max-w-4xl font-serif text-[2.5rem] leading-[1.1] text-paper sm:text-6xl">{title}</h1>
        {intro && <p className="mt-7 max-w-2xl text-lg font-light leading-relaxed text-paper/80">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
