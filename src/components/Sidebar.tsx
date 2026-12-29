import React from 'react';
import { Check, Compass, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { CourseStep, ProjectProfile } from '../types';

interface SidebarProps {
  steps: CourseStep[];
  activeStepIndex: number;
  checkedItems: Record<string, boolean>;
  profile: ProjectProfile;
  isOpenMobile: boolean;
  onSelectStep: (index: number) => void;
  onCloseMobile: () => void;
  onOpenPersonalize: () => void;
  onResetProgress: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  steps,
  activeStepIndex,
  checkedItems,
  profile,
  isOpenMobile,
  onSelectStep,
  onCloseMobile,
  onOpenPersonalize,
  onResetProgress,
}) => {
  const totalChecks = steps.reduce((sum, s) => sum + s.checklist.length, 0);
  const completedChecks = steps.reduce(
    (sum, s) => sum + s.checklist.filter((item) => checkedItems[item.id]).length,
    0
  );
  const progressPct = totalChecks > 0 ? Math.round((completedChecks / totalChecks) * 100) : 0;

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpenMobile ? 'open' : ''}`}
        onClick={onCloseMobile}
      />
      <aside className={`sidebar ${isOpenMobile ? 'open' : ''}`} aria-label="Course steps">
        <div className="sidebar-header">
          <div className="brand-eyebrow">
            <Compass size={13} />
            Program Manager&apos;s Playbook
          </div>
          <h1 className="brand-title">Coding in the Age of AI</h1>
          <p className="brand-subtitle">
            Universal Mobile + Web &middot; Step-by-Step Interactive Course
          </p>
        </div>

        <div className="progress-box">
          <div className="progress-row">
            <span>Checklist Progress</span>
            <span>
              {completedChecks}/{totalChecks} ({progressPct}%)
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          <button type="button" className="profile-chip" onClick={onOpenPersonalize}>
            <div className="profile-chip-meta">
              <span className="profile-chip-label">Your Project Brief</span>
              <span className="profile-chip-value">
                {profile.appName.trim() || 'Click to personalize prompts'}
              </span>
            </div>
            <SlidersHorizontal size={15} color="#57534e" />
          </button>
        </div>

        <nav className="step-nav">
          {steps.map((step, index) => {
            const doneCount = step.checklist.filter((c) => checkedItems[c.id]).length;
            const totalCount = step.checklist.length;
            const isComplete = doneCount === totalCount && totalCount > 0;
            const isActive = index === activeStepIndex;

            return (
              <button
                key={step.id}
                type="button"
                className={`step-nav-item ${isActive ? 'active' : ''} ${
                  isComplete ? 'completed' : ''
                }`}
                onClick={() => {
                  onSelectStep(index);
                  onCloseMobile();
                }}
              >
                <span className="step-badge">
                  {isComplete ? <Check size={13} strokeWidth={2.8} /> : step.number}
                </span>
                <div className="step-nav-text">
                  <div className="step-nav-title">{step.shortTitle}</div>
                  <div className="step-nav-count">
                    {doneCount}/{totalCount} checks complete
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
            Saved in browser
          </span>
          <button type="button" className="reset-btn" onClick={onResetProgress}>
            <RotateCcw size={12} />
            Reset
          </button>
        </div>
      </aside>
    </>
  );
};
