/**
 * SectionTitle
 * Reusable editorial heading block used consistently across all portfolio sections.
 */
export default function SectionTitle({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <div className={`section-header section-header--${align} reveal`}>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-heading">{title}</h2>
      <div className="section-divider" aria-hidden="true" />
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
