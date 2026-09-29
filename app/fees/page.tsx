import type { Metadata } from "next";
import PageHero, { JsonLd } from "@/components/page-hero";
import { Consultation } from "@/components/sections";
import { FEES } from "@/lib/content";
import { Plus } from "lucide-react";

export const metadata: Metadata = {
  title: "Fees",
  description: "How Kestrel Attorneys Inc. charges: a fixed-fee first consultation, fixed quotes for defined work, hourly rates for disputes and conveyancing on the guideline tariff.",
  alternates: { canonical: "/fees" },
  openGraph: { title: "Fees | Kestrel Attorneys Inc.", url: "/fees", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};

const RATES = [
  ["Directors", "R2 400"],
  ["Senior associates", "R1 800"],
  ["Associates", "R1 200"],
];

const PRINCIPLES = [
  ["Agreed before we start", "You sign a fee agreement setting out how you will be charged before any chargeable work is done."],
  ["Scope changes in writing", "If the work grows beyond the estimate, you hear from us in writing before the extra work is done."],
  ["Itemised monthly accounts", "Every account lists who did what, when, and for how long, in six-minute units."],
  ["Disbursements shown separately", "Court fees, sheriff's fees, Deeds Office fees and counsel's fees are listed apart from our own fees."],
];

const FEE_FAQS = [
  { q: "What are disbursements?", a: "Disbursements are amounts we pay to third parties on your behalf, such as court and sheriff's fees, Deeds Office fees, search fees and counsel's fees. They are passed on at cost and shown separately on your account." },
  { q: "Do you ask for a deposit?", a: "For litigation and other open-ended matters we usually ask for a deposit in trust, which is applied to disbursements and fees as the matter progresses. Unused amounts are refunded." },
  { q: "Are your rates the same for every client?", a: "Yes. Hourly rates are set per attorney, not per client, and are reviewed once a year. You are told in writing before any change applies to your matter." },
  { q: "What if the other side is ordered to pay my costs?", a: "A costs order usually covers only part of what you pay your own attorney, because it is calculated on a court tariff. We explain the likely difference at the start of any litigation." },
];

export default function FeesPage() {
  return (
    <main>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FEE_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <PageHero
        label="Fees"
        title="How we charge, in plain terms."
        intro="Legal fees should not be a mystery. Here is how billing works, what our rates are, and what else you may pay, before you ever pick up the phone. All amounts exclude VAT."
        crumbs={[{ label: "Fees", href: "/fees" }]}
      />

      <section className="bg-cream text-ink">
        <div className="mx-auto max-w-page px-5 py-20 lg:px-8 lg:py-24">
          <div className="grid border-t-2 border-gold-deep md:grid-cols-3">
            {FEES.map((f, i) => (
              <div key={f.title} className={`py-10 md:px-6 xl:px-8 ${i === 0 ? "md:pl-0" : "border-t border-ink/15 md:border-l md:border-t-0"}`}>
                <h2 className="text-sm font-medium uppercase tracking-[0.16em] text-muted-l">{f.title}</h2>
                <p className="mt-5 font-serif text-4xl md:text-[1.65rem] lg:text-3xl xl:text-4xl">{f.price}</p>
                <p className="mt-1 text-sm text-muted-l">{f.unit}</p>
                <p className="mt-6 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto grid max-w-page gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-24">
          <div className="lg:col-span-5">
            <p className="label text-gold">Hourly rates</p>
            <h2 className="mt-6 font-serif text-4xl leading-tight">Set per attorney, reviewed once a year.</h2>
            <p className="mt-6 leading-relaxed text-muted-d">Time is recorded in six-minute units. Where a junior attorney can do part of the work properly, we use them, and you pay their rate for it.</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <table className="w-full border-t-2 border-gold text-left">
              <caption className="sr-only">Hourly rates by seniority, excluding VAT</caption>
              <tbody>
                {RATES.map(([who, rate]) => (
                  <tr key={who} className="border-b border-ink-3">
                    <th scope="row" className="py-5 font-serif text-xl font-normal text-paper">{who}</th>
                    <td className="whitespace-nowrap py-5 pl-4 text-right">
                      <span className="block font-serif text-2xl text-gold">{rate}</span>
                      <span className="block text-[12px] uppercase tracking-[0.14em] text-muted-d">per hour</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm text-muted-d">Excluding VAT. Current until 28 February 2027.</p>
          </div>
        </div>
      </section>

      <section className="bg-ink-2">
        <div className="mx-auto grid max-w-page gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-24">
          <div className="lg:col-span-5">
            <p className="label text-gold">Conveyancing</p>
            <h2 className="mt-6 font-serif text-4xl leading-tight">Property costs, quoted in full.</h2>
          </div>
          <div className="space-y-5 text-lg font-light leading-relaxed text-paper/85 lg:col-span-6 lg:col-start-7">
            <p>Transfer and bond registration fees are calculated on the guideline tariff, which is based on the purchase price or the bond amount.</p>
            <p>Before transfer starts, you receive a written breakdown showing our fee, Deeds Office fees, transfer duty payable to SARS and any other costs, so there is nothing new on the final statement.</p>
          </div>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto max-w-page px-5 py-20 lg:px-8 lg:py-24">
          <p className="label text-gold">Our commitments</p>
          <div className="mt-10 grid border-t-2 border-gold sm:grid-cols-2">
            {PRINCIPLES.map(([t, b], i) => (
              <div key={t} className={`border-b border-ink-3 py-8 ${i % 2 === 1 ? "sm:border-l sm:pl-8" : "sm:pr-8"}`}>
                <h3 className="font-serif text-2xl text-paper">{t}</h3>
                <p className="mt-3 leading-relaxed text-muted-d">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-2 text-ink">
        <div className="mx-auto grid max-w-page gap-10 px-5 py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-4">
            <p className="label text-gold-deep">Questions</p>
            <h2 className="mt-6 font-serif text-4xl leading-tight">About fees.</h2>
          </div>
          <div className="border-t border-ink/20 lg:col-span-8">
            {FEE_FAQS.map((f) => (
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
      <Consultation />
    </main>
  );
}
