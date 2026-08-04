import Reveal from "./Reveal";
import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <Reveal as="p" className="section-label">09 — Contact</Reveal>
      <Reveal as="h2" className="contact__title" delay={0.05}>
        Let&apos;s ship <span className="italic">something great.</span>
      </Reveal>
      <Reveal delay={0.1}>
        <a href={`mailto:${profile.email}`} className="contact__mail magnetic" data-cursor="Email">
          {profile.email}
        </a>
      </Reveal>
      <Reveal className="contact__links" delay={0.15}>
        <a href={profile.resumeUrl} download={profile.resumeFile} data-cursor="Download">Resume ↓</a>
        <a href={profile.linkedin} target="_blank" rel="noopener" data-cursor>LinkedIn ↗</a>
        <a href={`tel:${profile.phoneHref}`} data-cursor>{profile.phone}</a>
        <a href={`mailto:${profile.email}`} data-cursor>Email</a>
      </Reveal>
    </section>
  );
}
