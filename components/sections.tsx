import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone, Plus } from "lucide-react";
import KestrelMark from "./symbol";
import { COMPANY, FAQS, FEES, PEOPLE, PRACTICE_AREAS } from "@/lib/content";
import { ARTICLES } from "@/lib/insights";

export function PracticeAreas() {
  return (
    <section id="practice-areas" className="scroll-mt-20 bg-ink">
      <div className="mx-auto max-w-page px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label text-gold">Practice areas</p>
            <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">Five areas of law, practised properly.</h2>
          </div>
          <p className="self-end text-lg font-light leading-relaxed text-muted-d lg:col-span-6 lg:col-start-7">
            We keep our practice focused on the matters that owner-run businesses and their families actually face, so the attorney on your file knows that area well.
          </p>
        </div>

        <div className="mt-16 border-t-2 border-gold">
          {PRACTICE_AREAS.map((p) => (
            <article key={p.slug} className="group grid gap-6 border-b border-ink-3 py-10 lg:grid-cols-12 lg:gap-8">
              <p className="font-serif text-3xl text-gold lg:col-span-1">{p.numeral}</p>
              <div className="lg:col-span-5">
                <h3 className="font-serif text-3xl text-paper">
                  <Link href={`/practice-areas/${p.slug}`} className="transition-colors hover:text-gold-light">{p.title}</Link>
                </h3>
                <p className="mt-4 leading-relaxed text-muted-d">{p.summary}</p>
                <Link href={`/practice-areas/${p.slug}`} className="mt-5 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.14em] hit text-gold hover:text-gold-light">
                  More about this area <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <ul className="grid gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:col-start-8 lg:grid-cols-1">
                {p.matters.map((m) => (
                  <li key={m} className="flex gap-3 text-[15px] text-paper/85">
                    <span className="diamond" aria-hidden />
                    {m}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Approach() {
  const principles = [
    ["A written view of your matter", "After the first consultation you receive a short written summary: where you stand, your options, and what each would cost."],
    ["Fees you can plan around", "Estimates and fixed quotes in writing. If the scope changes, you hear about it before the work is done, not on the invoice."],
    ["One director accountable", "Every matter has a named director responsible for it, even when an associate does part of the work."],
  ];
  return (
    <section className="bg-ink-2">
      <div className="mx-auto grid max-w-page items-center gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/3] w-full lg:aspect-[4/5]">
            <Image src="/images/counsel.webp" alt="An attorney reviewing and signing a document" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[center_75%]" />
          </div>
          <div className="absolute -bottom-6 -right-2 hidden border border-ink-3 bg-ink px-7 py-6 sm:block lg:-right-8">
            <KestrelMark className="h-8 w-auto text-gold" />
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="label text-gold">Our approach</p>
          <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">Still first. <em className="text-gold-light">Then decisive.</em></h2>
          <p className="mt-6 text-lg font-light leading-relaxed text-muted-d">
            A kestrel holds almost perfectly still in the wind, watching, before it moves. We work the same way: understand the whole matter first, then act precisely and without wasted effort.
          </p>
          <div className="mt-10 border-t border-ink-3">
            {principles.map(([t, b], i) => (
              <div key={t} className="grid grid-cols-[3rem_1fr] border-b border-ink-3 py-6">
                <span className="font-serif text-lg text-gold">0{i + 1}</span>
                <div>
                  <h3 className="font-serif text-xl text-paper">{t}</h3>
                  <p className="mt-2 leading-relaxed text-muted-d">{b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Fees() {
  return (
    <section id="fees" className="scroll-mt-20 bg-cream text-ink">
      <div className="mx-auto max-w-page px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="label text-gold-deep">Fees</p>
            <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">How we charge, in plain terms.</h2>
          </div>
          <p className="self-end text-lg font-light leading-relaxed text-muted-l lg:col-span-5 lg:col-start-8">
            Legal fees should not be a mystery. Here is how billing works before you ever pick up the phone. Conveyancing is quoted on the guideline tariff, with Deeds Office costs and transfer duty shown separately.
          </p>
        </div>
        <div className="mt-16 grid border-t-2 border-gold-deep md:grid-cols-3">
          {FEES.map((f, i) => (
            <div key={f.title} className={`py-10 md:px-6 xl:px-8 ${i === 0 ? "md:pl-0" : "border-t border-ink/15 md:border-l md:border-t-0"}`}>
              <h3 className="text-sm font-medium uppercase tracking-[0.16em] text-muted-l">{f.title}</h3>
              <p className="mt-5 font-serif text-4xl md:text-[1.65rem] lg:text-3xl xl:text-4xl">{f.price}</p>
              <p className="mt-1 text-sm text-muted-l">{f.unit}</p>
              <p className="mt-6 leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
        <Link href="/fees" className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.14em] hit text-gold-deep hover:text-ink">The full fee guide <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </section>
  );
}

export function People() {
  return (
    <section id="people" className="scroll-mt-20 bg-ink">
      <div className="mx-auto max-w-page px-5 py-20 lg:px-8 lg:py-28">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="label text-gold">Our people</p>
            <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">The attorneys on your file.</h2>
          </div>
          <div className="max-w-sm">
            <p className="leading-relaxed text-muted-d">Every attorney listed is admitted to practise in South Africa. Qualifications and admission dates are shown for each.</p>
            <Link href="/our-people" className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.14em] hit text-gold hover:text-gold-light">Meet the team <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-px bg-ink-3 lg:grid-cols-4">
          {PEOPLE.map((p) => (
            <article key={p.name} className="bg-ink p-4 sm:p-7">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-ink-3 bg-ink-2">
                <Image src={p.photo} alt={`Portrait of ${p.name}`} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
              </div>
              <p className="mt-6 text-[12px] font-medium uppercase tracking-[0.18em] text-gold">{p.role}</p>
              <h3 className="mt-2 font-serif text-xl text-paper sm:text-2xl">{p.name}</h3>
              <p className="mt-1 text-paper/80">{p.focus}</p>
              <div className="mt-5 border-t border-ink-3 pt-4 text-sm leading-relaxed text-muted-d">
                <p>{p.quals}</p>
                <p>{p.admitted}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Insights() {
  return (
    <section id="insights" className="scroll-mt-20 bg-cream text-ink">
      <div className="mx-auto grid max-w-page gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
        <div className="lg:col-span-5">
          <p className="label text-gold-deep">Insights</p>
          <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">Straight answers to common questions.</h2>
          <div className="relative mt-10 aspect-[3/2] w-full">
            <Image src="/images/insights.webp" alt="Shelves of law reports" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="border-t-2 border-gold-deep lg:col-span-7">
          {ARTICLES.map((a) => (
            <article key={a.slug} className="group border-b border-ink/15 py-8">
              <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-gold-deep">{a.category} · {a.read}</p>
              <h3 className="mt-3 font-serif text-2xl leading-snug sm:text-3xl">
                <Link href={`/insights/${a.slug}`} className="transition-colors hover:text-gold-deep">{a.title}</Link>
              </h3>
              <p className="mt-3 leading-relaxed text-muted-l">{a.excerpt}</p>
            </article>
          ))}
          <p className="mt-6 text-sm text-muted-l">General information only, not legal advice for your specific matter.</p>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="bg-cream-2 text-ink">
      <div className="mx-auto max-w-page px-5 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-gold-deep">Before you call</p>
            <h2 className="mt-6 font-serif text-4xl leading-tight">Common questions.</h2>
          </div>
          <div className="border-t border-ink/20 lg:col-span-8">
            {FAQS.map((f) => (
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
      </div>
    </section>
  );
}

export function Consultation() {
  return (
    <section id="consultation" className="relative scroll-mt-20 overflow-hidden bg-ink">
      <Image src="/images/consultation.webp" alt="" fill sizes="100vw" className="object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/70" aria-hidden />
      <div className="relative mx-auto grid max-w-page gap-12 px-5 py-20 lg:grid-cols-12 lg:px-8 lg:py-28">
        <div className="lg:col-span-7">
          <p className="label text-gold">Book a consultation</p>
          <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-6xl">Start with 45 minutes and a clear answer.</h2>
          <p className="mt-6 max-w-xl text-lg font-light leading-relaxed text-paper/80">
            Choose a time online in four short steps. We confirm within one working day, at our Sandton office or by video call.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/book" className="btn-gold">Book a consultation <ArrowRight className="h-4 w-4" /></Link>
            <a href={COMPANY.phoneHref} className="btn-line-dark">Call {COMPANY.phone}</a>
          </div>
        </div>
        <address className="not-italic lg:col-span-4 lg:col-start-9">
          <div className="border-t-2 border-gold">
            {[
              [MapPin, "Office", COMPANY.address],
              [Phone, "Telephone", COMPANY.phone],
              [Mail, "Email", COMPANY.email],
            ].map(([Icon, t, v]) => {
              const I = Icon as typeof MapPin;
              return (
                <div key={t as string} className="flex gap-4 border-b border-ink-3 py-5">
                  <I className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-muted-d">{t as string}</p>
                    <p className="mt-1 text-paper">{v as string}</p>
                  </div>
                </div>
              );
            })}
            <p className="pt-5 text-sm text-muted-d">{COMPANY.hours}</p>
          </div>
        </address>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-ink-3 bg-ink">
      <div className="mx-auto max-w-page px-5 pb-10 pt-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/kestrel-logo-stacked-reversed.svg" alt="Kestrel Attorneys Inc." width={220} height={138} className="h-auto w-52" />
          </div>
          <div className="lg:col-span-3 lg:col-start-6">
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-gold">Practice areas</p>
            <ul className="mt-5 space-y-3">
              {PRACTICE_AREAS.map((p) => (
                <li key={p.slug}><Link href={`/practice-areas/${p.slug}`} className="hit-sm text-muted-d transition-colors hover:text-paper">{p.title}</Link></li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-gold">Contact</p>
            <ul className="mt-5 space-y-3 text-muted-d">
              <li>{COMPANY.address}</li>
              <li><a href={COMPANY.phoneHref} className="hit-sm hover:text-paper">{COMPANY.phone}</a></li>
              <li><a href={`mailto:${COMPANY.email}`} className="hit-sm hover:text-paper">{COMPANY.email}</a></li>
              <li>{COMPANY.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-ink-3 pt-8 text-sm leading-relaxed text-muted-d">
          <p className="max-w-3xl">
            The information on this website is general and is not legal advice. Contacting us through this website does not create an attorney and client relationship.
          </p>
          <nav className="mt-5 flex flex-wrap gap-x-6 gap-y-2" aria-label="Legal">
            <Link href="/privacy" className="hit-sm hover:text-paper">Privacy notice</Link>
            <Link href="/disclaimer" className="hit-sm hover:text-paper">Disclaimer</Link>
            <Link href="/fees" className="hit-sm hover:text-paper">How we charge</Link>
          </nav>
          <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row">
            <p>&copy; {new Date().getFullYear()} {COMPANY.name}</p>
            <p>
              Concept website built by{" "}
              <a href={COMPANY.codelab} target="_blank" rel="noopener" className="hit inline-flex items-center gap-1 text-gold hover:text-gold-light">
                CodeLab One <ArrowUpRight className="h-3.5 w-3.5" />
              </a>. Kestrel Attorneys Inc. is a fictional firm.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
