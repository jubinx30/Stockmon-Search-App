import './StatCard.css';

/**
 * Stat tile card displaying a prominent metric value and descriptive label.
 */
export function StatCard({ value, label }) {
  return (
    <div className="stat-card">
      <span className="stat-card__value">{value}</span>
      <span className="stat-card__label">{label}</span>
    </div>
  );
}
