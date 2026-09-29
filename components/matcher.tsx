"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import Link from "next/link";
import { MATCHER_SITUATIONS, MATCHER_URGENCY, PRACTICE_AREAS } from "@/lib/content";

export default function Matcher() {
  const [situation, setSituation] = useState<string | null>(null);
  const [urgency, setUrgency] = useState<string | null>(null);

  const s = MATCHER_SITUATIONS.find((x) => x.id === situation);
  const u = MATCHER_URGENCY.find((x) => x.id === urgency);
  const area = s ? PRACTICE_AREAS.find((p) => p.slug === s.area) : undefined;
  const step = !s ? 1 : !u ? 2 : 3;

  const reset = () => { setSituation(null); setUrgency(null); };

  const option = (active: boolean) =>
    `group flex w-full items-center justify-between gap-4 border px-5 py-4 text-left transition-colors duration-200 ${
      active ? "border-gold-deep bg-cream-2" : "border-ink/15 hover:border-gold-deep hover:bg-cream-2/60"
    }`;

  return (
    <section id="matcher" className="scroll-mt-20 bg-cream text-ink">
      <div className="mx-auto grid max-w-page gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
        <div className="lg:col-span-5">
          <p className="label text-gold-deep">Where to start</p>
          <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">What do you need help with?</h2>
          <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-muted-l">
            Two quick questions. We will point you to the right practice area and tell you what usually happens next.
          </p>
          <ol className="mt-10 flex gap-4 text-[11px] font-medium uppercase tracking-[0.14em] sm:gap-6 sm:text-[12px] sm:tracking-[0.18em]" aria-label="Progress">
            {["Situation", "Timing", "Your next step"].map((t, i) => (
              <li key={t} className={`whitespace-nowrap border-t-2 pt-3 ${step > i ? "border-gold-deep text-ink" : "border-ink/15 text-muted-l"}`} aria-current={step === i + 1 ? "step" : undefined}>
                {t}
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-7" aria-live="polite">
          {step === 1 && (
            <fieldset>
              <legend className="mb-5 text-sm font-medium uppercase tracking-[0.16em] text-muted-l">1. Which is closest to your situation?</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {MATCHER_SITUATIONS.map((o) => (
                  <button key={o.id} type="button" onClick={() => setSituation(o.id)} className={option(situation === o.id)}>
                    <span className="text-[15px] leading-snug">{o.label}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-gold-deep transition-transform group-hover:translate-x-0.5" />
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {step === 2 && s && (
            <fieldset>
              <legend className="mb-5 text-sm font-medium uppercase tracking-[0.16em] text-muted-l">2. How soon does it need attention?</legend>
              <p className="mb-5 font-serif text-xl">{s.label}</p>
              <div className="grid gap-3">
                {MATCHER_URGENCY.map((o) => (
                  <button key={o.id} type="button" onClick={() => setUrgency(o.id)} className={option(urgency === o.id)}>
                    <span className="text-[15px]">{o.label}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-gold-deep" />
                  </button>
                ))}
              </div>
              <button type="button" onClick={reset} className="mt-6 inline-flex items-center gap-2 text-sm text-muted-l hover:text-ink">
                <RotateCcw className="h-3.5 w-3.5" /> Start again
              </button>
            </fieldset>
          )}

          {step === 3 && s && u && area && (
            <div className="border border-ink/15 bg-cream-2/50">
              <div className="border-b border-ink/15 px-6 py-5 sm:px-8">
                <p className="text-sm font-medium uppercase tracking-[0.16em] text-gold-deep">Recommended practice area</p>
                <p className="mt-2 font-serif text-3xl">
                  <span className="mr-3 text-gold-deep">{area.numeral}.</span>{area.title}
                </p>
              </div>
              <div className="grid gap-6 px-6 py-6 sm:px-8 sm:py-8">
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-l">What usually happens next</p>
                  <p className="mt-2 text-[17px] leading-relaxed">{s.next}</p>
                </div>
                <div className={`border-l-2 pl-4 ${u.id === "urgent" ? "border-gold-deep" : "border-ink/20"}`}>
                  <p className="text-[15px] leading-relaxed text-muted-l">{u.note}</p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link href={`/book?area=${area.slug}&urgency=${u.id}`} className="btn bg-ink text-paper hover:bg-ink-2">Book a consultation <ArrowRight className="h-4 w-4" /></Link>
                  <Link href={`/practice-areas/${area.slug}`} className="btn-line-light">About {area.title.toLowerCase()}</Link>
                </div>
                <div>
                  <button type="button" onClick={reset} className="inline-flex items-center gap-2 text-sm text-muted-l hover:text-ink"><RotateCcw className="h-3.5 w-3.5" /> Start again</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
