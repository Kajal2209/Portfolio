import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <section style={{ minHeight: "70svh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", gap: "1.2rem" }}>
        <p className="section-label">404</p>
        <h1 className="section-title" style={{ fontFamily: "var(--display)", fontSize: "var(--step-3)", lineHeight: 0.95 }}>
          This page shipped elsewhere.
        </h1>
        <Link href="/" className="hero__pill magnetic" data-cursor="Home" style={{ marginTop: "1rem" }}>
          ← Back to home
        </Link>
      </section>
    </main>
  );
}
