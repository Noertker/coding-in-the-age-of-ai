import React, { useRef } from 'react';
import {
  Check,
  Compass,
  Download,
  RotateCcw,
  SlidersHorizontal,
  Upload,
} from 'lucide-react';
import { PLAYBOOK_LAST_UPDATED, PLAYBOOK_STACK_VERSIONS } from '../data/courseSteps';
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
  onExportProgress: () => void;
  onImportProgress: (file: File) => void;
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
  onExportProgress,
  onImportProgress,
  onResetProgress,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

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
            Universal Mobile + Web &middot; Interactive Course
          </p>
          <div className="version-stamp">
            Updated {PLAYBOOK_LAST_UPDATED} &middot; {PLAYBOOK_STACK_VERSIONS}
          </div>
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

          <button
            type="button"
            className={`profile-chip ${profile.appName.trim() ? '' : 'needs-setup'}`}
            onClick={onOpenPersonalize}
          >
            <div className="profile-chip-meta">
              <span className="profile-chip-label">
                Project Brief &middot; {profile.agent === 'Any AI Coding Agent' ? 'Any Agent' : profile.agent}
              </span>
              <span className="profile-chip-value">
                {profile.appName.trim() || 'Set your app & agent'}
              </span>
            </div>
            {profile.appName.trim() ? (
              <SlidersHorizontal size={15} color="#57534e" />
            ) : (
              <span className="profile-setup-pill">Set up</span>
            )}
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
          <div className="storage-note">
            Saved in this browser &middot; export JSON to switch devices
          </div>
          <div className="footer-actions">
            <button
              type="button"
              className="reset-btn"
              onClick={onExportProgress}
              title="Download your progress and project brief as a JSON file"
            >
              <Download size={12} />
              Export
            </button>
            <button
              type="button"
              className="reset-btn"
              onClick={() => fileInputRef.current?.click()}
              title="Restore progress from an exported JSON file"
            >
              <Upload size={12} />
              Import
            </button>
            <button
              type="button"
              className="reset-btn"
              onClick={onResetProgress}
              title="Clear all checkboxes and sent prompt markers"
            >
              <RotateCcw size={12} />
              Reset
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              style={{ display: 'none' }}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  onImportProgress(file);
                  e.target.value = '';
                }
              }}
            />
          </div>
        </div>
      </aside>
    </>
  );
};
