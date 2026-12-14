import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-ink-950 text-white">
      <div className="container-x pt-24 text-center">
        <p className="eyebrow justify-center text-gold-300">404</p>
        <h1 className="display mt-5 text-5xl sm:text-7xl">This page has moved on</h1>
        <p className="mx-auto mt-5 max-w-md text-white/60">The page you are looking for doesn’t exist. Let’s get you back to UK Mall.</p>
        <Link href="/" className="btn-gold mt-10">Back to Home</Link>
      </div>
    </section>
  );
}
