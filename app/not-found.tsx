import Link from "next/link";
import KestrelMark from "@/components/symbol";

export default function NotFound() {
  return (
    <main className="flex min-h-[80svh] items-center bg-ink">
      <div className="mx-auto max-w-page px-5 pt-28 text-center lg:px-8">
        <KestrelMark className="mx-auto h-12 w-auto text-gold" />
        <p className="label mt-10 text-gold">Page not found</p>
        <h1 className="mt-6 font-serif text-5xl text-paper">This page does not exist.</h1>
        <p className="mx-auto mt-5 max-w-md text-lg font-light text-muted-d">It may have moved, or the link may be out of date.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-gold">Back to home</Link>
          <Link href="/practice-areas" className="btn-line-dark">Practice areas</Link>
        </div>
      </div>
    </main>
  );
}
