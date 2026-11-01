import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <section className="notfound">
        <div className="wrap">
          <p className="label">404</p>
          <h1 className="section-title">This page doesn&apos;t exist.</h1>
          <Link href="/" className="more">← Back to home</Link>
        </div>
      </section>
    </main>
  );
}
