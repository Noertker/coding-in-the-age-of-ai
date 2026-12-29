import { AgentOption, CourseStep } from '../types';

export const PLAYBOOK_LAST_UPDATED = 'December 2026';
export const PLAYBOOK_STACK_VERSIONS = 'Node LTS (24) · Expo Router · Supabase';

export const AGENT_OPTIONS: AgentOption[] = [
  'Any AI Coding Agent',
  'Google Antigravity',
  'Cursor',
  'Claude Code',
  'OpenAI Codex',
  'Windsurf',
  'GitHub Copilot',
];

export const AGENT_RULE_FILES: Record<AgentOption, string> = {
  'Any AI Coding Agent': '`AGENTS.md` (with a one-line `CLAUDE.md` pointer)',
  'Google Antigravity': '`AGENTS.md` (plus `.agent/rules/` if needed)',
  Cursor: '`AGENTS.md` and `.cursor/rules/project.mdc`',
  'Claude Code': '`AGENTS.md` with a one-line `CLAUDE.md` pointer',
  'OpenAI Codex': '`AGENTS.md`',
  Windsurf: '`AGENTS.md` and `.windsurfrules`',
  'GitHub Copilot': '`AGENTS.md` and `.github/copilot-instructions.md`',
};

export const COURSE_STEPS: CourseStep[] = [
  {
    id: 'mindset',
    number: 0,
    phaseTag: 'Foundation',
    shortTitle: 'The PM Mindset & Your Agent',
    title: 'Think Like a Program Manager, Not a Coder',
    subtitle:
      'You do not need to learn programming syntax. You need the ~10% of systems thinking, DevOps discipline, and risk management that lets you lead an AI engineering team.',
    readTime: '4 min read',
    pmPrinciple:
      'Professional Technical Program Managers (TPMs) rarely write or review every line of code. They succeed by setting clear specs, sequencing milestones, enforcing independent reviews and release gates, and keeping humans in control of irreversible actions. Managing AI coding agents works the exact same way.',
    sections: [
      {
        heading: 'Why This Playbook Exists',
        paragraphs: [
          'Over 5 years ago, I dove deep into app development and software architecture. Before that, I built my career as a Technical Program Manager leading large software engineering programs at Meta—and I have worked as a security engineer myself. Along the way, I learned to code hands-on, trained in AWS system architecture, designed IoT research platforms, and deployed apps across all kinds of infrastructures.',
          'Today, AI coding agents are so capable that I rarely write—or even review—the code line-by-line anymore. Instead, I manage AI agents the exact same way I managed engineering programs, backed by independent agent PR reviews, real security-engineering verification (like human-readable Authorization Matrices and fault-injected security tests), and strict release gates. While AI can coach you through almost anything, you still "don\'t know what you don\'t know." This playbook hands you that missing 10% one step at a time.',
        ],
      },
      {
        heading: 'How Everything Fits Together',
        paragraphs: [
          'Almost every real app on your phone or browser is built from the same six building blocks. We standardize on one clean, universal path: Expo Router (one codebase for iOS, Android, and Web) paired with Supabase (database & logins) and GitHub (version control & DevOps).',
        ],
      },
    ],
    diagram: 'big-picture',
    tables: [
      {
        title: 'How Program Management Maps Directly to AI Agents',
        headers: ['Classic Program Management', 'Managing AI Coding Agents'],
        rows: [
          ['Write a clear PRD & scope', 'Maintain PRODUCT.md with users, core flows, and what "done" means.'],
          ['Set team standards & guardrails', 'Maintain AGENTS.md with ground-truth, security, testing, and Git rules.'],
          ['Break work into small milestones', 'Use Plan Mode first; build and verify one small feature per branch.'],
          ['Independent design/code review', 'Have a second agent (or fresh session) review every PR diff before you merge.'],
          ['Humans own irreversible launches', 'Agents propose exact commands; YOU run deploys, DB migrations, and store submissions.'],
          ['Enforce release quality gates', 'Use branch protection, green CI on the exact commit, and real-device Staging QA.'],
        ],
      },
      {
        title: 'Pick Your AI Coding Agent (Any of Them Can Work)',
        headers: ['AI Coding Agent', 'Style', 'Best For'],
        rows: [
          ['Google Antigravity', 'Agent-first IDE & workspace', 'Autonomous multi-step workflows, built-in browser verification, and integrated plugins.'],
          ['Cursor', 'Visual AI editor (VS Code)', 'Seeing your files side-by-side with an AI chat/agent panel and visual diffs.'],
          ['Claude Code', 'Terminal & desktop agent', 'Deep architectural planning, complex multi-file edits, and hands-off execution.'],
          ['OpenAI Codex', 'CLI, desktop & cloud agent', 'Local or cloud-hosted coding tasks and GitHub Pull Request workflows.'],
          ['Windsurf / GitHub Copilot', 'Visual IDE editors', 'Anyone already comfortable in VS Code or GitHub ecosystems.'],
        ],
      },
    ],
    risks: [
      {
        title: 'Trap: One-click AI prototypes (Lovable, Bolt) vs. owning your code',
        detail:
          'Prompt-to-app sandboxes are wonderful for a 1-hour clickable web demo, but beginners hit a wall when they need real database security, staging environments, or Apple/Google App Store approval. Starting in a real GitHub repo with a repo-aware agent avoids platform lock-in from day one.',
      },
      {
        title: 'Trap: Locking your project context inside one chat thread',
        detail:
          'Never treat chat history as your project documentation. When your specs and rules live inside files in your repo (PRODUCT.md and AGENTS.md), you can switch AI agents—or start fresh chats—without losing a shred of context.',
      },
    ],
    prompts: [
      {
        id: 'p0-kickoff',
        label: 'Orientation Prompt — Set Your Coaching Style',
        whenToUse: 'Paste this at the start of your very first session with {{agentName}}.',
        template: `I am using {{agentName}} to build a universal mobile (iOS + Android) and web app called "{{appName}}".
Here is what it does: {{appIdea}}

Important context about how we will work together:
1. Treat me like a Technical Program Manager who does not want to write code by hand, but cares deeply about clean architecture, security, and real production practices.
2. Always explain architectural decisions and trade-offs in plain English before making big changes.
3. Never write code until you present a short, numbered plan and I approve it.
4. Ground truth only: never invent values (timestamps, commit SHAs, test results, version numbers). Report honestly what was skipped, failed, or not verified.
5. You propose and prepare; I will execute irreversible actions (deploys, staging/production database changes, store submissions, and promotions) using the exact commands you give me.`,
      },
    ],
    checklist: [
      {
        id: 'c0-personalize',
        text: 'Personalized your App Name, 1-sentence idea, and preferred AI agent at the top of this playbook',
        why: 'Every prompt in steps 1–10 will automatically tailor to your project and agent.',
      },
      {
        id: 'c0-mindset',
        text: 'Reviewed the Big Picture diagram and how the 6 building blocks fit together',
        why: 'Knowing the system map lets you direct any AI agent without getting lost in jargon.',
      },
      {
        id: 'c0-pick-agent',
        text: 'Picked which AI coding agent(s) you want to start with (knowing you can switch anytime)',
        why: 'Your code and rules live in your folder and GitHub—not locked inside one AI tool.',
      },
    ],
  },
  {
    id: 'computer-setup',
    number: 1,
    phaseTag: 'Local Setup',
    shortTitle: 'Set Up Your Computer',
    title: 'Set Up Your Computer & Command Center',
    subtitle:
      'Standalone AI chat windows feel easy at first—until you need to run a local server or scan an Expo QR code on your phone. Set up one clean workspace on your computer so Files, AI Agents, and Terminal live side-by-side.',
    readTime: '5 min read',
    pmPrinciple:
      'Do not try to build a real mobile and web app purely inside a standalone chat box. A local editor (like VS Code with AI extensions, Antigravity, or Cursor) gives you one command center where you can see your files, direct your AI agents, and run live previews on your phone.',
    sections: [
      {
        heading: 'Why Your Editor + Built-In Terminal Matters',
        paragraphs: [
          'A very common beginner snag is starting in a standalone agent window (like a web chat or isolated Codex window) and hitting a wall the moment you need to run local terminal commands in your repo or scan an Expo QR code to preview the app on your phone.',
          'The fix is simple: work out of a local code editor on your computer that combines three panels in one window — (1) your project files on the left, (2) your AI coding agent(s) on the side, and (3) a built-in Terminal at the bottom where your local app server runs and prints the scannable QR code.',
        ],
      },
      {
        heading: 'The 3 Free One-Time Installs',
        paragraphs: [
          '1. Your Command Center (Pick one): Download free VS Code (code.visualstudio.com) and install the Claude Code and/or Antigravity extensions — OR download an all-in-one AI IDE like Google Antigravity or Cursor. You can install multiple agent extensions inside VS Code and switch between them on the exact same project folder!',
          '2. The Core Engine (Node.js Current LTS & Git): Install the current Node.js LTS release (Node 24; older Node 20 has reached end-of-life) and Git. Node runs your JavaScript/Expo app locally, and Git tracks your code snapshots.',
          '3. Expo Go on Your Phone (To Start): Download the free "Expo Go" app from the Apple App Store or Google Play Store so you can scan the QR code and preview UI right away. Later—once you add native SDKs like RevenueCat, Sentry native, or maps—you will graduate from Expo Go to a custom Expo Development Build (expo-dev-client).',
        ],
      },
      {
        heading: 'A 30-Second Guide to the Built-In Terminal',
        paragraphs: [
          'You never need to become a terminal wizard—just learn two tiny habits inside VS Code / your IDE: open the terminal pane via the top menu (Terminal → New Terminal, or press Ctrl + `), and know that pressing Ctrl + C stops whatever server is currently running. Let your AI agent run safe local checks, and use your own visible terminal tab when you want to keep a live preview server (like npx expo start with its QR code) running while you test—or when running irreversible deploys/migrations yourself.',
        ],
      },
    ],
    tables: [
      {
        title: 'Clean Local Workspace Setups That Work Great Together',
        headers: ['Setup Option', 'What You Install', 'Why Beginners Like It'],
        rows: [
          [
            'VS Code + Agent Extensions (Recommended Flexible Setup)',
            'VS Code + Antigravity and/or Claude Code extensions',
            'Rock-solid built-in terminal for Expo QR codes, familiar UI, and lets you use multiple AI agents side-by-side on the same folder.',
          ],
          [
            'All-in-One AI Workspace',
            'Google Antigravity App, Cursor, or Windsurf',
            'Built on the same VS Code foundation with agent workflows and integrated terminal pre-configured out of the box.',
          ],
          [
            'Standalone Agent Window (Codex / Web Chat)',
            'Use alongside VS Code, not instead of it',
            'Great for planning and background tasks—just keep VS Code open on the same folder whenever you need to run local servers or scan Expo QR codes.',
          ],
        ],
      },
    ],
    risks: [
      {
        title: 'Trap: Trying to launch Expo QR codes inside an isolated agent chat window',
        detail:
          'Standalone chat/cloud agent windows often run commands in hidden or non-interactive shells, making it frustrating to see a scannable Expo QR code or keep a dev server alive. Always open your project folder in VS Code (or Antigravity/Cursor) and run `npx expo start` in the visible integrated terminal tab.',
      },
      {
        title: 'Trap: Phone and laptop on different Wi-Fi networks (or guest Wi-Fi)',
        detail:
          'Expo Go connects to your laptop over your local Wi-Fi. If your phone is on cellular/5G or a hotel/office guest network that blocks device-to-device traffic, scanning the QR code will time out. Put both on the same Wi-Fi—or ask your agent to run `npx expo start --tunnel`.',
      },
      {
        title: 'Know when Expo Go hits its limit',
        detail:
          'Expo Go is fantastic for Day-1 previews, but it cannot run custom native modules outside its built-in bundle (such as RevenueCat, Sentry\'s native SDK, or most maps libraries). Plan to switch to an Expo Development Build (`expo-dev-client`) as soon as you add your first native SDK.',
      },
    ],
    prompts: [
      {
        id: 'p1-local-setup',
        label: 'Inspect My Computer & Verify Local Dev Tools',
        whenToUse: 'Open your new empty project folder in VS Code (or {{agentName}}), and paste this first.',
        template: `I just set up {{agentName}} on my computer to build "{{appName}}" ({{appIdea}}).
Before we build anything, run a quick health check on my machine and guide me in plain English:
1. Check my operating system and whether Node.js (current LTS, Node 24+), npm, Git, and the GitHub CLI (\`gh\`) are installed and working.
2. If anything is missing or outdated (for example, end-of-life Node 20), give me the simplest copy-paste install command (or download link) and verify it after I install it.
3. Show me the exact folder path we are currently in so I know where my project lives on my computer.
4. Give me a quick 3-line cheat sheet for opening the built-in Terminal tab here and running \`npx expo start\` later so I can scan the QR code on my phone with Expo Go.`,
      },
    ],
    checklist: [
      {
        id: 'c1-ide',
        text: 'Installed VS Code (with Claude / Antigravity extensions) OR an AI-native IDE (Antigravity / Cursor)',
        why: 'Gives you Files + AI Agent + Built-In Terminal in one clean window.',
      },
      {
        id: 'c1-terminal',
        text: 'Opened the built-in Terminal panel (Terminal → New Terminal) and know Ctrl + C stops a running server',
        why: 'Makes running local previews, Expo QR codes, and human-executed deploy commands effortless.',
      },
      {
        id: 'c1-tools',
        text: 'Verified Node.js (current LTS) and Git are installed on your computer',
        why: 'The two free core tools required to run Expo locally and sync with GitHub.',
      },
      {
        id: 'c1-expogo',
        text: 'Downloaded the free Expo Go app on your iPhone or Android phone (same Wi-Fi as your laptop)',
        why: 'Lets you preview your mobile app quickly before graduating to Expo Development Builds.',
      },
    ],
  },
  {
    id: 'github',
    number: 2,
    phaseTag: 'Safety Net',
    shortTitle: 'Your Code & Undo Button (GitHub)',
    title: 'Set Up GitHub Before Writing a Single Feature',
    subtitle:
      'Your app is just a structured folder of text files. GitHub is your cloud backup, collaboration hub, and infinite "Undo" button when an AI agent breaks something.',
    readTime: '3 min read',
    pmPrinciple:
      'AI writes code at 10x speed—which means it can also break code at 10x speed. Never let an agent edit your project without a clean GitHub checkpoint to roll back to.',
    sections: [
      {
        heading: 'What Git & GitHub Actually Are',
        paragraphs: [
          'Your app and website are stored as code—essentially a folder of text files. Git is the save-game system on your laptop that records snapshots ("commits") of those files. GitHub is the cloud vault where those snapshots live safely online.',
          'Create a free account at github.com and connect your AI coding agent to it. Once connected, your agent can prepare clean branches and Pull Requests while you review and approve every merge.',
        ],
      },
      {
        heading: 'The Golden Habit: Commit Every Working Milestone',
        paragraphs: [
          'Every time a feature works—even something small like a login screen—commit and push it to GitHub. If your next prompt sends the agent down a rabbit hole, you can revert to your last working snapshot in five seconds.',
        ],
      },
    ],
    risks: [
      {
        title: 'Trap: Accidentally uploading passwords, API keys, or real database dumps to GitHub',
        detail:
          'Even in a private repository, committing secret keys (.env files) or database dumps copied from real data is a severe security risk—pruning rows is NOT sanitizing them. Always configure .gitignore on day one and use strictly made-up identities (example.com addresses) for any seed data.',
      },
      {
        title: 'Trap: Skipping commits while "in the zone"',
        detail:
          'If you ask an AI agent to make 6 big changes in a row without saving checkpoints to GitHub, undoing mistake #5 often wipes out working features #1–#4.',
      },
    ],
    prompts: [
      {
        id: 'p1-github',
        label: 'Connect GitHub & Create Private Repo',
        whenToUse: 'Run this once inside your new empty project folder.',
        template: `Walk me step-by-step through setting up Git and GitHub for "{{appName}}":
1. Check if Git and the GitHub CLI (\`gh\`) are installed and authenticated on my computer. If not, guide me through installing and logging in.
2. Initialize a new Git repository in this folder with \`main\` as the default branch.
3. Create a strict \`.gitignore\` file for an Expo (React Native + Web) and Supabase project so \`.env\`, \`.env.*\`, \`*.sql.dump\`, \`node_modules/\`, and build artifacts can NEVER be committed.
4. Give me the exact command (or run with my approval) to create a new PRIVATE repository on my GitHub account named \`{{appNameSlug}}\` and push our initial commit.
5. Verify that \`git status\` is clean and show me the URL of my new repo.`,
      },
    ],
    checklist: [
      {
        id: 'c1-account',
        text: 'Created a free GitHub account and logged in via your terminal (`gh auth login`)',
        why: 'Every hosting, build, and CI tool connects directly to GitHub.',
      },
      {
        id: 'c1-private-repo',
        text: 'Created a private repository and verified your first commit appears on github.com',
        why: 'Confirms your cloud backup and undo button are actively wired up.',
      },
      {
        id: 'c1-gitignore',
        text: 'Confirmed .gitignore blocks .env files, secrets, DB dumps, and node_modules',
        why: 'Prevents accidental API key or user-data leaks from day one.',
      },
    ],
  },
  {
    id: 'agent-brain',
    number: 3,
    phaseTag: 'Operating System',
    shortTitle: 'Your Agent\'s Brain (PRD & Rules)',
    title: 'Write Your PRD & Guardrails Before Any Code',
    subtitle:
      'Two simple markdown files—PRODUCT.md and AGENTS.md—turn any AI agent from an unpredictable freelancer into a disciplined engineering team.',
    readTime: '5 min read',
    pmPrinciple:
      'You would never let an engineering team build for two weeks without a PRD and coding standards. Writing PRODUCT.md and AGENTS.md takes 10 minutes and prevents most AI hallucinations, fabricated metadata, and wasted rework.',
    sections: [
      {
        heading: 'The Two Files That Keep Every Agent Aligned',
        paragraphs: [
          'PRODUCT.md is your living Product Requirements Document (PRD). It describes who the app is for, the single core problem it solves, and the first 3–5 milestones in plain English.',
          'AGENTS.md is your team charter—the open standard recognized across modern AI coding agents (plus tool-specific pointers for your chosen agent). It encodes your non-negotiable Program Manager rules: plan before coding, ground truth over fabrication, humans execute irreversible actions, every bug fix gets a regression test, and tests must never silently skip.',
        ],
      },
      {
        heading: 'Four Battle-Tested Rules Every AGENTS.md Needs',
        paragraphs: [
          '1. Ground Truth, Not Fabrication: Agents love inventing plausible timestamps, commit SHAs, version numbers, and "verified" claims. Require them to read real values from the clock, Git, and actual test runs—and faithfully report anything skipped, failed, or unverified.',
          '2. Humans Run Irreversible & Privileged Actions: Agents propose and prepare exact commands one step at a time; YOU run deploys, staging/production database migrations, store submissions, and production promotions—and paste the output back. This also keeps production credentials completely out of your agent\'s context.',
          '3. Every Bug Fix Gets a Regression Test (and Whole-Class Audit): Require a test that fails before the fix and passes after (and for UI bugs, an end-to-end flow such as Maestro). When a bug is found once, audit the codebase for the entire class of that bug before calling it fixed.',
          '4. No Silent Skipping: Never allow flags like `--passWithNoTests` or environment checks that quietly skip security/database tests while still printing green.',
        ],
      },
    ],
    risks: [
      {
        title: 'Trap: Fabricated metadata quietly breaking tooling',
        detail:
          'When an AI agent guesses a migration timestamp or invents a version number instead of reading the real clock or repo state, it looks harmless in chat—but can silently break migration ordering between Staging and Production.',
      },
      {
        title: 'Trap: Giving your AI agent production keys and deploy superpowers',
        detail:
          'Apply least privilege to your agents just like human contractors: read-only access or separate dev credentials only, never production keys. Let the agent write the exact command and review your pasted output.',
      },
    ],
    prompts: [
      {
        id: 'p2-prd-agents',
        label: 'Interview Me & Create PRODUCT.md + Agent Rulebook',
        whenToUse: 'Use this with {{agentName}} before scaffolding any app screens.',
        template: `Before we write any application code for "{{appName}}" ({{appIdea}}), help me create our foundational Program Management files in the root of this repository:

1. First, interview me with 5 concise questions (in one message) about my target users, the 3 must-have v1 features, what is explicitly OUT of scope for v1, and whether users need accounts/login.
2. After I answer, generate \`PRODUCT.md\` with a crisp vision, v1 scope, data entities in plain English, and numbered build milestones.
3. Also generate {{agentRuleFile}} with these non-negotiable engineering guardrails for our Universal Expo Router (iOS, Android, Web) + Supabase + TypeScript stack:
   - Plan before editing: present a brief plan and wait for approval.
   - Ground truth only: never invent timestamps, commit SHAs, IDs, or metrics; report faithfully what was skipped, failed, or not verified.
   - Humans execute irreversible actions: propose exact commands one step at a time for deploys, staging/prod DB changes, store submissions, and promotions; never ask for production secrets in chat.
   - Every bug fix gets a regression test (fails before fix, passes after) and a whole-class audit across the repo.
   - Tests must never silently skip (forbid \`--passWithNoTests\` or auto-skipping DB/security guards).
   - Never hardcode secrets, never put secrets in \`EXPO_PUBLIC_*\`, and never weaken Supabase RLS.`,
      },
    ],
    checklist: [
      {
        id: 'c2-product',
        text: 'Reviewed PRODUCT.md and confirmed v1 is focused on 3–5 clear core features',
        why: 'Tight scope is the #1 predictor of actually shipping a working app.',
      },
      {
        id: 'c2-agents',
        text: 'Created AGENTS.md (and any tool-specific pointer file) with ground-truth, human-approval, regression-test, and no-skip rules',
        why: 'Prevents fabricated metadata, skipped test suites, and runaway privileged actions.',
      },
      {
        id: 'c2-commit',
        text: 'Committed PRODUCT.md and AGENTS.md to GitHub',
        why: 'Locks in your baseline spec and operating rules before code generation begins.',
      },
    ],
  },
  {
    id: 'database',
    number: 4,
    phaseTag: 'Backend & Security',
    shortTitle: 'Database, Logins & Security',
    title: 'Set Up Your Database Without Exposing User Data',
    subtitle:
      'You do not need to read raw SQL to keep user data safe—you need a human-readable Authorization Matrix, Row-Level Security, non-skipping tests proven through fault injection, and checks on what actually ships.',
    readTime: '7 min read',
    pmPrinciple:
      'AI agents can weaken security rules "to make an error go away," write vacuous tests that always pass, or let tests quietly skip when a DB isn\'t connected. Your AUTHORIZATION-MATRIX.md with unique Rule IDs, unconditional test runners, and fault injection gives you real, verifiable security.',
    sections: [
      {
        heading: 'Choosing Your Backend: Supabase vs. Firebase',
        paragraphs: [
          'Rather than building and maintaining your own backend server, use a managed platform that bundles your database, user authentication (email, Google, Apple Sign-In), and file storage together.',
          'Supabase and Firebase are the two most popular choices. For most structured apps (tracking projects, users, items, permissions), Supabase is our recommended default because it runs on standard PostgreSQL, generates strict TypeScript types automatically, and integrates cleanly with AI agents.',
        ],
      },
      {
        heading: 'Your Human-Readable Source of Truth: AUTHORIZATION-MATRIX.md',
        paragraphs: [
          'As a Program Manager, you should not have to read 200 lines of raw SQL to verify who can see what. Instead, create a single file in your repo called AUTHORIZATION-MATRIX.md that lists every table, storage bucket, and RPC function, every user role (Anonymous, Logged-in Owner, Other User, Admin), and every allowed or denied action—each with a unique Rule ID (AUTH-01, AUTH-02, AUTH-03…).',
          'Every AUTH-xx line item maps 1-to-1 to an automated security test running against a real database (never skipped in CI). Before trusting each test, have your agent run fault injection: temporarily break the exact policy, confirm that specific test FAILS (turns red), then restore the policy and confirm it PASSES (turns green).',
        ],
      },
      {
        heading: 'Check What You Actually Ship (Not Just the Repo)',
        paragraphs: [
          'Three Supabase specifics trip up even experienced builders: (1) Postgres SECURITY DEFINER functions and default views bypass RLS—use security_invoker views and prefer INVOKER functions; (2) Supabase Storage buckets need their own explicit policies; and (3) test the Admin role explicitly rather than assuming it inherits from the regular user role.',
          'Before going live, also audit the shipped artifact and deployed Staging API: scan built web/app bundles for leaked secrets, confirm source maps are not publicly served, and run your authorization test suite directly against your deployed Staging endpoint—not only locally.',
        ],
      },
    ],
    tables: [
      {
        title: 'Supabase vs. Firebase at a Glance',
        headers: ['Platform', 'Database Style', 'Best Fit'],
        rows: [
          ['Supabase (Default)', 'PostgreSQL (Tables & Rows)', 'Most apps—structured data, user permissions, relational tracking, clean SQL migrations, and great AI MCP support.'],
          ['Firebase', 'Firestore (JSON Documents)', 'Real-time collaborative feeds, chat-heavy apps, or teams already deeply invested in Google Cloud.'],
        ],
      },
      {
        title: 'Example: What Your AUTHORIZATION-MATRIX.md Looks Like',
        headers: ['Rule ID', 'Resource', 'Actor / Role', 'Plain-English Rule (Allowed / Denied)'],
        rows: [
          ['AUTH-01', 'profiles (table)', 'Anonymous (logged out)', 'DENY reading or writing any user profile.'],
          ['AUTH-02', 'profiles (table)', 'Logged-in Owner', 'ALLOW reading & updating ONLY their own profile row.'],
          ['AUTH-03', 'projects (table)', 'Other Logged-in User', 'DENY reading, editing, or deleting another user\'s private project.'],
          ['AUTH-04', 'avatars (storage bucket)', 'Logged-in Owner', 'ALLOW uploading/deleting ONLY inside their own user_id/ folder.'],
          ['AUTH-05', 'projects (table)', 'Admin Role', 'Explicitly test allowed admin operations (never assume inheritance).'],
        ],
      },
    ],
    risks: [
      {
        title: 'Critical Security Risk: EXPO_PUBLIC_* variables are PUBLIC FOREVER',
        detail:
          'Many beginners assume environment variables are private. In Expo, anything prefixed with EXPO_PUBLIC_* is compiled straight into your iOS, Android, and Web bundles where anyone can inspect it. Put ONLY public client config (like your Supabase URL and anon key) in EXPO_PUBLIC_*—NEVER service_role keys, Stripe secret keys, or AI API keys.',
      },
      {
        title: 'Silent Killer #1: Vacuous Security Tests (Proved via Fault Injection)',
        detail:
          'AI agents often write tests that mock the database or run with an admin key so they stay green even if security is broken. Fault injection (temporarily weakening each rule one by one) proves each test can actually fail when that specific breach occurs.',
      },
      {
        title: 'Silent Killer #2: Tests That Quietly Skip Still Show Green',
        detail:
          'Fault injection catches tests that cannot fail—it does NOT catch tests that never ran! Watch for suites that skip when a DB is unreachable, `--passWithNoTests`, or conditional guards. Require security tests to fail hard if the database is missing, run them against a real database in CI, and verify the total test count never silently drops.',
      },
      {
        title: 'Trap: Committing sanitized/pruned dumps of real user data',
        detail:
          'Never commit database dumps or test fixtures copied from real production/staging data—pruning rows is not sanitizing them (tokens, metadata, and emails hide in other tables). All seed scripts must use 100% synthetic identities (e.g., alice@example.com).',
      },
    ],
    prompts: [
      {
        id: 'p3-schema',
        label: 'Design Schema, AUTHORIZATION-MATRIX.md & RLS Migrations',
        whenToUse: 'Run this after creating your free Supabase project (start with a Staging project first!).',
        template: `Based on \`PRODUCT.md\` for "{{appName}}", let's set up our Supabase backend and security contract cleanly:
1. Propose our initial database tables, storage buckets, and relationships in plain English before writing SQL.
2. Create \`AUTHORIZATION-MATRIX.md\` in the repo root as THE human-readable source of truth for data access. Give EVERY rule a unique ID (\`AUTH-01\`, \`AUTH-02\`, etc.) covering Anonymous, Owner, Other Authenticated User, and Admin roles across SELECT, INSERT, UPDATE, DELETE—including storage buckets and any SQL functions/views.
3. Pause and let me review \`AUTHORIZATION-MATRIX.md\` in plain English before writing migrations.
4. Once I approve, create version-controlled SQL migration files in \`supabase/migrations/\` that:
   - Enable Row-Level Security (RLS) on EVERY table and comment each policy with its \`AUTH-xx\` Rule ID
   - Use \`security_invoker\` on views and avoid \`SECURITY DEFINER\` functions unless explicitly documented and justified
   - Define explicit policies on all Storage buckets
5. Create an \`.env.example\` showing only safe \`EXPO_PUBLIC_*\` client keys (with a comment warning never to put secrets in \`EXPO_PUBLIC_*\`) and synthetic-only seed data using \`example.com\` addresses.`,
      },
      {
        id: 'p3-audit',
        label: 'Non-Vacuous Security, Fault-Injection & Shipped-Bundle Audit',
        whenToUse: 'Run after applying migrations—and again against your deployed Staging environment before launch!',
        template: `Perform a strict security verification of "{{appName}}" against \`AUTHORIZATION-MATRIX.md\`:
1. Confirm EVERY \`AUTH-xx\` line item (including Storage buckets and Admin role checks) has a dedicated automated test tagged with that exact \`AUTH-xx\` ID, running unconditionally against a real Supabase/Postgres database (never mocked, never using \`service_role\` to bypass RLS, and failing hard—never skipping—if the DB is unavailable).
2. Check \`supabase/migrations/\` for any table missing \`ENABLE ROW LEVEL SECURITY\`, any \`SECURITY DEFINER\` functions/views that could bypass RLS, or any table/bucket absent from \`AUTHORIZATION-MATRIX.md\`.
3. **Fault-Injection Check:** For EACH \`AUTH-xx\` test individually:
   - Temporarily weaken or disable the exact policy it protects
   - Run that test and confirm it FAILS (proving the test can actually fail on that breach)
   - Restore the policy and confirm it PASSES again (leaving zero fault-injection edits in the repo).
4. **Shipped-Artifact Check:** Verify zero secrets exist in \`EXPO_PUBLIC_*\` or built web/app bundles, confirm source maps are not publicly served, confirm zero real DB dumps exist in Git, and give me the command to run these authorization tests against our deployed Staging API.
5. Report back a clean table showing each \`AUTH-xx\` ID, Test Name, Exact Test Count Run (0 skipped), and Fault-Injection Result.`,
      },
    ],
    checklist: [
      {
        id: 'c3-auth-matrix',
        text: 'Created and personally reviewed AUTHORIZATION-MATRIX.md with unique Rule IDs (tables, storage buckets & admin role)',
        why: 'Gives you one plain-English security source of truth you can verify without reading SQL.',
      },
      {
        id: 'c3-migrations',
        text: 'Saved all tables, RLS policies, and security_invoker views as SQL migrations in supabase/migrations/',
        why: 'Lets you reproduce the exact same secured database in Staging and Production.',
      },
      {
        id: 'c3-fault-injection',
        text: 'Verified 1-to-1 unconditional tests for every AUTH-xx rule (0 skipped) AND ran fault injection proving each can fail',
        why: 'Catches both vacuous tests that lie AND misconfigured test suites that quietly skip.',
      },
      {
        id: 'c3-shipped-secrets',
        text: 'Confirmed zero secrets in EXPO_PUBLIC_*, zero real DB dumps in Git, no public source maps, and tests run against deployed Staging',
        why: 'Secures what actually ships to users, not just what sits in source files.',
      },
    ],
  },
  {
    id: 'universal-app',
    number: 5,
    phaseTag: 'Universal Build',
    shortTitle: 'One Universal App (Mobile & Web)',
    title: 'Build Once for iOS, Android, and Web with Expo',
    subtitle:
      'Instead of maintaining separate codebases for web and mobile, Expo Router lets one TypeScript codebase run seamlessly on iPhones, Android phones, and web browsers.',
    readTime: '5 min read',
    pmPrinciple:
      'Every extra codebase doubles your bugs, doubles your sync headaches, and confuses your AI agents. One clean universal codebase keeps your entire product coherent.',
    sections: [
      {
        heading: 'Why Universal Expo Router Is the Sweet Spot',
        paragraphs: [
          'Expo (built on React Native) gives you one folder of screens that compiles into a native iOS app, a native Android app, and a real web app. Expo Router uses clean file-based navigation so both you and your AI agent can tell at a glance where every screen lives.',
          'Start with Expo Go for quick Day-1 UI feedback on your phone—and plan to graduate to an Expo Development Build (expo-dev-client) as soon as you add native SDKs like RevenueCat, Sentry\'s native SDK, or maps. A Development Build is simply your own custom version of Expo Go compiled with your app\'s native packages.',
        ],
      },
      {
        heading: 'Build Feature by Feature (The PM Rhythm)',
        paragraphs: [
          'Resist the temptation to generate every screen at once. Follow a strict milestone sequence: (1) App shell + responsive layout -> test on web & phone -> commit. (2) Login & protected routes -> test -> commit. (3) Core feature #1 -> test -> commit. For every bug you find along the way, require a regression test that fails before the fix and passes after.',
        ],
      },
    ],
    risks: [
      {
        title: 'Critical Mobile Gotcha: expo-secure-store has a ~2 KB size limit',
        detail:
          'Supabase login session JWTs (especially with OAuth metadata) frequently exceed Expo SecureStore\'s ~2 KB value limit—causing logins to silently fail to persist! Follow Supabase\'s official Expo "LargeSecureStore" pattern: store an AES encryption key in expo-secure-store and the encrypted session payload in AsyncStorage on mobile (and safe browser storage on Web).',
      },
      {
        title: 'Trap: Hitting the Expo Go wall without expecting it',
        detail:
          'Expo Go only bundles standard Expo packages. The moment you install RevenueCat, Sentry native, or maps, Expo Go will error—that is your normal cue to build an Expo Development Build (`eas build --profile development`) and keep moving.',
      },
      {
        title: 'Trap: Only testing on your laptop browser',
        detail:
          'An app can look fine in Chrome and break immediately on an iPhone due to keyboard overlap, safe-area notches, or storage differences. Always verify each milestone on a real phone and desktop browser.',
      },
    ],
    prompts: [
      {
        id: 'p4-scaffold',
        label: 'Scaffold Universal Expo Router + LargeSecureStore Auth Shell',
        whenToUse: 'Use this to build the clean, working foundation before adding custom features.',
        template: `Scaffold a clean, universal (iOS, Android, and Web) Expo Router + TypeScript app for "{{appName}}" connected to our Supabase backend:
1. Present your folder structure plan first and wait for my approval.
2. Create a platform-safe Supabase client in \`lib/supabase.ts\` using Supabase's official \`LargeSecureStore\` pattern on iOS/Android (encryption key in \`expo-secure-store\`, encrypted session in AsyncStorage—avoiding SecureStore's ~2 KB limit) and safe browser storage on Web.
3. Build a clean, minimal authentication flow (Sign Up, Sign In, Sign Out) with a protected route group so logged-out users are redirected to Sign In.
4. Ensure layouts respect mobile safe areas AND look clean and centered on desktop web screens.
5. Add graceful error boundaries and offline handling so the app never crashes when network is unavailable.
6. Run TypeScript type-checking and verify the web build exports cleanly, then show me how to preview on both my browser and my physical phone (and note when we should switch from Expo Go to \`expo-dev-client\`).`,
      },
      {
        id: 'p4-feature',
        label: 'Repeatable Milestone Prompt (Use for Every New Feature or Bug Fix)',
        whenToUse: 'Reuse this exact template every time you build the next feature or fix a bug.',
        template: `Let's work on the next milestone from \`PRODUCT.md\` for "{{appName}}": [DESCRIBE ONE SMALL FEATURE OR BUG FIX HERE].

Follow our PM operating rules from \`AGENTS.md\`:
1. Start a new Git feature branch from \`staging\` (or \`main\` if staging isn't created yet).
2. Present a short, plain-English plan listing which screens, database rules (\`AUTHORIZATION-MATRIX.md\`), and tests will change—wait for my approval.
3. Implement the change cleanly across both Mobile and Web while respecting Supabase RLS.
4. If this is a bug fix, write a regression test that fails before the fix and passes after (and audit the codebase for the same class of bug elsewhere).
5. Run TypeScript checks and unconditional tests (report exact pass/fail/skip counts), then give me a 3-bullet test checklist for my phone and browser before we open a PR.`,
      },
    ],
    checklist: [
      {
        id: 'c4-phone-web',
        text: 'Tested the app on BOTH your web browser and a real physical phone',
        why: 'Catches mobile-only layout, keyboard, and storage bugs immediately.',
      },
      {
        id: 'c4-auth-storage',
        text: 'Confirmed mobile login sessions use the encrypted LargeSecureStore pattern (not raw ~2 KB SecureStore or plain AsyncStorage)',
        why: 'Prevents silent login-persistence failures while keeping tokens encrypted on device.',
      },
      {
        id: 'c4-offline',
        text: 'Verified the app shows a friendly message (not a crash) if internet drops',
        why: 'Mobile users go offline constantly—on chairlifts, subways, and airplanes.',
      },
      {
        id: 'c4-committed',
        text: 'Committed your working foundation to GitHub before building custom features',
        why: 'Gives you a rock-solid save point before complexity grows.',
      },
    ],
  },
  {
    id: 'devops',
    number: 6,
    phaseTag: 'Release Discipline',
    shortTitle: 'Staging, PR Review Gate & Prod',
    title: 'Replace Line-by-Line Code Review With a Real Release Gate',
    subtitle:
      'Passing tests alone are NOT enough—an agent can pass every test and still break real data. Pair separate Staging & Production environments with an independent agent PR review, branch protection, and an explicit human "go."',
    readTime: '6 min read',
    pmPrinciple:
      'What replaces reading every line of code yourself? Four interlocking gates: (1) an independent second agent reviewing the raw PR diff, (2) green CI on the exact commit with branch protection enabled, (3) an explicit human "go" one PR at a time, and (4) real-device Staging QA.',
    sections: [
      {
        heading: 'The Two-App, Two-Database Rule',
        paragraphs: [
          'When you make changes to your app, review them in a Staging environment pointed at a separate Staging Supabase project and test payment keys before anything reaches Production. Never share a database between Staging and Production.',
          'Code moves forward strictly via Pull Requests: Feature Branch → Independent Review + Green CI → Staging → Real Phone & Browser QA → Explicit Human "Go" → Production.',
        ],
      },
      {
        heading: 'The Review Gate (How You Safely Stop Reading Every Line of Code)',
        paragraphs: [
          '1. Independent Reviewer on Every PR: Open a second agent (or a completely fresh session) and hand it ONLY the PR diff—do NOT feed it the writing agent\'s excuses or conclusions. Independent review catches real design flaws tests miss (like code that passes fake test fixtures but breaks on real production row shapes).',
          '2. Verify Findings Before Redesigning: Reviewers can be wrong too. Have the author confirm each finding in the actual code before blindly rewriting working logic.',
          '3. Branch Protection + Explicit Human "Go": Turn on GitHub Branch Protection with required status checks on both `staging` and `main` so nobody—human or agent—can bypass CI. Merge one PR at a time ONLY after CI is green on that exact commit and YOU explicitly say "go." Never automate "checks pass → auto-merge."',
        ],
      },
    ],
    diagram: 'devops-flow',
    risks: [
      {
        title: 'Critical Risk: Sharing one database between Staging and Production',
        detail:
          'Never point your Staging or local dev app at your Production database. Create two Supabase projects: {{appNameSlug}}-staging and {{appNameSlug}}-prod, and ensure you—not your agent—run migrations against Staging and Production.',
      },
      {
        title: 'Trap: Passing tests giving false confidence without an independent PR review',
        detail:
          'The same agent that wrote a buggy assumption will often write tests encoding that exact assumption. A fresh-context reviewer inspecting the raw diff catches logic errors, backward-compatibility breaks, and missing edge cases before merge.',
      },
      {
        title: 'Trap: Confusing which app is installed on your phone',
        detail:
          'Configure dynamic app names and bundle IDs in app.config.ts (e.g., "{{appName}} Staging" vs. "{{appName}}") so you can install BOTH apps side-by-side on your phone and tell them apart at a glance.',
      },
    ],
    prompts: [
      {
        id: 'p5-devops',
        label: 'Set Up Dual Environments, GitHub Actions CI & Branch Protection',
        whenToUse: 'Run this once your core v1 features work locally and you are ready to onboard testers.',
        template: `Set up professional Staging vs. Production DevOps for "{{appName}}":
1. Convert static Expo config into a dynamic \`app.config.ts\` that switches App Name, Bundle Identifier / Package Name, and environment variables based on \`APP_VARIANT\` (\`development\`, \`staging\`, \`production\`) so I can install Staging and Production side-by-side on my phone.
2. Create a \`staging\` branch alongside \`main\` (production) and give me step-by-step instructions (or \`gh\` commands for me to run) to enable **GitHub Branch Protection** requiring passing status checks on both \`staging\` and \`main\`.
3. Add a GitHub Actions workflow (\`.github/workflows/pr-checks.yml\`) that runs TypeScript type-checking, linting, unconditional tests (including real DB/RLS checks), and a universal web export check on every Pull Request.
4. Write a concise \`RELEASE.md\` checklist that explicitly checks **backward compatibility** for older mobile app versions already in the stores, enforces the order \`database → server/web → OTA → store build\`, and notes which irreversible commands I run manually.`,
      },
      {
        id: 'p5-pr-review',
        label: 'Independent PR Review Prompt (Paste Into a Fresh Agent Session)',
        whenToUse: 'Before merging any meaningful PR, open a brand-new chat (or a second agent) and paste this with the PR number.',
        template: `Act as an independent senior security & systems reviewer for "{{appName}}".
Review Pull Request #[PR_NUMBER] strictly from the actual Git diff and repository files—do NOT rely on the author's summary claims.

Check specifically for:
1. Logic or data-shape bugs that might pass unit test fixtures but fail on real production rows or edge cases.
2. Security or RLS regressions against \`AUTHORIZATION-MATRIX.md\` (including \`EXPO_PUBLIC_*\` leaks or \`SECURITY DEFINER\` pitfalls).
3. Backward compatibility: could this database or API change break older mobile app binaries still installed on users' phones?
4. Test integrity: are any tests vacuous, mocked around real DB rules, or conditionally skipped?

List concrete findings by severity (Blocker / Warning / Nit) with exact file & line references so we can verify each finding in code before deciding to merge.`,
      },
    ],
    checklist: [
      {
        id: 'c5-two-dbs',
        text: 'Created two separate Supabase projects: Staging and Production',
        why: 'Guarantees testing and experiments can never touch real user data.',
      },
      {
        id: 'c5-branch-protection',
        text: 'Turned on GitHub Branch Protection with required CI status checks on both staging and main',
        why: 'Ensures neither a human nor an agent can accidentally merge around failing checks.',
      },
      {
        id: 'c5-review-gate',
        text: 'Adopted the PR review gate: independent agent diff review + CI green on the exact commit + explicit human "go"',
        why: 'Replaces reading every line of code yourself without relying blindly on tests alone.',
      },
      {
        id: 'c5-side-by-side',
        text: 'Configured distinct app names/bundle IDs in app.config.ts and created RELEASE.md',
        why: 'Lets you test Staging and Production side-by-side on your phone with a repeatable release order.',
      },
    ],
  },
  {
    id: 'deploy',
    number: 7,
    phaseTag: 'Shipping',
    shortTitle: 'App Stores, Privacy Forms & OTA',
    title: 'Ship to Web, iOS, and Android (And Pass Store Review)',
    subtitle:
      'Deployment is the steepest learning curve—mostly because of Apple and Google accounts, privacy declarations, and OTA nuances. Know the rules ahead of time and let your agent draft the paperwork.',
    readTime: '7 min read',
    pmPrinciple:
      'Treat Apple Developer enrollment, Google Play verification, and both stores\' Privacy / Data Safety forms as long-lead program dependencies—start them weeks before launch, not the night before.',
    sections: [
      {
        heading: 'Accounts & Builds to Set Up Early',
        paragraphs: [
          'For Web: connect your GitHub repo to EAS Hosting or Vercel—every Pull Request gets a preview URL, and merging to main updates your live website automatically.',
          'For Mobile (iOS & Android): Expo Application Services (EAS) builds your native binaries in the cloud and submits them to the stores. You will need Expo (free to start), Apple Developer Program ($99/year), and Google Play Console ($25 one-time fee). Remember: YOU run the final EAS production builds and store submissions using the commands your agent prepares.',
        ],
      },
      {
        heading: 'Store Privacy Forms (Not Just a Privacy Policy URL!)',
        paragraphs: [
          'Beyond hosting a Privacy Policy webpage, both Apple App Store Connect (App Privacy "nutrition label") and Google Play Console (Data Safety form) require you to accurately declare every type of data collected by your app AND every third-party SDK you include (Sentry, Firebase, PostHog, RevenueCat, Supabase, etc.).',
          'Both humans and AI agents routinely under-declare—for instance, marking crash logs or analytics as "not linked to the user" when a user ID is actually attached. Every time you add a new SDK, update both store forms before releasing. On Google Play, also complete the Advertising ID declaration (SDKs like Firebase Analytics can pull in that permission automatically) and provide a public web URL for account deletion requests.',
        ],
      },
    ],
    tables: [
      {
        title: 'Two Ways to Update Your Live Mobile App (Crucial Nuances)',
        headers: ['Update Type', 'When to Use It', 'Store Review & Rollout Behavior'],
        rows: [
          [
            'Over-the-Air (OTA) via eas update',
            'UI tweaks, copy changes, JS/TS bug fixes (non-first-launch screens).',
            'No store review — reaches ONLY builds with the exact same runtimeVersion, on their next app launch(es). Test on staging channel first!',
          ],
          [
            'Full Native Build via eas build',
            'Native SDKs (RevenueCat, Sentry native, camera, push), Expo SDK upgrades, OR fixes to first-launch onboarding/paywall screens.',
            'Yes — cut a fresh build with the release code, test that exact binary on TestFlight / Internal Track, then submit & promote that exact build.',
          ],
        ],
      },
    ],
    risks: [
      {
        title: 'Very Common Store Rejection (Guideline 5.1.1(v)): Missing Account Deletion',
        detail:
          'If users can create an account in your app, Apple frequently rejects submissions that lack an in-app "Delete Account" flow in Settings. Google Play requires account deletion too—AND requires a public web URL where users can request deletion even after uninstalling the app.',
      },
      {
        title: 'Trap: Expecting OTA Updates to Fix First-Launch Screens or Old Binaries',
        detail:
          'An OTA update applies on the user\'s next launch—so anything running on first launch (onboarding, initial paywall) executes the code baked into the binary! Never promote an old binary and rely on an OTA to patch it for new users; cut, test, and promote a fresh binary.',
      },
      {
        title: 'Trap: Under-Declaring SDK Data Collection on Store Privacy Forms',
        detail:
          'If your app bundles Sentry, Firebase, analytics, or RevenueCat, those SDKs send device/usage data off the phone. Audit every single SDK before filling out App Store Connect → App Privacy and Google Play → Data Safety.',
      },
    ],
    prompts: [
      {
        id: 'p6-eas',
        label: 'Configure EAS Builds, Runtime Versions, OTA Channels & Web Hosting',
        whenToUse: 'Use this when ready to ship your first Staging preview build to TestFlight, Android Internal Track, and Web.',
        template: `Help me configure universal deployment for "{{appName}}":
1. Set up \`eas.json\` with \`development\` (for \`expo-dev-client\`), \`preview\` (Staging env for TestFlight / Android Internal Testing), and \`production\` (Production env for public stores) profiles.
2. Configure Expo Updates (OTA) with explicit \`runtimeVersion\` policy and separate \`preview\` and \`production\` channels so we always test OTAs on staging before promoting.
3. Set up web deployment (EAS Hosting or Vercel) with automatic Staging previews and Production deploys.
4. Give me the exact commands—one step at a time—so I can connect my Expo, Apple Developer, and Google Play accounts and trigger my first Staging build myself.`,
      },
      {
        id: 'p6-compliance',
        label: 'App Store, Play Store & SDK Privacy Form Audit',
        whenToUse: 'Run this before submitting to Apple App Store Connect or Google Play Console—and whenever you add a new SDK.',
        template: `Audit "{{appName}}" for Apple App Store and Google Play submission readiness:
1. Verify we have an in-app "Delete Account" flow in Settings (Apple Guideline 5.1.1(v)) AND a public web deletion request page (e.g., \`/delete-account\`) required by Google Play, plus a public \`/privacy\` policy page.
2. **SDK Data Collection Audit:** Inspect \`package.json\` and native configs, list EVERY third-party SDK (Sentry, analytics, RevenueCat, Supabase, Firebase, etc.) and exactly what data each sends off the device, check whether any SDK pulls in the Android Advertising ID permission, and draft accurate answers for BOTH:
   - Apple App Store Connect → App Privacy ("nutrition label")
   - Google Play Console → Data Safety form
3. Verify icons, splash screen, and native permission strings (\`Info.plist\` / \`AndroidManifest.xml\`) contain zero placeholders or unused permissions.
4. Give me a plain-English launch checklist (screenshots, demo reviewer credentials, and commands I should run to cut and test the exact release binary before submitting).`,
      },
    ],
    checklist: [
      {
        id: 'c6-accounts',
        text: 'Enrolled in Expo, Apple Developer Program ($99/yr), and Google Play Console ($25 one-time)',
        why: 'Identity verification can take days—unblock these well before launch.',
      },
      {
        id: 'c6-account-delete',
        text: 'Built and tested in-app Account Deletion AND published public /privacy and /delete-account web URLs',
        why: 'Satisfies both Apple Guideline 5.1.1(v) and Google Play\'s web account-deletion requirement.',
      },
      {
        id: 'c6-privacy-forms',
        text: 'Audited every SDK in the app and accurately completed App Store App Privacy + Play Data Safety (+ Advertising ID check)',
        why: 'Prevents store compliance rejections and privacy mismatches when adding Sentry/analytics/payments.',
      },
      {
        id: 'c6-testflight',
        text: 'Tested the exact fresh release binary on physical phones via TestFlight & Play Internal Track (not relying on an OTA patch)',
        why: 'Compiled binaries and first-launch flows behave differently from local dev previews.',
      },
    ],
  },
  {
    id: 'payments',
    number: 8,
    phaseTag: 'Monetization',
    shortTitle: 'Payments (Stripe vs. App Stores)',
    title: 'Collect Payments Without Violating Store Rules',
    subtitle:
      'Skip this step if your v1 is free. When you do charge users, picking the right payment rail for Web vs. Mobile—and verifying purchases server-side—saves weeks of pain.',
    readTime: '4 min read',
    pmPrinciple:
      'Don\'t drop a raw Stripe checkout inside an iPhone app for digital subscriptions. Match the payment rail to what you are selling and where the user buys it, and always validate entitlement status on the server.',
    sections: [
      {
        heading: 'The Simple Rule of Thumb',
        paragraphs: [
          'If you are selling on the Web—or selling real-world physical goods or in-person services (like booking a guide, buying gear, or paying an invoice)—use Stripe (or Square).',
          'If you are selling digital features or subscriptions ("Pro Plan") inside an iOS or Android app, Apple and Google generally require native In-App Purchases (IAP). RevenueCat wraps Apple\'s and Google\'s billing systems into one clean SDK that syncs cleanly with Stripe on the web. Note: because RevenueCat is a native SDK, test it using an Expo Development Build (`expo-dev-client`) or TestFlight—not Expo Go.',
        ],
      },
    ],
    tables: [
      {
        title: 'Which Payment System Should You Use?',
        headers: ['What You\'re Selling', 'Where They Pay', 'Recommended Tool'],
        rows: [
          ['Physical goods or real-world services', 'Web, iOS, or Android', 'Stripe (or Square)'],
          ['Digital subscriptions / Pro features', 'Web browser', 'Stripe Checkout'],
          ['Digital subscriptions / Pro features', 'Inside iOS & Android apps', 'RevenueCat (wraps Apple & Google IAP) + Stripe on Web'],
        ],
      },
    ],
    risks: [
      {
        title: 'Trap: Trusting the phone or browser to say "user is Pro"',
        detail:
          'Never update a user\'s paid subscription status directly from client code—tech-savvy users can spoof that. Always verify payment webhooks securely on the server (e.g., Supabase Edge Functions) before unlocking paid features.',
      },
      {
        title: 'Trap: Testing with live credit cards or live keys in Staging',
        detail:
          'Always wire up Stripe Test Mode and Apple/Google Sandbox accounts in Staging first. Only add live secret keys in Production server environment variables—and update both Store Privacy forms once you add RevenueCat or Stripe SDKs.',
      },
    ],
    prompts: [
      {
        id: 'p7-payments',
        label: 'Choose Payment Architecture & Wire Sandbox Mode',
        whenToUse: 'Use this when you are ready to monetize (or skip for now if v1 is free!).',
        template: `I want to monetize "{{appName}}" by selling: [DESCRIBE WHAT YOU ARE SELLING — e.g., a $9/mo digital Pro subscription OR booking real-world services].

1. Recommend whether we should use Stripe, RevenueCat (Apple/Google IAP), or both across Web, iOS, and Android so we stay compliant with Apple and Google store policies.
2. Design the architecture so subscription/payment status is updated ONLY via secure server-side webhooks (e.g., Supabase Edge Functions) and covered by \`AUTHORIZATION-MATRIX.md\` so clients cannot write their own subscription tier.
3. Note any Expo Development Build (\`expo-dev-client\`) setup and Store Privacy form updates required for the payment SDK.
4. Walk me through setting up Sandbox / Test Mode in our Staging environment first, and give me a test plan to verify a purchase, cancellation, and "Restore Purchases" button.`,
      },
    ],
    checklist: [
      {
        id: 'c7-compliant-rail',
        text: 'Confirmed your payment provider complies with Apple/Google digital vs. physical goods rules (or skipped if v1 is free)',
        why: 'Avoids painful late-stage App Store rejections.',
      },
      {
        id: 'c7-webhooks',
        text: 'Verified paid status is updated server-side via webhooks and protected in AUTHORIZATION-MATRIX.md',
        why: 'Prevents tampering and keeps Web + iOS + Android subscriptions synced.',
      },
      {
        id: 'c7-sandbox',
        text: 'Completed an end-to-end Sandbox/Test purchase and Restore Purchases check on a real dev/staging build',
        why: 'Apple reviewers explicitly test both purchasing and restoring purchases.',
      },
    ],
  },
  {
    id: 'launch-ops',
    number: 9,
    phaseTag: 'Launch Readiness',
    shortTitle: 'Monitoring, Costs & Launch Check',
    title: 'Put Safety Nets in Place Before Opening to Users',
    subtitle:
      'Put two lightweight safety nets in place—crash monitoring and hard spend caps—and run one final Go / No-Go verification before promoting to public Production.',
    readTime: '4 min read',
    pmPrinciple:
      'Users almost never email you when an app crashes—they just close it. Automated crash alerts, database backups, and hard billing caps let you sleep peacefully once real users arrive.',
    sections: [
      {
        heading: 'Three Lightweight Safety Nets Before Going Public',
        paragraphs: [
          '1. Crash & Error Monitoring (Sentry): Sentry\'s free tier plugs into Expo (via Development/Store builds) and Web, alerting you with the exact screen and stack trace whenever a user hits a crash—which you can hand straight to your AI agent with a request for a regression test.',
          '2. Billing & Spend Caps: On any metered service (AI APIs, Maps, SMS, Supabase, cloud hosting), set hard monthly spending limits and email alerts before launching so a runaway loop or traffic spike can never surprise your credit card.',
          '3. Backups & Least-Privilege Credentials: Confirm Production Supabase backups are enabled, and double-check that production secrets live only in Production deployment settings—not on your laptop or in AI agent chats.',
        ],
      },
    ],
    risks: [
      {
        title: 'Trap: Uncapped AI or Cloud API Bills',
        detail:
          'A single infinite loop bug calling an AI API or Maps API can burn hundreds of dollars overnight. Always set provider spending caps AND add rate limiting on server endpoints your app calls.',
      },
      {
        title: 'Trap: Forgetting to update Store Privacy forms after adding Sentry',
        detail:
          'Adding Sentry (or PostHog analytics) adds off-device telemetry—remember to update both Apple App Privacy and Google Play Data Safety declarations before submitting!',
      },
    ],
    prompts: [
      {
        id: 'p8-monitoring',
        label: 'Add Sentry Crash Tracking & Final Launch Readiness Check',
        whenToUse: 'Run this right before promoting v1 from Staging to Production for public users.',
        template: `Prepare "{{appName}}" for public Production launch:
1. Integrate Sentry error and crash monitoring for both Mobile (Expo) and Web, tagged by environment (\`staging\` vs. \`production\`), with private source-map upload (confirming source maps are NOT publicly served), and help me trigger one test error in Staging.
2. Audit any external API calls or Supabase Edge Functions for infinite-loop risks and add basic rate limiting where needed.
3. Run a complete Launch Readiness Review across our repo and deployed Staging environment:
   - TypeScript, lint, and unconditional tests passing (report exact counts, 0 skipped)
   - Every \`AUTH-xx\` rule verified against deployed Staging API
   - Zero secrets in \`EXPO_PUBLIC_*\` or built bundles
   - Privacy Policy, Account Deletion (in-app + web URL), and Store Privacy Forms updated for Sentry/SDKs
4. Give me a plain-English Go / No-Go summary and the exact release commands for ME to run to promote to Production.`,
      },
    ],
    checklist: [
      {
        id: 'c8-sentry',
        text: 'Wired up Sentry crash reporting (without exposing public source maps) and verified a test alert arrives',
        why: 'You\'ll know about production crashes minutes after they happen—with exact errors to hand your agent.',
      },
      {
        id: 'c8-spend-caps',
        text: 'Set hard monthly billing alerts / spend caps on all cloud, database, and API accounts',
        why: 'Protects your credit card from accidental infinite loops or viral spikes.',
      },
      {
        id: 'c8-backup',
        text: 'Confirmed database backups are enabled on Production Supabase',
        why: 'Gives you recovery insurance if anything ever goes wrong post-launch.',
      },
      {
        id: 'c8-ship',
        text: 'Promoted Staging → Production yourself after green CI and celebrated shipping v1!',
        why: 'You just managed an AI engineering team all the way to a real production launch.',
      },
    ],
  },
  {
    id: 'after-v1',
    number: 10,
    phaseTag: 'Operating at Scale',
    shortTitle: 'After v1: Live Users & Parallel Agents',
    title: 'Operating After v1: The Missing 10% Once Real Users Arrive',
    subtitle:
      'Once your app is live in the App Store and Play Store, the rules change. Master backward compatibility, OTA edge cases, feature flags, real issue tracking, and running multiple AI agents safely in parallel.',
    readTime: '6 min read',
    pmPrinciple:
      'Shipping v1 is day one. Operating a live mobile app cleanly comes down to respecting old app binaries in the wild, shipping risky features dark behind kill switches, tracking "merged" separately from "shipped," and isolating parallel AI agents with git worktrees.',
    sections: [
      {
        heading: '1. Old App Versions Live Forever (Backward Compatibility)',
        paragraphs: [
          'Unlike a website where everyone gets your latest code on refresh, you cannot force mobile users to update immediately. Every database and API change must keep working for older app versions already sitting on phones.',
          'Always prefer additive changes: add the new column or function, keep the old one working, and remove the old one in a later cleanup once no supported version uses it. Follow one strict rollout order: database → server/web → OTA → store build, never the reverse.',
        ],
      },
      {
        heading: '2. Production OTA Rules (Beyond "Ships in Minutes")',
        paragraphs: [
          'Treat every OTA update like a real production release: publish to your staging channel and verify it on a real device first. Remember three hidden traps: (a) an OTA only reaches binaries with the exact matching runtimeVersion—mismatches silently receive nothing; (b) users receive the update on their next launch or two, so first-launch screens (onboarding, initial paywall) run binary code; and (c) data persisted on the phone (React Query caches, AsyncStorage, MMKV) survives an OTA—so version your cache keys whenever a data shape changes, or new code will render old cached shapes and crash.',
        ],
      },
      {
        heading: '3. Feature Flags as Kill Switches',
        paragraphs: [
          'Ship major new features "dark" behind a feature flag (PostHog, Statsig, LaunchDarkly, or a simple server config table). Turn the flag on for your own test account first, then roll out gradually. If something misbehaves in production, flipping the flag off is an instant kill switch—no emergency store build needed. Two rules: flags should always fail closed (default OFF if the flag service is unreachable), and document what each flag controls in its description.',
        ],
      },
      {
        heading: '4. Issue Tracking & a Real "Done" Lifecycle',
        paragraphs: [
          'PRODUCT.md milestones are great for v1, but once live, move work into GitHub Issues (your agents can read and update them via `gh`). Use a clear lifecycle: In Progress → Fix Pending (merged, not yet deployed) → Needs Validation (live on staging/prod) → Closed ONLY after verified where users actually are. Never confuse "merged" with "shipped," and keep one repeatable Release Checklist issue per release (iOS & Android device checks, crash-report check before promoting, store privacy form check).',
        ],
      },
      {
        heading: '5. Running Several AI Agents at Once',
        paragraphs: [
          'Once you are comfortable, you can run 2–3 agents on separate issues simultaneously—if you keep them isolated. Give each agent its own `git worktree` so they never collide in the same working folder, avoid `git stash` (it is shared across worktrees!), always push with an explicit refspec (`git push origin my-branch:refs/heads/my-branch` so a branch cut from `origin/staging` never accidentally pushes straight to `staging`), watch laptop RAM when running parallel test suites, and end every checkpoint with a 5-line handoff note (state, decisions, next steps) so fresh sessions pick up cleanly.',
        ],
      },
    ],
    tables: [
      {
        title: 'Post-v1 Operating Cheat Sheet',
        headers: ['Practice', 'Golden Rule'],
        rows: [
          ['Schema & API Changes', 'Additive first; roll out strictly in order: database → server/web → OTA → store build.'],
          ['Persisted Phone Caches', 'Bump cache key version whenever a persisted response shape changes across an OTA.'],
          ['Feature Flags', 'Fail closed (OFF when unreachable) and document what each flag controls.'],
          ['Issue Lifecycle', 'Merged ≠ Shipped. Close issues only after verifying in Staging/Production.'],
          ['Parallel AI Agents', 'One git worktree per agent, never rely on git stash, push with explicit refspecs.'],
        ],
      },
    ],
    risks: [
      {
        title: 'Trap: Persisted phone cache crashing your app right after an OTA update',
        detail:
          'When you change a field name or data shape in an OTA, users\' phones still hold yesterday\'s cached JSON in React Query persistence or MMKV. Version your cache keys on any shape change so the new code cleanly ignores stale cached data.',
      },
      {
        title: 'Trap: Bare `git push` from a branch cut off `origin/staging`',
        detail:
          'A branch created directly from `origin/staging` can inherit `staging` as its upstream—meaning a bare `git push` can accidentally push straight to `staging`! Always use explicit refspecs (`git push origin my-branch:refs/heads/my-branch`) and keep Branch Protection enabled.',
      },
      {
        title: 'Trap: Staying in a long, tangled agent chat instead of handing off cleanly',
        detail:
          'When a thread gets long or loops twice on the same bug, have the agent write a 5-line handoff note (current state, key decisions, next step), commit what works, and start a fresh session.',
      },
    ],
    prompts: [
      {
        id: 'p10-ops-setup',
        label: 'Upgrade Repo for Post-v1 Operations (Flags, Release Template & Worktrees)',
        whenToUse: 'Use this right after your v1 launch once real users are using the app.',
        template: `Now that "{{appName}}" is live with real users, help me put post-v1 operating habits in place:
1. Create a reusable GitHub Issue template (\`.github/ISSUE_TEMPLATE/release-checklist.md\`) covering: backward-compatibility check, additive DB migration order, Staging & Production device QA on iOS + Android + Web, Sentry crash-rate check before promoting, and Store Privacy form check if any SDK changed.
2. Check our client persistence layer (React Query cache / AsyncStorage / MMKV) and add a versioned cache key so future OTA updates never crash on old persisted data shapes.
3. Add a simple fail-closed Feature Flag helper (defaulting to OFF if unreachable) and document how we roll out new features to test accounts first.
4. Add a short "Parallel Agents & Handoff" section to \`AGENTS.md\` covering \`git worktree\` isolation, avoiding shared \`git stash\`, explicit \`git push origin <branch>:refs/heads/<branch>\` refspecs, and writing concise handoff notes at checkpoints.`,
      },
    ],
    checklist: [
      {
        id: 'c10-compat',
        text: 'Confirmed every post-v1 schema/API change is backward compatible for older store binaries and follows DB → server → OTA → store order',
        why: 'Old mobile binaries stay installed on real phones for months.',
      },
      {
        id: 'c10-cache-ver',
        text: 'Versioned persisted client caches and verified OTA runtimeVersion & staging-channel testing',
        why: 'Prevents stale phone data or mismatched runtime versions from breaking live updates.',
      },
      {
        id: 'c10-flags-issues',
        text: 'Set up fail-closed feature flags and a GitHub Issues lifecycle (In Progress → Fix Pending → Needs Validation → Closed)',
        why: 'Gives you instant kill switches and ensures nobody mistakes "merged" for "shipped."',
      },
      {
        id: 'c10-parallel',
        text: 'Documented git worktrees, explicit push refspecs, and handoff notes for running multiple agents safely',
        why: 'Lets you scale your AI engineering team cleanly without branch collisions.',
      },
    ],
  },
];
