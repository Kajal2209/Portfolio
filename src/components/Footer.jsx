import { profile } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <span>© {year} {profile.name}. All rights reserved.</span>
        <span>Product Manager · AI products · {profile.location}</span>
      </div>
    </footer>
  );
}
