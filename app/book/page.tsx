import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, FileText, Scale } from "lucide-react";
import Booking from "@/components/booking";
import PageHero from "@/components/page-hero";
import { COMPANY } from "@/lib/content";

export const metadata: Metadata = {
  title: "Book a consultation",
  description: "Book a 45 minute initial consultation with Kestrel Attorneys Inc. in Sandton or by video call. Fixed fee of R1 500 excluding VAT.",
  alternates: { canonical: "/book" },
  openGraph: { title: "Book a consultation | Kestrel Attorneys Inc.", url: "/book", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};

const POINTS = [
  [Clock, "45 minutes", "Enough time to understand your matter and set out the options."],
  [Scale, "Fixed fee", "R1 500 excluding VAT, agreed before the consultation."],
  [FileText, "Written next steps", "If you go ahead, you leave with a written estimate or quote."],
] as const;

export default function BookPage() {
  return (
    <main>
      <PageHero
        label="Book a consultation"
        title="Start with 45 minutes and a clear answer."
        intro="Four short steps. Choose the area, a time that suits you and how we reach you. We confirm within one working day."
        crumbs={[{ label: "Book a consultation", href: "/book" }]}
      />
      <section className="bg-cream text-ink">
        <div className="mx-auto grid max-w-page gap-12 px-5 py-16 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-24">
          <div className="lg:col-span-8">
            <Suspense fallback={<div className="h-96" />}>
              <Booking />
            </Suspense>
          </div>
          <aside className="lg:col-span-4">
            <div className="border-t-2 border-gold-deep lg:sticky lg:top-28">
              {POINTS.map(([Icon, t, b]) => (
                <div key={t} className="flex gap-4 border-b border-ink/15 py-5">
                  <Icon className="mt-1 h-4 w-4 shrink-0 text-gold-deep" />
                  <div>
                    <p className="font-serif text-xl">{t}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted-l">{b}</p>
                  </div>
                </div>
              ))}
              <div className="py-5 text-[15px] leading-relaxed text-muted-l">
                <p>Prefer to call?</p>
                <p className="mt-1 font-serif text-2xl text-ink">{COMPANY.phone}</p>
                <p className="mt-1">{COMPANY.hours}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
