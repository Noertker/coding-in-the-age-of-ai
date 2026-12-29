import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AGENT_OPTIONS } from '../data/courseSteps';
import { AgentOption, ProjectProfile } from '../types';

interface PersonalizeModalProps {
  isOpen: boolean;
  profile: ProjectProfile;
  onSave: (next: ProjectProfile) => void;
  onClose: () => void;
}

export const PersonalizeModal: React.FC<PersonalizeModalProps> = ({
  isOpen,
  profile,
  onSave,
  onClose,
}) => {
  const [appName, setAppName] = useState(profile.appName);
  const [appIdea, setAppIdea] = useState(profile.appIdea);
  const [agent, setAgent] = useState<AgentOption>(profile.agent);

  useEffect(() => {
    if (isOpen) {
      setAppName(profile.appName);
      setAppIdea(profile.appIdea);
      setAgent(profile.agent);
    }
  }, [isOpen, profile]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ appName, appIdea, agent });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Personalize Your Playbook</h2>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div>
              <label className="field-label" htmlFor="app-name-input">
                Your App Name
              </label>
              <input
                id="app-name-input"
                type="text"
                className="text-input"
                placeholder="e.g., Trailhead Project Tracker"
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
              />
              <div className="field-help">
                Automatically injected into every copy-paste prompt and GitHub repo slug.
              </div>
            </div>

            <div>
              <label className="field-label" htmlFor="app-idea-input">
                One-Sentence App Idea
              </label>
              <textarea
                id="app-idea-input"
                className="text-area"
                rows={3}
                placeholder="e.g., A mobile and web app that lets our team track seasonal maintenance projects, photos, and task checklists in the field."
                value={appIdea}
                onChange={(e) => setAppIdea(e.target.value)}
              />
            </div>

            <div>
              <label className="field-label" htmlFor="agent-select">
                Preferred AI Coding Agent
              </label>
              <select
                id="agent-select"
                className="select-input"
                value={agent}
                onChange={(e) => setAgent(e.target.value as AgentOption)}
              >
                {AGENT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <div className="field-help">
                Any repo-aware coding agent works—you can switch anytime.
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save &amp; Update Prompts
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
