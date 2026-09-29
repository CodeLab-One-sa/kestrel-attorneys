import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const FACTS = [
  ["Fees agreed in writing", "before any work starts"],
  ["Initial consultation", "45 minutes, fixed fee"],
  ["Admitted attorneys", "and conveyancers"],
];

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
      <Image src="/images/hero.webp" alt="Sandton skyline at night" fill priority sizes="100vw" className="object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" aria-hidden />

      <div className="relative mx-auto w-full max-w-page px-5 pb-14 pt-36 lg:px-8 lg:pb-20">
        <p className="label text-gold">Commercial attorneys · Sandton</p>
        <h1 className="mt-7 max-w-3xl font-serif text-[2.6rem] leading-[1.08] text-paper sm:text-6xl lg:text-7xl">
          Clear counsel for the decisions that <em className="text-gold-light">shape your business.</em>
        </h1>
        <p className="mt-7 max-w-xl text-lg font-light leading-relaxed text-paper/80">
          We advise owner-run businesses, property owners and families across Gauteng. You will know what we think, what it will cost, and what happens next.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/book" className="btn-gold">Book a consultation <ArrowRight className="h-4 w-4" /></Link>
          <a href="#matcher" className="btn-line-dark">Find the right help</a>
        </div>

        <div className="mt-16 grid grid-cols-1 border-t border-gold/40 sm:grid-cols-3">
          {FACTS.map(([a, b], i) => (
            <div key={a} className={`py-6 sm:px-6 ${i === 0 ? "sm:pl-0" : "sm:border-l sm:border-ink-3"} ${i > 0 ? "border-t border-ink-3 sm:border-t-0" : ""}`}>
              <p className="font-serif text-xl text-paper">{a}</p>
              <p className="mt-1 text-sm text-muted-d">{b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
