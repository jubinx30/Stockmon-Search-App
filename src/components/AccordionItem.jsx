import { ChevronDown } from 'lucide-react';
import './AccordionItem.css';

/**
 * Expandable accordion card used for service partnership models.
 */
export function AccordionItem({ num, title, tag, body, isOpen, onToggle }) {
  return (
    <div className={`accordion-item${isOpen ? ' accordion-item--open' : ''}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="accordion-item__trigger"
      >
        <span className="accordion-item__num">{num}</span>
        <span className="accordion-item__meta">
          <span className="accordion-item__title">{title}</span>
          <span className="accordion-item__tag">{tag}</span>
        </span>
        <span className="accordion-item__chevron" aria-hidden="true">
          <ChevronDown size={16} strokeWidth={2.4} />
        </span>
      </button>
      {isOpen && <p className="accordion-item__body">{body}</p>}
    </div>
  );
}
