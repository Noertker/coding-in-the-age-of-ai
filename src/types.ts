export type AgentOption =
  | 'Any AI Coding Agent'
  | 'Google Antigravity'
  | 'Cursor'
  | 'Claude Code'
  | 'OpenAI Codex'
  | 'Windsurf'
  | 'GitHub Copilot';

export interface ProjectProfile {
  appName: string;
  appIdea: string;
  agent: AgentOption;
}

export interface RiskItem {
  title: string;
  detail: string;
}

export interface AgentPrompt {
  id: string;
  label: string;
  whenToUse: string;
  template: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  why: string;
}

export interface TableBlock {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface CourseStep {
  id: string;
  number: number;
  phaseTag: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  readTime: string;
  pmPrinciple: string;
  sections: {
    heading?: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  diagram?: 'big-picture' | 'devops-flow';
  tables?: TableBlock[];
  risks: RiskItem[];
  prompts: AgentPrompt[];
  checklist: ChecklistItem[];
}
