import React, { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { AGENT_OPTIONS, COURSE_STEPS } from './data/courseSteps';
import { PersonalizeModal } from './components/PersonalizeModal';
import { Sidebar } from './components/Sidebar';
import { StepView } from './components/StepView';
import { AgentOption, ProjectProfile } from './types';

const STORAGE_KEYS = {
  step: 'ciai_active_step_v1',
  checks: 'ciai_checked_items_v1',
  sent: 'ciai_sent_prompts_v1',
  profile: 'ciai_profile_v1',
};

const DEFAULT_PROFILE: ProjectProfile = {
  appName: '',
  appIdea: '',
  agent: 'Any AI Coding Agent',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const App: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(() => {
    const saved = loadJson<number>(STORAGE_KEYS.step, 0);
    return saved >= 0 && saved < COURSE_STEPS.length ? saved : 0;
  });

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() =>
    loadJson(STORAGE_KEYS.checks, {})
  );

  const [sentPrompts, setSentPrompts] = useState<Record<string, boolean>>(() =>
    loadJson(STORAGE_KEYS.sent, {})
  );

  const [profile, setProfile] = useState<ProjectProfile>(() =>
    loadJson(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPersonalizeOpen, setIsPersonalizeOpen] = useState(false);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.step, JSON.stringify(activeStepIndex));
  }, [activeStepIndex]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.checks, JSON.stringify(checkedItems));
  }, [checkedItems]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.sent, JSON.stringify(sentPrompts));
  }, [sentPrompts]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
  }, [profile]);

  const handleSelectStep = (index: number) => {
    setActiveStepIndex(index);
    window.scrollTo(0, 0);
  };

  const handleToggleCheck = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleTogglePromptSent = (id: string) => {
    setSentPrompts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleExportProgress = () => {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      activeStepIndex,
      checkedItems,
      sentPrompts,
      profile,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'coding-in-the-age-of-ai-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportProgress = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (typeof parsed !== 'object' || parsed === null) {
          throw new Error('Invalid format');
        }
        if (
          typeof parsed.activeStepIndex === 'number' &&
          parsed.activeStepIndex >= 0 &&
          parsed.activeStepIndex < COURSE_STEPS.length
        ) {
          setActiveStepIndex(parsed.activeStepIndex);
        }
        if (parsed.checkedItems && typeof parsed.checkedItems === 'object') {
          setCheckedItems(parsed.checkedItems);
        }
        if (parsed.sentPrompts && typeof parsed.sentPrompts === 'object') {
          setSentPrompts(parsed.sentPrompts);
        }
        if (parsed.profile && typeof parsed.profile === 'object') {
          const agent: AgentOption = AGENT_OPTIONS.includes(parsed.profile.agent)
            ? parsed.profile.agent
            : 'Any AI Coding Agent';
          setProfile({
            appName: typeof parsed.profile.appName === 'string' ? parsed.profile.appName : '',
            appIdea: typeof parsed.profile.appIdea === 'string' ? parsed.profile.appIdea : '',
            agent,
          });
        }
      } catch {
        window.alert('Could not import that file—please select a JSON file exported from this playbook.');
      }
    };
    reader.readAsText(file);
  };

  const handleResetProgress = () => {
    if (window.confirm('Reset all checked items and sent prompts? Your project brief will be kept.')) {
      setCheckedItems({});
      setSentPrompts({});
      setActiveStepIndex(0);
    }
  };

  const activeStep = COURSE_STEPS[activeStepIndex];
  const totalChecks = COURSE_STEPS.reduce((s, step) => s + step.checklist.length, 0);
  const completedChecks = COURSE_STEPS.reduce(
    (s, step) => s + step.checklist.filter((c) => checkedItems[c.id]).length,
    0
  );

  return (
    <div className="app-shell">
      <header className="mobile-topbar">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={16} />
          Steps ({activeStep.number}/{COURSE_STEPS.length - 1})
        </button>
        <span className="mobile-progress-pill">
          {completedChecks}/{totalChecks} checks
        </span>
      </header>

      <Sidebar
        steps={COURSE_STEPS}
        activeStepIndex={activeStepIndex}
        checkedItems={checkedItems}
        profile={profile}
        isOpenMobile={isMobileMenuOpen}
        onSelectStep={handleSelectStep}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
        onOpenPersonalize={() => {
          setIsMobileMenuOpen(false);
          setIsPersonalizeOpen(true);
        }}
        onExportProgress={handleExportProgress}
        onImportProgress={handleImportProgress}
        onResetProgress={handleResetProgress}
      />

      <main className="main-content">
        <StepView
          step={activeStep}
          stepIndex={activeStepIndex}
          totalSteps={COURSE_STEPS.length}
          profile={profile}
          checkedItems={checkedItems}
          sentPrompts={sentPrompts}
          onToggleCheck={handleToggleCheck}
          onTogglePromptSent={handleTogglePromptSent}
          onOpenPersonalize={() => setIsPersonalizeOpen(true)}
          onPrev={() => handleSelectStep(Math.max(0, activeStepIndex - 1))}
          onNext={() =>
            handleSelectStep(Math.min(COURSE_STEPS.length - 1, activeStepIndex + 1))
          }
        />
      </main>

      <PersonalizeModal
        isOpen={isPersonalizeOpen}
        profile={profile}
        onSave={setProfile}
        onClose={() => setIsPersonalizeOpen(false)}
      />
    </div>
  );
};

export default App;
