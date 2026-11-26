import Link from "next/link";
import { profile, showDrafts, testimonial } from "@/lib/data";
import { Icon } from "./Icons";

export default function Contact() {
  const showQuote = testimonial || showDrafts;

  return (
    <section className="band contact" id="contact">
      <div className={`wrap contact__grid${showQuote ? "" : " contact__grid--two"}`}>
        <div>
          <p className="eyebrow">Let&apos;s work together</p>
          <h2 className="contact__title">Hiring for a product role?</h2>
          <p className="muted">
            I&apos;m open to Product Manager and AI PM roles. Tell me about the problem
            you&apos;re solving.
          </p>
          <a href={`mailto:${profile.email}`} className="btn btn--primary btn--sm">
            Get in touch <Icon name="arrow" size={16} />
          </a>
        </div>

        {showQuote && (
          <figure className="quote">
            <Icon name="quote" size={34} className="quote__mark" />
            {testimonial ? (
              <>
                <blockquote>{testimonial.quote}</blockquote>
                <figcaption><b>{testimonial.name}</b><span>{testimonial.title}</span></figcaption>
              </>
            ) : (
              <blockquote className="muted">
                Testimonial coming. Add one in data.js; this card is hidden on the live site until then.
              </blockquote>
            )}
          </figure>
        )}

        <div>
          <p className="eyebrow">Find me</p>
          <div className="socials">
            <a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">
              <Icon name="linkedin" size={20} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Icon name="mail" size={20} />
            </a>
          </div>
          <ul className="contact__list">
            <li><Icon name="mail" size={18} /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><Icon name="phone" size={18} /><a href={`tel:${profile.phoneHref}`}>{profile.phone}</a></li>
          </ul>
          <Link href="/blog" className="project__link">Read my writing <Icon name="arrow" size={15} /></Link>
        </div>
      </div>
    </section>
  );
}
