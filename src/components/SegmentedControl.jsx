import './SegmentedControl.css';

/**
 * Reusable segmented control supporting both tablist and radiogroup semantics.
 */
export function SegmentedControl({
  options,
  value,
  onChange,
  ariaLabel,
  mode = 'tabs',
  variant = 'white',
  className = '',
}) {
  const isTabs = mode === 'tabs';

  return (
    <div
      role={isTabs ? 'tablist' : 'radiogroup'}
      aria-label={ariaLabel}
      className={`segmented segmented--${variant} ${className}`.trim()}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {options.map((option) => {
        const active = option.id === value;
        const roleProps = isTabs
          ? { role: 'tab', 'aria-selected': active }
          : { role: 'radio', 'aria-checked': active };

        return (
          <button
            key={option.id}
            type="button"
            {...roleProps}
            onClick={() => onChange(option.id)}
            className={`segmented__option${active ? ' segmented__option--active' : ''}`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
