import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { SegmentedControl } from '../components/SegmentedControl';
import { PROCESS_PHASES } from '../data/process';
import './ProcessPage.css';

/**
 * Search process screen with 4-phase segmented control, progress bar,
 * numbered vertical timeline, and 100-day replacement guarantee callout.
 */
export function ProcessPage() {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const current = PROCESS_PHASES[phaseIdx];
  const isFirst = phaseIdx === 0;
  const isLast = phaseIdx === PROCESS_PHASES.length - 1;
  const progressPercent = (phaseIdx + 1) * 25;

  const tabOptions = PROCESS_PHASES.map((phase) => ({
    id: phase.id,
    label: phase.short,
  }));

  const handleTabChange = (id) => {
    const nextIdx = PROCESS_PHASES.findIndex((p) => p.id === id);
    if (nextIdx !== -1) {
      setPhaseIdx(nextIdx);
    }
  };

  return (
    <div>
      <div className="process-intro">
        <SectionHeading
          as="h1"
          eyebrow="Search process"
          title="From first call to a guaranteed hire"
        />
      </div>

      <SegmentedControl
        options={tabOptions}
        value={current.id}
        onChange={handleTabChange}
        ariaLabel="Search phases"
        mode="tabs"
        variant="white"
        className="process-tabs"
      />

      <div className="process-summary-wrap">
        <div className="process-summary">
          <div aria-hidden="true" className="process-summary__circle" />
          <div className="process-summary__meta">
            <span className="process-summary__phase">
              PHASE {phaseIdx + 1} OF {PROCESS_PHASES.length}
            </span>
            <span className="process-summary__count">
              {current.steps.length} steps
            </span>
          </div>
          <h2 className="process-summary__title">{current.title}</h2>
          <p className="process-summary__intro">{current.intro}</p>
          <div className="process-summary__track">
            <div
              className="process-summary__bar"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="process-timeline">
        {current.steps.map((step, index) => (
          <div key={step.title} className="process-step">
            <div className="process-step__rail">
              <span className="process-step__num">{index + 1}</span>
              <span className="process-step__line" aria-hidden="true" />
            </div>
            <div className="process-step__card">
              <span className="process-step__title">{step.title}</span>
              <span className="process-step__body">{step.body}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="process-nav">
        {!isFirst && (
          <button
            type="button"
            onClick={() => setPhaseIdx((prev) => Math.max(0, prev - 1))}
            className="process-nav__back"
          >
            Back
          </button>
        )}
        {!isLast ? (
          <button
            type="button"
            onClick={() =>
              setPhaseIdx((prev) => Math.min(PROCESS_PHASES.length - 1, prev + 1))
            }
            className="process-nav__next"
          >
            Next phase
          </button>
        ) : (
          <Link to="/contact" className="process-nav__cta">
            Start a search
          </Link>
        )}
      </div>

      <div className="process-guarantee-wrap">
        <div className="process-guarantee">
          <div className="process-guarantee__icon">
            <ShieldCheck size={24} strokeWidth={1.9} aria-hidden="true" />
          </div>
          <div className="process-guarantee__text">
            <span className="process-guarantee__title">
              100-day replacement guarantee
            </span>
            <span className="process-guarantee__body">
              Open communication with you and the candidate until the guarantee
              ends.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
