import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-ink px-6 pt-24 text-center text-white">
      <div>
        <p className="eyebrow text-sun">404</p>
        <h1 className="display-lg mt-3">This slide leads nowhere</h1>
        <p className="mt-4 text-white/70">The page you were looking for doesn&rsquo;t exist.</p>
        <Link href="/" className="btn btn-red mt-8">Back to Home</Link>
      </div>
    </section>
  );
}
