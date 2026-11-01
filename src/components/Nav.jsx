import Link from "next/link";

const LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#method", label: "How I build" },
  { href: "/#experience", label: "Experience" },
  { href: "/blog", label: "Writing" },
];

export default function Nav() {
  return (
    <header className="nav">
      <Link href="/" className="nav__mark">Kajal Paliwal</Link>
      <nav className="nav__links" aria-label="Primary">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="hide-sm">{l.label}</Link>
        ))}
        <Link href="/#contact" className="nav__cta">Contact</Link>
      </nav>
    </header>
  );
}
