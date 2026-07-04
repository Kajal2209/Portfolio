import { profile } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <span>© {year} {profile.name}</span>
      <span>Product Manager · AI Product · B2B SaaS</span>
      <a href={profile.linkedin} target="_blank" rel="noopener" data-cursor>LinkedIn ↗</a>
    </footer>
  );
}
