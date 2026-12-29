import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckSquare,
  Compass,
  SlidersHorizontal,
  Terminal,
} from 'lucide-react';
import { CourseStep, ProjectProfile } from '../types';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { PromptCard, renderPromptText } from './PromptCard';

interface StepViewProps {
  step: CourseStep;
  stepIndex: number;
  totalSteps: number;
  profile: ProjectProfile;
  checkedItems: Record<string, boolean>;
  sentPrompts: Record<string, boolean>;
  onToggleCheck: (id: string) => void;
  onTogglePromptSent: (id: string) => void;
  onOpenPersonalize: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const StepView: React.FC<StepViewProps> = ({
  step,
  stepIndex,
  totalSteps,
  profile,
  checkedItems,
  sentPrompts,
  onToggleCheck,
  onTogglePromptSent,
  onOpenPersonalize,
  onPrev,
  onNext,
}) => {
  const doneCount = step.checklist.filter((c) => checkedItems[c.id]).length;
  const totalCount = step.checklist.length;
  const allDone = doneCount === totalCount && totalCount > 0;
  const isPersonalized = Boolean(profile.appName.trim());

  return (
    <div className="step-container">
      {/* Personalization Banner */}
      <div className={`personalize-banner ${isPersonalized ? 'personalized' : 'unpersonalized'}`}>
        <div className="personalize-banner-info">
          <div className="personalize-icon">
            <SlidersHorizontal size={18} />
          </div>
          <div>
            {!isPersonalized && (
              <div className="personalize-badge">Start Here &middot; Takes 30 Seconds</div>
            )}
            <div className="personalize-banner-title">
              {isPersonalized
                ? `Customizing prompts for "${profile.appName.trim()}"`
                : 'Personalize every prompt in this playbook for your app'}
            </div>
            <div className="personalize-banner-sub">
              {isPersonalized
                ? `Agent: ${profile.agent} — click edit anytime to update your brief.`
                : 'Add your app name, 1-sentence idea, and AI agent once — all 11 steps update automatically.'}
            </div>
          </div>
        </div>
        <button
          type="button"
          className={isPersonalized ? 'btn-secondary' : 'btn-banner-cta'}
          onClick={onOpenPersonalize}
        >
          {isPersonalized ? (
            'Edit Brief'
          ) : (
            <>
              Personalize Prompts
              <ArrowRight size={15} />
            </>
          )}
        </button>
      </div>

      {/* Header */}
      <div className="step-meta-row">
        <span className="phase-pill">
          Step {step.number} &middot; {step.phaseTag}
        </span>
        <span className="meta-dot">&bull;</span>
        <span className="read-time">{step.readTime}</span>
      </div>

      <h1 className="step-title">{step.title}</h1>
      <p className="step-subtitle">{step.subtitle}</p>

      {/* Program Manager Principle */}
      <div className="pm-principle">
        <div className="pm-principle-label">
          <Compass size={14} />
          The Program Manager Mental Model
        </div>
        <p className="pm-principle-text">{step.pmPrinciple}</p>
      </div>

      {/* Plain-English Sections */}
      {step.sections.map((section, idx) => (
        <section className="content-section" key={idx}>
          {section.heading && <h2>{section.heading}</h2>}
          {section.paragraphs.map((para, pIdx) => (
            <p key={pIdx}>{para}</p>
          ))}
        </section>
      ))}

      {/* Optional Visual Architecture Diagram */}
      {step.diagram && <ArchitectureDiagram variant={step.diagram} />}

      {/* Optional Reference Tables */}
      {step.tables?.map((table, tIdx) => (
        <div className="table-card" key={tIdx}>
          <div className="table-card-title">{table.title}</div>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  {table.headers.map((h, hIdx) => (
                    <th key={hIdx}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {/* What You Don't Know You Don't Know */}
      <div className="block-header">
        <AlertTriangle size={19} color="#b45309" />
        <h3>What You Don&apos;t Know You Don&apos;t Know</h3>
      </div>
      <div className="risk-list">
        {step.risks.map((risk, rIdx) => (
          <div className="risk-card" key={rIdx}>
            <div className="risk-title">{renderPromptText(risk.title, profile)}</div>
            <p className="risk-detail">{renderPromptText(risk.detail, profile)}</p>
          </div>
        ))}
      </div>

      {/* Copy-Paste Agent Prompts */}
      <div className="block-header">
        <Terminal size={19} color="#1d4e3e" />
        <h3>Copy-Paste Prompts for Your Agent</h3>
      </div>
      <div className="prompt-stack">
        {step.prompts.map((prompt) => (
          <PromptCard
            key={prompt.id}
            prompt={prompt}
            profile={profile}
            isSent={Boolean(sentPrompts[prompt.id])}
            onToggleSent={onTogglePromptSent}
          />
        ))}
      </div>

      {/* PM Exit Checklist */}
      <div className="checklist-card">
        <div className="checklist-top">
          <div>
            <h3>
              <CheckSquare size={19} color="#1d4e3e" />
              PM Exit Checklist — Before Moving On
            </h3>
            <p>
              Verify you asked your agent everything needed for Step {step.number} before advancing.
            </p>
          </div>
          <span className={`checklist-status-pill ${allDone ? 'done' : ''}`}>
            {allDone ? 'Step Complete' : `${doneCount} of ${totalCount} verified`}
          </span>
        </div>

        <div className="checklist-items">
          {step.checklist.map((item) => {
            const isChecked = Boolean(checkedItems[item.id]);
            return (
              <div
                key={item.id}
                role="checkbox"
                aria-checked={isChecked}
                tabIndex={0}
                className={`check-row ${isChecked ? 'checked' : ''}`}
                onClick={() => onToggleCheck(item.id)}
                onKeyDown={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    onToggleCheck(item.id);
                  }
                }}
              >
                <div className="check-box">
                  {isChecked && <Check size={13} strokeWidth={3} />}
                </div>
                <div>
                  <div className="check-text">{item.text}</div>
                  <div className="check-why">{item.why}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Prev / Next Navigation */}
      <div className="step-footer-nav">
        <button
          type="button"
          className="nav-prev-btn"
          disabled={stepIndex === 0}
          onClick={onPrev}
        >
          <ArrowLeft size={16} />
          Previous Step
        </button>

        {stepIndex < totalSteps - 1 ? (
          <button type="button" className="btn-primary" onClick={onNext}>
            Continue to Step {step.number + 1}
            <ArrowRight size={16} />
          </button>
        ) : (
          <button type="button" className="btn-primary" onClick={onPrev}>
            Review Previous Step
          </button>
        )}
      </div>
    </div>
  );
};
