import Link from "next/link";

export const metadata = {
  title: { absolute: "Page not found · Kajal Paliwal" },
  description: "This page doesn't exist. Head back to Kajal Paliwal's portfolio.",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main id="main">
      <section className="notfound">
        <div className="wrap">
          <p className="label">404</p>
          <h1 className="section-title">This page doesn&apos;t exist.</h1>
          <p className="notfound-links">
            <Link href="/" className="more">← Back to home</Link>
            <Link href="/#work" className="more">See my AI work</Link>
            <Link href="/blog" className="more">Read the blog</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
