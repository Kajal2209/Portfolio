import { profile } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <span>© {year} {profile.name}</span>
      <a href={profile.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
    </footer>
  );
}
