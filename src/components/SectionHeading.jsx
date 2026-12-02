import { Link } from 'react-router-dom';
import './SectionHeading.css';

/**
 * Consistent page or section heading with optional eyebrow, subtitle, or action link.
 */
export function SectionHeading({
  as = 'h1',
  eyebrow,
  title,
  subtitle,
  actionLabel,
  actionTo,
  className = '',
}) {
  const HeadingTag = as;
  const isRow = Boolean(actionLabel && actionTo);

  return (
    <div
      className={`section-heading${isRow ? ' section-heading--row' : ''} ${className}`.trim()}
    >
      {eyebrow && <span className="section-heading__eyebrow">{eyebrow}</span>}
      <HeadingTag
        className={as === 'h1' ? 'section-heading__h1' : 'section-heading__h2'}
      >
        {title}
      </HeadingTag>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
      {isRow && (
        <Link to={actionTo} className="section-heading__action">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
