"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BOOK_HREF, NAV } from "@/lib/content";

function Languages({ className = "" }: { className?: string }) {
  // Placeholder: Afrikaans and isiZulu versions are planned, only English is live.
  return (
    <div className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] ${className}`} aria-label="Language">
      <span className="text-gold" aria-current="true">EN</span>
      <span className="text-muted-d/60 cursor-not-allowed" title="Afrikaans version coming soon" aria-disabled="true">AF</span>
      <span className="text-muted-d/60 cursor-not-allowed" title="isiZulu version coming soon" aria-disabled="true">ZU</span>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);

  // Mobile menu: close on Escape, and stop the page scrolling behind it while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open]);

  // Close the menu if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid || open ? "bg-ink/95 backdrop-blur border-b border-ink-3" : "bg-transparent border-b border-transparent"}`}>
      <div className="mx-auto flex h-20 max-w-page items-center justify-between px-5 lg:px-8">
        <Link href="/" className="shrink-0" aria-label="Kestrel Attorneys Inc., home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/kestrel-logo-horizontal-reversed.svg" alt="Kestrel Attorneys Inc." width={246} height={44} className="h-9 w-auto sm:h-11 lg:h-9 xl:h-11" />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-9" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname.startsWith(n.href) ? "page" : undefined} className={`hit whitespace-nowrap text-[13px] font-medium uppercase tracking-[0.12em] transition-colors hover:text-gold-light xl:tracking-[0.14em] ${pathname.startsWith(n.href) ? "text-gold" : "text-paper/80"}`}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-8 lg:flex">
          <Languages className="hidden xl:flex" />
          <Link href={BOOK_HREF} className="btn-gold whitespace-nowrap px-5 py-3">Book a consultation</Link>
        </div>

        <button type="button" onClick={() => setOpen((o) => !o)} className="p-2 text-paper lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="max-h-[calc(100svh-5rem)] overflow-y-auto overscroll-contain border-t border-ink-3 bg-ink lg:hidden">
          <nav className="mx-auto flex max-w-page flex-col px-5 py-4" aria-label="Mobile">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-ink-3 py-4 font-serif text-2xl text-paper">
                {n.label}
              </Link>
            ))}
            <div className="flex items-center justify-between py-5">
              <Languages />
            </div>
            <Link href={BOOK_HREF} onClick={() => setOpen(false)} className="btn-gold mb-3 w-full">Book a consultation</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
