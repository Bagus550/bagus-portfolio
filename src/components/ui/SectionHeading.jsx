export default function SectionHeading({ number, eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <div className="section-heading__meta">
        <span className="mono">{number}</span>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <div className="section-heading__content">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}