"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Building2, Check, Video } from "lucide-react";
import { MATCHER_URGENCY, PEOPLE, PRACTICE_AREAS } from "@/lib/content";

// Concept build: nothing typed here is sent or stored. The final step shows an on-page confirmation only.

const STEPS = ["Your matter", "Date and time", "Your details", "Confirm"];
const TIMES = ["08:30", "10:00", "11:30", "14:00", "15:30"];
// South African public holidays in the booking window (Public Holidays Act 36 of 1994).
const HOLIDAYS = ["2026-12-16", "2026-12-25", "2026-12-26", "2027-01-01", "2027-03-22", "2027-03-26", "2027-03-29", "2027-04-27"];

type Form = {
  area: string; urgency: string; summary: string;
  format: "office" | "video"; date: string; time: string;
  name: string; email: string; phone: string; company: string; consent: boolean;
};

const EMPTY: Form = { area: "", urgency: "", summary: "", format: "office", date: "", time: "", name: "", email: "", phone: "", company: "", consent: false };

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function workingDays(count: number) {
  const out: Date[] = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + 1); // earliest is the next working day
  while (out.length < count) {
    const day = d.getDay();
    if (day !== 0 && day !== 6 && !HOLIDAYS.includes(iso(d))) out.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return out;
}

const longDate = (s: string) => new Date(`${s}T12:00:00`).toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long" });

function validate(step: number, f: Form) {
  const e: Partial<Record<keyof Form, string>> = {};
  if (step === 0) {
    if (!f.area) e.area = "Choose the area that is closest to your matter.";
    if (!f.urgency) e.urgency = "Tell us how soon it needs attention.";
  }
  if (step === 1) {
    if (!f.date) e.date = "Choose a day.";
    if (!f.time) e.time = "Choose a time.";
  }
  if (step === 2) {
    if (f.name.trim().length < 2) e.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Enter a valid email address.";
    if (!/^(\+27|0)[1-9](\s?\d){8}$/.test(f.phone.replace(/[\s()]/g, ""))) e.phone = "Enter a South African number, for example 082 555 0199.";
    if (!f.consent) e.consent = "We need your consent to use these details to arrange the consultation.";
  }
  return e;
}

