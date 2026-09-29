import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import { COMPANY } from "@/lib/content";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Legal disclaimer for the Kestrel Attorneys Inc. website: general information only, no attorney and client relationship, and a note that this is a concept website.",
  alternates: { canonical: "/disclaimer" },
};

const SECTIONS: { h: string; p: string[] }[] = [
  {
    h: "A concept website",
    p: [
      "Kestrel Attorneys Inc. is a fictional firm and is not a registered legal practice. The people, contact details and fees shown are illustrative. The website was designed and built by CodeLab One as an example of what a law firm website can be.",
    ],
  },
  {
    h: "General information only",
    p: [
      "The content on this website, including the insights articles and the case matcher, is general information about South African law. It is not legal advice and should not be relied on as advice for any particular situation. The law changes, and the right answer always depends on the facts.",
    ],
  },
  {
    h: "No attorney and client relationship",
    p: [
      "Using this website, or sending a message through the contact details on it, does not create an attorney and client relationship. For a real legal matter, consult an attorney admitted in South Africa and registered with the Legal Practice Council.",
    ],
  },
  {
    h: "Links to other websites",
    p: [
      "Where this website links to other websites, those websites are not under our control and we are not responsible for their content.",
    ],
  },
];

export default function DisclaimerPage() {
  return (
    <main>
      <PageHero label="Legal" title="Disclaimer" crumbs={[{ label: "Disclaimer", href: "/disclaimer" }]} />
      <section className="bg-cream text-ink">
        <div className="mx-auto max-w-3xl px-5 py-16 lg:py-24">
          {SECTIONS.map((s) => (
            <div key={s.h} className="border-t border-ink/15 pt-8 [&:not(:first-child)]:mt-10">
              <h2 className="font-serif text-3xl">{s.h}</h2>
              <div className="mt-4 space-y-4 text-[17px] leading-[1.75] text-ink/90">
                {s.p.map((t) => <p key={t}>{t}</p>)}
              </div>
            </div>
          ))}
          <p className="mt-12 text-sm text-muted-l">Last updated 29 September 2026. {COMPANY.name}.</p>
        </div>
      </section>
    </main>
  );
}
