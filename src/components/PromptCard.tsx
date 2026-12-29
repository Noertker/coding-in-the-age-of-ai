import React, { useState } from 'react';
import { Check, Copy, Send } from 'lucide-react';
import { AgentPrompt, ProjectProfile } from '../types';

interface PromptCardProps {
  prompt: AgentPrompt;
  profile: ProjectProfile;
  isSent: boolean;
  onToggleSent: (promptId: string) => void;
}

function slugify(input: string): string {
  const cleaned = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'my-universal-app';
}

export function renderPromptText(template: string, profile: ProjectProfile): string {
  const appName = profile.appName.trim() || 'My App';
  const appIdea =
    profile.appIdea.trim() ||
    '[describe your app idea in 1–2 sentences]';
  const appNameSlug = slugify(profile.appName);

  return template
    .replace(/\{\{appName\}\}/g, appName)
    .replace(/\{\{appIdea\}\}/g, appIdea)
    .replace(/\{\{appNameSlug\}\}/g, appNameSlug)
    .replace(/\{\{agentName\}\}/g, profile.agent);
}

export const PromptCard: React.FC<PromptCardProps> = ({
  prompt,
  profile,
  isSent,
  onToggleSent,
}) => {
  const [copied, setCopied] = useState(false);
  const renderedText = renderPromptText(prompt.template, profile);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(renderedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard environments
      const textarea = document.createElement('textarea');
      textarea.value = renderedText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="prompt-card">
      <div className="prompt-header">
        <div className="prompt-meta">
          <div className="prompt-label">{prompt.label}</div>
          <div className="prompt-when">{prompt.whenToUse}</div>
        </div>
        <div className="prompt-actions">
          <button
            type="button"
            className={`sent-btn ${isSent ? 'sent' : ''}`}
            onClick={() => onToggleSent(prompt.id)}
            title="Track whether you have already pasted this prompt to your agent"
          >
            {isSent ? <Check size={13} /> : <Send size={13} />}
            {isSent ? 'Sent' : 'Mark sent'}
          </button>
          <button
            type="button"
            className={`copy-btn ${copied ? 'copied' : ''}`}
            onClick={handleCopy}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied!' : 'Copy Prompt'}
          </button>
        </div>
      </div>
      <pre className="prompt-body">{renderedText}</pre>
    </div>
  );
};
