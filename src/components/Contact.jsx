import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <h2 className="contact__title">Hiring for an AI PM role? Let&apos;s talk.</h2>
        <a href={`mailto:${profile.email}`} className="contact__mail">{profile.email}</a>
        <div className="contact__links">
          <a href={profile.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
          <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
          <span>{profile.location}</span>
        </div>
      </div>
    </section>
  );
}
