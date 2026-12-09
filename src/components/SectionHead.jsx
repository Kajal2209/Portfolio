import Reveal from "./Reveal";

// Split section header from the reference: eyebrow + title left, short intro right.
export default function SectionHead({ eyebrow, title, children }) {
  return (
    <Reveal as="header" className="section-head">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="title">{title}</h2>
      </div>
      {children && <p className="section-head__intro">{children}</p>}
    </Reveal>
  );
}