export default function Booking() {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [ref, setRef] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  // Prefill from the case matcher or a practice area page: /book?area=employment&urgency=urgent
  useEffect(() => {
    const area = params.get("area");
    const urgency = params.get("urgency");
    setF((p) => ({
      ...p,
      area: PRACTICE_AREAS.some((a) => a.slug === area) ? (area as string) : p.area,
      urgency: MATCHER_URGENCY.some((u) => u.id === urgency) ? (urgency as string) : p.urgency,
    }));
  }, [params]);

  // Move focus to the step heading on every step change, for keyboard and screen reader users.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = headingRef.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    // Keep the heading clear of the fixed header (80px) when the step changes.
    const top = el.getBoundingClientRect().top + window.scrollY - 120;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  }, [step, ref]);

  const days = useMemo(() => (step >= 1 ? workingDays(10) : []), [step]);
  const area = PRACTICE_AREAS.find((a) => a.slug === f.area);
  const urgency = MATCHER_URGENCY.find((u) => u.id === f.urgency);
  const attorney = PEOPLE.find((p) => p.areas.includes(f.area));

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((p) => ({ ...p, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const next = () => {
    const e = validate(step, f);
    setErrors(e);
    if (Object.keys(e).length) {
      const firstKey = Object.keys(e)[0];
      document.getElementById(`field-${firstKey}`)?.focus();
      return;
    }
    setStep((s) => s + 1);
  };

  const submit = () => {
    const n = Math.floor(1000 + Math.random() * 9000);
    setRef(`KA-${f.date.replace(/-/g, "").slice(2)}-${n}`);
  };

  const err = (k: keyof Form) =>
    errors[k] ? <p id={`err-${k}`} className="mt-2 text-sm text-error">{errors[k]}</p> : null;

  const choice = (active: boolean) =>
    `flex w-full items-center justify-between gap-3 border px-4 py-3.5 text-left text-[15px] transition-colors duration-200 ${
      active ? "border-gold-deep bg-cream-2" : "border-ink/15 hover:border-gold-deep hover:bg-cream-2/60"
    }`;

  const input = (k: keyof Form) =>
    `mt-2 block w-full border bg-white/60 px-4 py-3 text-[16px] text-ink outline-none transition-colors focus:border-gold-deep focus:bg-white ${
      errors[k] ? "border-error" : "border-ink/20"
    }`;

  if (ref) {
    return (
      <div className="border border-ink/15 bg-cream-2/50">
        <div className="border-b border-ink/15 px-6 py-6 sm:px-10">
          <span className="flex h-11 w-11 items-center justify-center bg-ink text-gold" aria-hidden><Check className="h-5 w-5" /></span>
          <h2 ref={headingRef} tabIndex={-1} className="mt-6 font-serif text-3xl outline-none sm:text-4xl">Your consultation request is in.</h2>
          <p className="mt-3 text-muted-l">Reference <span className="font-medium text-ink">{ref}</span></p>
        </div>
        <dl className="grid gap-px bg-ink/10 sm:grid-cols-2">
          {[
            ["Matter", area?.title],
            ["Timing", urgency?.label],
            ["When", `${longDate(f.date)} at ${f.time}`],
            ["Where", f.format === "office" ? "Sandton office" : "Video call"],
            ["Attorney", attorney ? `${attorney.name}, ${attorney.role.toLowerCase()}` : "Allocated on confirmation"],
            ["Fee", "R1 500 excl. VAT, 45 minutes"],
          ].map(([k, v]) => (
            <div key={k} className="bg-cream px-6 py-4 sm:px-10">
              <dt className="text-[12px] font-medium uppercase tracking-[0.16em] text-muted-l">{k}</dt>
              <dd className="mt-1">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="px-6 py-6 sm:px-10">
          <p className="font-serif text-xl">What happens next</p>
          <ol className="mt-4 space-y-3 text-[15px] leading-relaxed text-muted-l">
            <li className="flex gap-3"><span className="diamond" aria-hidden />We confirm the time by email within one working day.</li>
            <li className="flex gap-3"><span className="diamond" aria-hidden />You receive a short fee agreement to sign before the consultation.</li>
            <li className="flex gap-3"><span className="diamond" aria-hidden />Bring or send any letters, contracts or court papers you have.</li>
          </ol>
          <p className="mt-8 border-l-2 border-gold-deep bg-cream px-4 py-3 text-sm leading-relaxed text-muted-l">
            Kestrel Attorneys Inc. is a concept website by CodeLab One. Nothing you entered has been sent or stored.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/" className="btn bg-ink text-paper hover:bg-ink-2">Back to home</Link>
            <button type="button" onClick={() => { setF(EMPTY); setStep(0); setRef(null); }} className="btn-line-light">Start a new request</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <ol className="grid grid-cols-4 gap-2 text-[11px] font-medium uppercase tracking-[0.14em] sm:gap-4 sm:text-[12px]" aria-label="Booking progress">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined} className={`border-t-2 pt-3 ${i <= step ? "border-gold-deep text-ink" : "border-ink/15 text-muted-l"}`}>
            <span className="hidden sm:inline">{s}</span>
            <span className="sm:hidden">{i + 1}</span>
          </li>
        ))}
      </ol>

      <form
        className="mt-10"
        noValidate
        onSubmit={(e) => { e.preventDefault(); if (step < 3) next(); else submit(); }}
      >
        <h2 ref={headingRef} tabIndex={-1} className="font-serif text-3xl outline-none sm:text-4xl">
          {["What is it about?", "When suits you?", "How do we reach you?", "Check and confirm"][step]}
        </h2>

        {step === 0 && (
          <div className="mt-8 space-y-10">
            <fieldset id="field-area" tabIndex={-1} aria-describedby={errors.area ? "err-area" : undefined} className="outline-none">
              <legend className="text-sm font-medium uppercase tracking-[0.14em] text-muted-l">Practice area</legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {PRACTICE_AREAS.map((a) => (
                  <button key={a.slug} type="button" aria-pressed={f.area === a.slug} onClick={() => set("area", a.slug)} className={choice(f.area === a.slug)}>
                    <span><span className="mr-2 font-serif text-gold-deep">{a.numeral}.</span>{a.title}</span>
                    {f.area === a.slug && <Check className="h-4 w-4 shrink-0 text-gold-deep" />}
                  </button>
                ))}
              </div>
              {err("area")}
            </fieldset>
            <fieldset id="field-urgency" tabIndex={-1} aria-describedby={errors.urgency ? "err-urgency" : undefined} className="outline-none">
              <legend className="text-sm font-medium uppercase tracking-[0.14em] text-muted-l">How soon</legend>
              <div className="mt-4 grid gap-3">
                {MATCHER_URGENCY.map((u) => (
                  <button key={u.id} type="button" aria-pressed={f.urgency === u.id} onClick={() => set("urgency", u.id)} className={choice(f.urgency === u.id)}>
                    <span>{u.label}</span>
                    {f.urgency === u.id && <Check className="h-4 w-4 shrink-0 text-gold-deep" />}
                  </button>
                ))}
              </div>
              {err("urgency")}
            </fieldset>
            <div>
              <label htmlFor="field-summary" className="text-sm font-medium uppercase tracking-[0.14em] text-muted-l">A short description <span className="normal-case tracking-normal">(optional)</span></label>
              <textarea id="field-summary" rows={4} maxLength={600} value={f.summary} onChange={(e) => set("summary", e.target.value)} className={input("summary")} placeholder="Two or three sentences is plenty." />
              <p className="mt-2 text-sm text-muted-l">Please leave out ID numbers, account numbers and other sensitive details. We cover those in the consultation.</p>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="mt-8 space-y-10">
            <fieldset>
              <legend className="text-sm font-medium uppercase tracking-[0.14em] text-muted-l">Where</legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {([["office", "At our Sandton office", Building2], ["video", "By video call", Video]] as const).map(([v, label, Icon]) => (
                  <button key={v} type="button" aria-pressed={f.format === v} onClick={() => set("format", v)} className={choice(f.format === v)}>
                    <span className="flex items-center gap-3"><Icon className="h-4 w-4 text-gold-deep" />{label}</span>
                    {f.format === v && <Check className="h-4 w-4 shrink-0 text-gold-deep" />}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset id="field-date" tabIndex={-1} aria-describedby={errors.date ? "err-date" : undefined} className="outline-none">
              <legend className="text-sm font-medium uppercase tracking-[0.14em] text-muted-l">Day</legend>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
                {days.map((d) => {
                  const v = iso(d);
                  const on = f.date === v;
                  return (
                    <button key={v} type="button" aria-pressed={on} onClick={() => set("date", v)} className={`border px-3 py-3 text-center transition-colors ${on ? "border-gold-deep bg-cream-2" : "border-ink/15 hover:border-gold-deep"}`}>
                      <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-muted-l">{d.toLocaleDateString("en-ZA", { weekday: "short" })}</span>
                      <span className="mt-1 block font-serif text-2xl">{d.getDate()}</span>
                      <span className="block text-[12px] text-muted-l">{d.toLocaleDateString("en-ZA", { month: "short" })}</span>
                    </button>
                  );
                })}
              </div>
              {err("date")}
            </fieldset>
            <fieldset id="field-time" tabIndex={-1} aria-describedby={errors.time ? "err-time" : undefined} className="outline-none">
              <legend className="text-sm font-medium uppercase tracking-[0.14em] text-muted-l">Time</legend>
              <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
                {TIMES.map((t) => (
                  <button key={t} type="button" aria-pressed={f.time === t} onClick={() => set("time", t)} className={`border px-3 py-3 text-center text-[15px] transition-colors ${f.time === t ? "border-gold-deep bg-cream-2" : "border-ink/15 hover:border-gold-deep"}`}>
                    {t}
                  </button>
                ))}
              </div>
              {err("time")}
              <p className="mt-3 text-sm text-muted-l">Consultations last 45 minutes. Times are South African Standard Time.</p>
            </fieldset>
          </div>
        )}

        {step === 2 && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="field-name" className="text-sm font-medium uppercase tracking-[0.14em] text-muted-l">Full name</label>
              <input id="field-name" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} className={input("name")} />
              {err("name")}
            </div>
            <div>
              <label htmlFor="field-email" className="text-sm font-medium uppercase tracking-[0.14em] text-muted-l">Email</label>
              <input id="field-email" type="email" autoComplete="email" inputMode="email" value={f.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "err-email" : undefined} className={input("email")} />
              {err("email")}
            </div>
            <div>
              <label htmlFor="field-phone" className="text-sm font-medium uppercase tracking-[0.14em] text-muted-l">Mobile number</label>
              <input id="field-phone" type="tel" autoComplete="tel" inputMode="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "err-phone" : undefined} className={input("phone")} />
              {err("phone")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="field-company" className="text-sm font-medium uppercase tracking-[0.14em] text-muted-l">Company <span className="normal-case tracking-normal">(optional)</span></label>
              <input id="field-company" autoComplete="organization" value={f.company} onChange={(e) => set("company", e.target.value)} className={input("company")} />
            </div>
            <div className="sm:col-span-2">
              <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-relaxed">
                <input id="field-consent" type="checkbox" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "err-consent" : undefined} className="mt-1 h-4 w-4 shrink-0 accent-[#7A5C2A]" />
                <span>I agree that Kestrel Attorneys Inc. may use these details to arrange my consultation, as set out in the <Link href="/privacy" className="text-gold-deep underline underline-offset-2">privacy notice</Link>.</span>
              </label>
              {err("consent")}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="mt-8">
            <dl className="border-t-2 border-gold-deep">
              {[
                ["Matter", area?.title, 0],
                ["Timing", urgency?.label, 0],
                ["Description", f.summary || "None given", 0],
                ["When", `${longDate(f.date)} at ${f.time}`, 1],
                ["Where", f.format === "office" ? "Sandton office" : "Video call", 1],
                ["Name", f.name, 2],
                ["Contact", `${f.email}, ${f.phone}`, 2],
              ].map(([k, v, s]) => (
                <div key={k as string} className="grid grid-cols-[7rem_1fr_auto] items-start gap-4 border-b border-ink/15 py-4 sm:grid-cols-[10rem_1fr_auto]">
                  <dt className="text-[12px] font-medium uppercase tracking-[0.14em] text-muted-l">{k}</dt>
                  <dd className="break-words">{v}</dd>
                  <button type="button" onClick={() => setStep(s as number)} className="hit-sm text-sm text-gold-deep underline underline-offset-2 hover:text-ink">Change</button>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[15px] leading-relaxed text-muted-l">
              The initial consultation is a fixed R1 500 excluding VAT for 45 minutes. {urgency?.id === "urgent" && urgency.note}
            </p>
          </div>
        )}

        <div className="mt-12 flex items-center justify-between gap-4 border-t border-ink/15 pt-6">
          {step > 0 ? (
            <button type="button" onClick={() => setStep((s) => s - 1)} className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.14em] text-muted-l hover:text-ink">
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
          ) : <span />}
          <button type="submit" className="btn bg-ink text-paper hover:bg-ink-2">
            {step < 3 ? "Continue" : "Request consultation"} <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
