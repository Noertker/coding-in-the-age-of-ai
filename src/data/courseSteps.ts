import { AgentOption, CourseStep } from '../types';

export const AGENT_OPTIONS: AgentOption[] = [
  'Any AI Coding Agent',
  'Google Antigravity',
  'Cursor',
  'Claude Code',
  'OpenAI Codex',
  'Windsurf',
  'GitHub Copilot',
];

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
      'At Meta, great Technical Program Managers never write or review every line of code. They succeed by setting clear specs, sequencing milestones, unblocking dependencies, and enforcing release gates. Managing AI coding agents works the exact same way.',
    sections: [
      {
        heading: 'Why This Playbook Exists',
        paragraphs: [
          'Over 5 years ago, I dove deep into app development and software architecture. Before that, I built my career as a Technical Program Manager leading large software engineering programs at Meta—and I have worked as a security engineer myself. Along the way, I learned to code hands-on, trained in AWS system architecture, designed IoT research platforms, and deployed apps across all kinds of infrastructures.',
          'Today, AI coding agents are so capable that I rarely write—or even review—the code line-by-line anymore. Instead, I manage AI agents the exact same way I managed engineering programs, backed by real security-engineering verification habits (like human-readable Authorization Matrices and fault-injected security tests). While AI can coach you through almost anything, you still "don\'t know what you don\'t know." This playbook hands you that missing 10% one step at a time.',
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
          ['Set team standards & guardrails', 'Maintain AGENTS.md with non-negotiable security, architecture, and Git rules.'],
          ['Break work into small milestones', 'Use Plan Mode first; build and verify one small feature per branch.'],
          ['Manage external dependencies', 'Unblock GitHub, Supabase, Apple, Google, and payment accounts early.'],
          ['Enforce release quality gates', 'Use automated checks (TypeScript, tests, Staging QA) instead of reading code.'],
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
        whenToUse: 'Paste this at the start of your very first session with your AI coding agent.',
        template: `I am building a universal mobile (iOS + Android) and web app called "{{appName}}".
Here is what it does: {{appIdea}}

Important context about how we will work together:
1. Treat me like a Technical Program Manager who does not want to write code by hand, but cares deeply about clean architecture, security, and real production practices.
2. Always explain architectural decisions and trade-offs in plain English before making big changes.
3. Never write code until you present a short, numbered plan and I approve it.
4. Before we build any features, verify that Node.js, Git, and our local development tools are installed on my computer, and tell me in plain English what is missing.`,
      },
    ],
    checklist: [
      {
        id: 'c0-personalize',
        text: 'Personalized your App Name and 1-sentence idea at the top of this playbook',
        why: 'Every prompt in steps 1–9 will automatically fill in your project details.',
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
          '2. The Core Engine (Node.js LTS & Git): Node.js runs your JavaScript/Expo app locally, and Git tracks your code snapshots. Your AI agent can check and help install both in two minutes.',
          '3. Expo Go on Your Phone: Download the free "Expo Go" app from the Apple App Store or Google Play Store. Make sure your phone and laptop are on the same Wi-Fi network so scanning the QR code opens your live app instantly.',
        ],
      },
      {
        heading: 'A 30-Second Guide to the Built-In Terminal',
        paragraphs: [
          'You never need to become a terminal wizard—just learn two tiny habits inside VS Code / your IDE: open the terminal pane via the top menu (Terminal → New Terminal, or press Ctrl + `), and know that pressing Ctrl + C stops whatever server is currently running. Let your AI agent run one-off commands, and use your own terminal tab when you want to keep a live preview server (like npx expo start with its QR code) running while you test.',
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
    ],
    prompts: [
      {
        id: 'p1-local-setup',
        label: 'Inspect My Computer & Verify Local Dev Tools',
        whenToUse: 'Open your new empty project folder in VS Code (or Antigravity/Cursor), open your AI agent extension, and paste this first.',
        template: `I just set up my editor on my computer to build "{{appName}}" ({{appIdea}}).
Before we build anything, run a quick health check on my machine and guide me in plain English:
1. Check my operating system and whether Node.js (v20 or v22 LTS), npm, Git, and the GitHub CLI (\`gh\`) are installed and working.
2. If anything is missing or outdated, give me the simplest copy-paste install command (or download link) and verify it after I install it.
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
        why: 'Makes running local previews and seeing Expo QR codes effortless.',
      },
      {
        id: 'c1-tools',
        text: 'Verified Node.js (LTS) and Git are installed on your computer',
        why: 'The two free core tools required to run Expo locally and sync with GitHub.',
      },
      {
        id: 'c1-expogo',
        text: 'Downloaded the free Expo Go app on your iPhone or Android phone (same Wi-Fi as your laptop)',
        why: 'Lets you preview your real mobile app on your phone within seconds.',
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
          'Create a free account at github.com and connect your AI coding agent to it. Once connected, you can simply tell your agent to save checkpoints, create branches, and open Pull Requests on your behalf.',
        ],
      },
      {
        heading: 'The Golden Habit: Commit Every Working Milestone',
        paragraphs: [
          'Every time a feature works—even something small like a login screen—tell your agent to commit and push it to GitHub. If your next prompt sends the agent down a rabbit hole, you can revert to your last working snapshot in five seconds.',
        ],
      },
    ],
    risks: [
      {
        title: 'Trap: Accidentally uploading passwords or API keys to GitHub',
        detail:
          'Even in a private repository, committing secret keys (.env files) is a major security habit to break early. Bots scan public repos within seconds and steal exposed keys. Always configure .gitignore on day one.',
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
3. Create a strict \`.gitignore\` file for an Expo (React Native + Web) and Supabase project so \`.env\`, \`.env.*\`, \`node_modules/\`, and build artifacts can NEVER be committed.
4. Create a new PRIVATE repository on my GitHub account named \`{{appNameSlug}}\` and push our initial commit.
5. Verify that \`git status\` is clean and show me the URL of my new repo.`,
      },
    ],
    checklist: [
      {
        id: 'c1-account',
        text: 'Created a free GitHub account and logged in via your agent or terminal',
        why: 'Every hosting, build, and CI tool connects directly to GitHub.',
      },
      {
        id: 'c1-private-repo',
        text: 'Created a private repository and verified your first commit appears on github.com',
        why: 'Confirms your cloud backup and undo button are actively wired up.',
      },
      {
        id: 'c1-gitignore',
        text: 'Confirmed .gitignore blocks .env files, secrets, and node_modules',
        why: 'Prevents accidental API key leaks from day one.',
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
    readTime: '4 min read',
    pmPrinciple:
      'You would never let an engineering team build for two weeks without a PRD and coding standards. Writing PRODUCT.md and AGENTS.md takes 10 minutes and prevents 80% of AI hallucinations and rework.',
    sections: [
      {
        heading: 'The Two Files That Keep Every Agent Aligned',
        paragraphs: [
          'PRODUCT.md is your living Product Requirements Document (PRD). It describes who the app is for, the single core problem it solves, and the first 3–5 milestones in plain English.',
          'AGENTS.md is your team charter—the open standard recognized across modern AI coding agents (with a one-line pointer in CLAUDE.md for full compatibility). It encodes your non-negotiable Program Manager rules: always plan before coding, enforce database security, keep mobile and web working together, never commit secrets, and run automated checks before claiming a task is done.',
        ],
      },
    ],
    risks: [
      {
        title: 'Trap: Asking AI to "build the whole app" in one prompt',
        detail:
          'Giant prompts produce sprawling, fragile code that looks impressive for 5 minutes and collapses as soon as you try to change anything. Scope your v1 to 3 core user flows and build them one milestone at a time.',
      },
      {
        title: 'Trap: Letting the agent skip verification',
        detail:
          'AI agents are eager to please and will happily say "Done!" even when TypeScript fails or a screen crashes. Putting explicit exit criteria inside AGENTS.md forces the agent to run checks before handing work back to you.',
      },
    ],
    prompts: [
      {
        id: 'p2-prd-agents',
        label: 'Interview Me & Create PRODUCT.md + AGENTS.md',
        whenToUse: 'Use this before scaffolding app screens so your agent has a clear spec and rulebook.',
        template: `Before we write any application code for "{{appName}}" ({{appIdea}}), help me create our two foundational Program Management files in the root of this repository:

1. First, interview me with 5 concise questions (one message) about my target users, the 3 must-have v1 features, what is explicitly OUT of scope for v1, and whether users need accounts/login.
2. After I answer, generate \`PRODUCT.md\` with a crisp vision, v1 scope, data entities in plain English, and numbered build milestones.
3. Also generate \`AGENTS.md\` (plus a one-line \`CLAUDE.md\` pointing to \`AGENTS.md\`) with strict engineering guardrails for our Universal Expo Router (iOS, Android, Web) + Supabase + TypeScript stack:
   - Always present a brief plan before editing files
   - Never hardcode secrets or disable Supabase Row-Level Security (RLS)
   - Keep all screens responsive across both Mobile and Web
   - Work in feature branches and commit clean milestones
   - Always run TypeScript type-checking and tests before marking any task complete.`,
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
        text: 'Created AGENTS.md (and CLAUDE.md pointer) with security, plan-first, and verification rules',
        why: 'Guarantees any AI agent you open in this repo follows your exact standards.',
      },
      {
        id: 'c2-commit',
        text: 'Committed PRODUCT.md and AGENTS.md to GitHub',
        why: 'Locks in your baseline spec before code generation begins.',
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
      'Virtually all apps store data and user accounts. You do not need to read raw SQL to keep user data safe—you need a human-readable Authorization Matrix, Row-Level Security, and tests proven non-vacuous through fault injection.',
    readTime: '6 min read',
    pmPrinciple:
      'AI agents love turning off security rules "just to make an error go away"—and they often write fake ("vacuous") tests that pass even when security is broken. Your AUTHORIZATION-MATRIX.md with unique IDs and fault-injected tests makes security readable for you and verifiable for your agents.',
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
          'As a Program Manager, you should not have to read 200 lines of raw SQL to verify who can see what. Instead, create a single file in your repo called AUTHORIZATION-MATRIX.md that lists every table, every user role (Anonymous, Logged-in Owner, Other User, Admin), and every allowed or denied action—each with a unique Rule ID (AUTH-01, AUTH-02, AUTH-03…).',
          'That file becomes THE contract for your AI agents. Every single AUTH-xx line item must map 1-to-1 to an automated security test—and before you trust those tests, have your agent prove each test is NOT vacuous using fault injection: temporarily break the security rule, confirm that specific test FAILS (turns red), then restore the rule and confirm it PASSES (turns green).',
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
        headers: ['Rule ID', 'Table', 'Actor / Role', 'Plain-English Rule (Allowed / Denied)'],
        rows: [
          ['AUTH-01', 'profiles', 'Anonymous (logged out)', 'DENY reading or writing any user profile.'],
          ['AUTH-02', 'profiles', 'Logged-in Owner', 'ALLOW reading & updating ONLY their own profile row.'],
          ['AUTH-03', 'projects', 'Other Logged-in User', 'DENY reading, editing, or deleting another user\'s private project.'],
          ['AUTH-04', 'projects', 'Logged-in Owner', 'ALLOW full CRUD on projects where owner_id = auth.uid().'],
        ],
      },
    ],
    risks: [
      {
        title: 'Critical Security Risk: Missing Row-Level Security (RLS)',
        detail:
          'Without RLS enabled on every Supabase table, anyone with your public app key could query or overwrite every other user\'s data. Always require your agent to enable RLS and map every policy directly to an ID in AUTHORIZATION-MATRIX.md.',
      },
      {
        title: 'Silent Killer: Vacuous AI Security Tests (Tests That Always Pass)',
        detail:
          'AI agents frequently write "vacuous" tests—mocking out the database, running with an admin key, or asserting nothing meaningful—so the test suite stays green even when security is completely broken. Fault injection (temporarily breaking each rule one by one to prove its test actually fails) catches fake tests 100% of the time.',
      },
      {
        title: 'Trap: Making manual dashboard edits instead of SQL migration files',
        detail:
          'If you click around in the Supabase dashboard to add columns, your Staging and Production databases will drift out of sync. Save every schema change as a SQL migration file inside supabase/migrations/ in GitHub.',
      },
      {
        title: 'Trap: Using the secret service_role key inside your mobile/web app',
        detail:
          'Only the public/anon key belongs in your frontend app. The service_role key bypasses all security and must NEVER touch your mobile or browser code.',
      },
    ],
    prompts: [
      {
        id: 'p3-schema',
        label: 'Design Schema, AUTHORIZATION-MATRIX.md & RLS Migrations',
        whenToUse: 'Run this after creating your free Supabase project (start with a Staging project first!).',
        template: `Based on \`PRODUCT.md\` for "{{appName}}", let's set up our Supabase backend and security contract cleanly:
1. Propose our initial database tables and relationships in plain English before writing SQL.
2. Create \`AUTHORIZATION-MATRIX.md\` in the repo root as THE human-readable source of truth for data access. Give EVERY rule a unique ID (\`AUTH-01\`, \`AUTH-02\`, etc.) covering Anonymous, Owner, Other Authenticated User, and Admin roles across SELECT, INSERT, UPDATE, and DELETE for every table.
3. Pause and let me review \`AUTHORIZATION-MATRIX.md\` in plain English before writing migrations.
4. Once I approve, create version-controlled SQL migration files in \`supabase/migrations/\` that enable Row-Level Security (RLS) on EVERY table and comment each SQL policy with its matching \`AUTH-xx\` Rule ID.
5. Create an \`.env.example\` showing only public client keys (never \`service_role\`) and guide me through setting up my local \`.env\` safely.`,
      },
      {
        id: 'p3-audit',
        label: 'Security Verification & Fault-Injection Audit Prompt',
        whenToUse: 'Run this after migrations are applied—and re-run it whenever you add new tables or permissions!',
        template: `Perform a strict, non-vacuous security verification of "{{appName}}" against \`AUTHORIZATION-MATRIX.md\`:
1. Confirm EVERY single \`AUTH-xx\` line item in \`AUTHORIZATION-MATRIX.md\` has a dedicated automated test tagged with that exact \`AUTH-xx\` ID, running against real Supabase/Postgres RLS (NOT mocked clients and NOT using the \`service_role\` key to bypass RLS).
2. Check for any tables or columns in \`supabase/migrations/\` that are missing from \`AUTHORIZATION-MATRIX.md\` or lack \`ENABLE ROW LEVEL SECURITY\`.
3. **Fault-Injection Check (Anti-Vacuous Proof):** For EACH \`AUTH-xx\` test individually:
   - Temporarily weaken or disable the exact RLS policy/rule it protects
   - Run that specific test and confirm it FAILS (proving the test actually catches a real breach)
   - Restore the policy and confirm the test PASSES again
   - Make sure zero temporary fault-injection edits remain in the repo when finished.
4. Scan the codebase to confirm zero hardcoded secrets, zero \`service_role\` keys in client code, and \`.env\` ignored by Git.
5. Report back a clean table showing each \`AUTH-xx\` ID, Test Name, Fault-Injection Result (Failed When Broken -> Passed When Restored), and any gaps found.`,
      },
    ],
    checklist: [
      {
        id: 'c3-project',
        text: 'Created your Supabase project and stored keys ONLY in local .env (never committed)',
        why: 'Keeps credentials out of your codebase while letting your app connect.',
      },
      {
        id: 'c3-auth-matrix',
        text: 'Created and personally reviewed AUTHORIZATION-MATRIX.md with unique Rule IDs (AUTH-01, AUTH-02, …)',
        why: 'Gives you one plain-English security source of truth you can verify without reading SQL.',
      },
      {
        id: 'c3-migrations',
        text: 'Saved all tables and RLS policies as SQL migration files in supabase/migrations/',
        why: 'Lets you reproduce the exact same secured database in Staging and Production.',
      },
      {
        id: 'c3-fault-injection',
        text: 'Verified 1-to-1 automated tests for every AUTH-xx rule AND ran fault-injection checks proving none are vacuous',
        why: 'Guarantees your security tests actually catch real breaches instead of silently passing on broken rules.',
      },
      {
        id: 'c3-no-service-key',
        text: 'Confirmed the secret service_role key is NOT used anywhere in the client app',
        why: 'Anything bundled into a phone or web app can be inspected by users.',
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
          'During development, you can preview the web app instantly in your browser AND scan a QR code with the free Expo Go app on your physical iPhone or Android phone to feel the real app in your hand.',
        ],
      },
      {
        heading: 'Build Feature by Feature (The PM Rhythm)',
        paragraphs: [
          'Resist the temptation to generate every screen at once. Follow a strict milestone sequence: (1) App shell + responsive layout -> test on web & phone -> commit. (2) Login & protected routes -> test -> commit. (3) Core feature #1 -> test -> commit.',
        ],
      },
    ],
    risks: [
      {
        title: 'Trap: Breaking Web while building Mobile (or vice versa)',
        detail:
          'Some mobile-only libraries crash on Web, and some browser APIs (like window.localStorage) crash on iOS/Android. For example, login tokens must use expo-secure-store on phones and browser storage on Web. Put that platform-safe wrapper in lib/supabase.ts once.',
      },
      {
        title: 'Trap: Only testing on your laptop browser',
        detail:
          'An app can look fine in Chrome and crash immediately on an iPhone due to keyboard overlap, safe-area notches, or native storage differences. Always test each milestone on a real phone too.',
      },
    ],
    prompts: [
      {
        id: 'p4-scaffold',
        label: 'Scaffold Universal Expo Router + Supabase Auth Shell',
        whenToUse: 'Use this to build the clean, working foundation before adding custom features.',
        template: `Scaffold a clean, universal (iOS, Android, and Web) Expo Router + TypeScript app for "{{appName}}" connected to our Supabase backend:
1. Present your folder structure plan first and wait for my approval.
2. Create a platform-safe Supabase client in \`lib/supabase.ts\` that uses \`expo-secure-store\` on iOS/Android and safe browser storage on Web.
3. Build a clean, minimal authentication flow (Sign Up, Sign In, Sign Out) with a protected route group so logged-out users are redirected to Sign In.
4. Ensure layouts respect mobile safe areas AND look clean and centered on desktop web screens.
5. Add graceful error states and offline handling so the app never crashes when network is unavailable.
6. Run TypeScript type-checking and verify the web build exports cleanly, then show me how to preview on both my browser and my physical phone.`,
      },
      {
        id: 'p4-feature',
        label: 'Repeatable Milestone Prompt (Use for Every New Feature)',
        whenToUse: 'Reuse this exact template every time you build the next feature from PRODUCT.md.',
        template: `Let's build the next milestone from \`PRODUCT.md\` for "{{appName}}": [DESCRIBE ONE SMALL FEATURE HERE].

Follow our PM operating rules from \`AGENTS.md\`:
1. Start a new Git feature branch from \`staging\` (or \`main\` if staging isn't created yet).
2. Present a short, plain-English plan listing which screens and database queries will change—wait for my approval.
3. Implement the feature so it works cleanly on both Mobile and Web and respects Supabase RLS.
4. Run TypeScript checks and tests, then give me a 3-bullet test checklist so I can verify it on my phone and browser before we commit.`,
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
        text: 'Confirmed login tokens use expo-secure-store on mobile and work cleanly on web',
        why: 'Never store auth tokens in unencrypted AsyncStorage on mobile devices.',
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
    shortTitle: 'Staging, Prod & Pull Requests',
    title: 'Separate Staging and Production Like a Real Team',
    subtitle:
      'Once real people use your app, never test changes on them. Run two parallel environments—Staging and Production—and move code cleanly via Pull Requests.',
    readTime: '5 min read',
    pmPrinciple:
      'This single DevOps habit separates toy AI demos from real software. When Staging has its own app and its own database, you can test fearlessly without ever corrupting live user data.',
    sections: [
      {
        heading: 'The Two-App, Two-Database Rule',
        paragraphs: [
          'When you make changes to your app, you want a "Staging" environment where you (and friends or testers) can review everything before it goes live. That means you essentially run two versions of your app: Staging (pointed at a Staging Supabase project and test payment keys) and Production (pointed at your live Supabase project and real payment keys).',
          'Code moves forward through Pull Requests (PRs) in GitHub: Feature Branch -> Pull Request -> Staging -> Test on real phone & browser -> Pull Request -> Production. Automated GitHub Actions run on every PR so broken code is caught before it ever merges.',
        ],
      },
    ],
    diagram: 'devops-flow',
    risks: [
      {
        title: 'Critical Risk: Sharing one database between Staging and Production',
        detail:
          'Never point your Staging or local dev app at your Production database. One accidental test script or AI schema change can wipe out real users\' data. Create two Supabase projects: {{appNameSlug}}-staging and {{appNameSlug}}-prod.',
      },
      {
        title: 'Trap: Confusing which app is installed on your phone',
        detail:
          'Configure dynamic app names and bundle IDs in app.config.ts (e.g., "{{appName}} Staging" vs. "{{appName}}") so you can install BOTH apps side-by-side on your phone and tell them apart at a glance!',
      },
    ],
    prompts: [
      {
        id: 'p5-devops',
        label: 'Set Up Branching, Dual Environments & GitHub Actions CI',
        whenToUse: 'Run this once your core v1 features work locally and you are ready to onboard testers.',
        template: `Set up professional Staging vs. Production DevOps for "{{appName}}":
1. Convert static Expo config into a dynamic \`app.config.ts\` that switches App Name, Bundle Identifier / Package Name, and Supabase environment variables based on \`APP_VARIANT\` (\`development\`, \`staging\`, \`production\`) so I can install Staging and Production side-by-side on my phone.
2. Create a \`staging\` branch alongside \`main\` (production) and explain in plain English how we promote changes via Pull Requests.
3. Add a GitHub Actions workflow (\`.github/workflows/pr-checks.yml\`) that automatically runs TypeScript type-checking, linting, tests, and a universal web export check on every Pull Request.
4. Write a concise, plain-English \`RELEASE.md\` checklist documenting how to apply Supabase migrations to Staging first, verify everything, and promote to Production.`,
      },
    ],
    checklist: [
      {
        id: 'c5-two-dbs',
        text: 'Created two separate Supabase projects: Staging and Production',
        why: 'Guarantees testing and experiments can never touch real user data.',
      },
      {
        id: 'c5-side-by-side',
        text: 'Configured distinct app names/bundle IDs for Staging vs. Production in app.config.ts',
        why: 'Lets you keep both your test app and live app installed on your phone at once.',
      },
      {
        id: 'c5-ci',
        text: 'Verified GitHub Actions automatically runs typecheck and tests on Pull Requests',
        why: 'Automated quality gates are your eyes when you aren\'t reading code line-by-line.',
      },
      {
        id: 'c5-release-doc',
        text: 'Created RELEASE.md with a repeatable Staging -> Production checklist',
        why: 'Removes guesswork every time you ship an update.',
      },
    ],
  },
  {
    id: 'deploy',
    number: 7,
    phaseTag: 'Shipping',
    shortTitle: 'App Stores, Web Hosting & OTA',
    title: 'Ship to Web, iOS, and Android (Without Store Rejections)',
    subtitle:
      'Deployment is the steepest learning curve—mostly because of Apple and Google accounts and review rules. Know the traps ahead of time and let your agent drive the config.',
    readTime: '6 min read',
    pmPrinciple:
      'Treat Apple Developer and Google Play enrollment as long-lead program dependencies—start them weeks before you plan to launch, not the night before.',
    sections: [
      {
        heading: 'Accounts to Set Up Early',
        paragraphs: [
          'For Web: connect your GitHub repo to EAS Hosting or Vercel—every Pull Request gets a preview URL, and merging to main updates your live website automatically.',
          'For Mobile (iOS & Android): Expo Application Services (EAS) builds your native iOS and Android binaries in the cloud and submits them to the stores. You will need three accounts: Expo (free to start), Apple Developer Program ($99/year), and Google Play Console ($25 one-time fee).',
        ],
      },
    ],
    tables: [
      {
        title: 'Two Ways to Update Your Live Mobile App (Crucial Distinction)',
        headers: ['Update Type', 'When to Use It', 'Store Review Needed?'],
        rows: [
          ['Over-the-Air (OTA) via eas update', 'UI tweaks, copy changes, bug fixes, and JavaScript/TypeScript logic.', 'No — ships directly to users in minutes!'],
          ['Full Native Build via eas build', 'Adding camera, push notifications, FaceID, new native libraries, or upgrading Expo SDK.', 'Yes — submitted to TestFlight / App Store & Google Play.'],
        ],
      },
    ],
    risks: [
      {
        title: 'Guaranteed App Store Rejection #1: Missing "Delete Account" Button',
        detail:
          'If your app lets users sign up for an account, Apple strictly requires an in-app "Delete Account" option in Settings that actually deletes their auth record and user data—not just a "email us to delete" link.',
      },
      {
        title: 'Guaranteed App Store Rejection #2: Missing Privacy Policy & Permission Text',
        detail:
          'Both Apple and Google require a live Privacy Policy URL (super easy to include as a route on your universal web app!) and clear plain-English explanations for why you request camera, location, or notification permissions.',
      },
      {
        title: 'Trap: Skipping TestFlight & Google Internal Testing',
        detail:
          'Always push a preview build to Apple TestFlight and Google Play Internal Testing first so you test the real compiled binary on real phones before submitting to public review.',
      },
    ],
    prompts: [
      {
        id: 'p6-eas',
        label: 'Configure EAS Build, OTA Updates & Web Hosting',
        whenToUse: 'Use this when you are ready to ship your first Staging build to TestFlight, Android Internal Track, and Web.',
        template: `Help me configure full universal deployment for "{{appName}}":
1. Set up \`eas.json\` with three clear profiles: \`development\`, \`preview\` (pointing to Staging env for TestFlight / Android Internal Testing), and \`production\` (pointing to Production env for public stores).
2. Configure Expo Updates (OTA) with separate \`preview\` and \`production\` update channels so we can ship instant JS/UI fixes safely.
3. Set up web deployment (either EAS Hosting or Vercel—recommend the simplest option for our repo) with automatic Staging previews and Production deploys.
4. Walk me step-by-step through connecting my Expo, Apple Developer, and Google Play accounts and running my first Staging preview build.`,
      },
      {
        id: 'p6-compliance',
        label: 'App Store & Play Store Pre-Submission Audit',
        whenToUse: 'Run this before submitting to Apple App Store Connect or Google Play Console.',
        template: `Audit "{{appName}}" against Apple App Store and Google Play review guidelines and fix any blockers:
1. Ensure there is a working in-app "Delete Account" flow in Settings that securely deletes the user's Supabase auth account and cascades/cleans up their data.
2. Add a clean \`/privacy\` policy page route to our universal app so we have a live Privacy Policy URL for store listings.
3. Check app icons, splash screen, and native permission strings (\`Info.plist\` / \`AndroidManifest.xml\`) to confirm nothing unnecessary or placeholder-filled is left behind.
4. Give me a plain-English launch checklist of the screenshots, demo tester login credentials, and metadata I need to paste into App Store Connect and Google Play Console.`,
      },
    ],
    checklist: [
      {
        id: 'c6-accounts',
        text: 'Enrolled in Expo, Apple Developer Program ($99/yr), and Google Play Console ($25 one-time)',
        why: 'Identity verification can take several days—unblock these early.',
      },
      {
        id: 'c6-account-delete',
        text: 'Built and tested an in-app "Delete Account" flow in Settings',
        why: 'Apple automatically rejects apps with account creation that lack in-app deletion.',
      },
      {
        id: 'c6-privacy',
        text: 'Published a live Privacy Policy URL on your web domain',
        why: 'Required by both Apple App Store Connect and Google Play Console.',
      },
      {
        id: 'c6-testflight',
        text: 'Installed and tested the real Staging binary via TestFlight (iOS) / Internal Track (Android) AND Web',
        why: 'Compiled store binaries behave differently from local Expo Go previews.',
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
      'Skip this step if your v1 is free. When you do charge users, picking the right payment rail for Web vs. Mobile saves you weeks of App Store rejection pain.',
    readTime: '4 min read',
    pmPrinciple:
      'Don\'t drop a raw Stripe checkout inside an iPhone app for digital subscriptions—Apple will reject it. Match the payment rail to what you are selling and where the user buys it.',
    sections: [
      {
        heading: 'The Simple Rule of Thumb',
        paragraphs: [
          'If you are selling on the Web—or selling real-world physical goods or in-person services (like booking a ski lesson, buying gear, or paying an invoice)—use Stripe (or Square).',
          'If you are selling digital features or subscriptions ("Pro Plan") inside an iOS or Android app, Apple and Google generally require native In-App Purchases (IAP). RevenueCat wraps Apple\'s and Google\'s notoriously tricky billing systems into one clean SDK that syncs cleanly with Stripe on the web.',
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
        title: 'Trap: Trusting the phone/browser to say "user is Pro"',
        detail:
          'Never update a user\'s paid subscription status directly from the mobile app or browser—tech-savvy users can spoof that. Always verify payment webhooks securely on the server (Supabase Edge Functions) before unlocking paid features.',
      },
      {
        title: 'Trap: Testing with live credit cards or live keys in Staging',
        detail:
          'Always wire up Stripe Test Mode and Apple/Google Sandbox accounts in Staging first. Only add live keys in Production environment variables.',
      },
    ],
    prompts: [
      {
        id: 'p7-payments',
        label: 'Choose Payment Architecture & Wire Sandbox Mode',
        whenToUse: 'Use this when you are ready to monetize (or skip for now if v1 is free!).',
        template: `I want to monetize "{{appName}}" by selling: [DESCRIBE WHAT YOU ARE SELLING — e.g., a $9/mo digital Pro subscription OR booking real-world services].

1. Recommend whether we should use Stripe, RevenueCat (Apple/Google IAP), or both across Web, iOS, and Android so we stay 100% compliant with Apple and Google store policies.
2. Design the architecture so subscription/payment status is updated ONLY via secure server-side webhooks (e.g., Supabase Edge Functions), never blindly trusted from the client app.
3. Walk me through setting up Sandbox / Test Mode in our Staging environment first, and give me a step-by-step test plan to verify a purchase, a cancellation, and a "Restore Purchases" button.`,
      },
    ],
    checklist: [
      {
        id: 'c7-compliant-rail',
        text: 'Confirmed your payment provider complies with Apple/Google digital vs. physical goods rules (or skipped if v1 is free)',
        why: 'Avoids one of the most painful late-stage App Store rejections.',
      },
      {
        id: 'c7-webhooks',
        text: 'Verified paid status is verified server-side via webhooks (not trusted from the client)',
        why: 'Prevents tampering and keeps Web + iOS + Android subscriptions synced.',
      },
      {
        id: 'c7-sandbox',
        text: 'Completed an end-to-end Sandbox/Test purchase and Restore Purchases check in Staging',
        why: 'Apple reviewers explicitly test both purchasing and restoring purchases.',
      },
    ],
  },
  {
    id: 'launch-ops',
    number: 9,
    phaseTag: 'Operations',
    shortTitle: 'Monitoring, Costs & Daily Rhythm',
    title: 'Keep Your App Healthy After Launch',
    subtitle:
      'Shipping v1 is day one. Put two lightweight safety nets in place—crash monitoring and spend alerts—and lock in a calm daily PM rhythm with your agents.',
    readTime: '4 min read',
    pmPrinciple:
      'Users almost never email you when an app crashes—they just close it. Automated crash alerts and hard billing caps let you sleep peacefully at night.',
    sections: [
      {
        heading: 'Two Lightweight Safety Nets Before Going Public',
        paragraphs: [
          '1. Crash & Error Monitoring (Sentry): Sentry\'s free tier plugs into Expo and Web in minutes and emails or Slacks you the exact screen and error whenever a real user hits a crash—which you can paste straight to your AI agent to fix.',
          '2. Billing & Spend Caps: If your app uses any metered APIs (AI APIs, Maps, SMS, Supabase, cloud hosting), set hard monthly spending limits and email alerts before launching so a runaway loop or traffic spike can never trigger a surprise bill.',
        ],
      },
      {
        heading: 'Your Ongoing Daily PM Rhythm with AI Agents',
        paragraphs: [
          'As your app grows, protect your sanity with three simple habits: keep every change to one small feature per branch; ask a second agent (or a fresh chat) to review big Pull Requests; and the moment an agent starts looping on the same bug twice, stop, revert or commit what works, and start a fresh chat with a crisp brief.',
        ],
      },
    ],
    risks: [
      {
        title: 'Trap: Uncapped AI or Cloud API Bills',
        detail:
          'A single infinite loop bug calling an AI API or Maps API can burn hundreds of dollars overnight. Always set provider spending caps AND add rate limiting on any server endpoints your app calls.',
      },
      {
        title: 'Trap: Staying in a confused, bloated AI chat session',
        detail:
          'Long chat threads fill up with stale assumptions and old error messages. Starting a fresh session—pointing the agent to PRODUCT.md, AGENTS.md, and the exact file or Sentry error—fixes stuck bugs 10x faster.',
      },
    ],
    prompts: [
      {
        id: 'p8-monitoring',
        label: 'Add Sentry Crash Tracking & Final Launch Readiness Check',
        whenToUse: 'Run this right before promoting your app from Staging to Production for public users.',
        template: `Prepare "{{appName}}" for public Production launch:
1. Integrate Sentry error and crash monitoring for both Mobile (Expo) and Web, tagged by environment (\`staging\` vs. \`production\`), and help me trigger one test error to verify alerts arrive.
2. Audit any external API calls or Supabase Edge Functions for infinite-loop risks and add basic rate limiting where needed.
3. Run a complete Launch Readiness Review across our repo:
   - TypeScript & tests passing
   - All Supabase tables protected by RLS
   - Staging and Production keys strictly separated
   - Privacy Policy & Delete Account flow verified
4. Summarize our Go / No-Go launch status in plain English.`,
      },
    ],
    checklist: [
      {
        id: 'c8-sentry',
        text: 'Wired up Sentry crash reporting and verified a test alert arrives',
        why: 'You\'ll know about production crashes minutes after they happen—with the exact error to hand your agent.',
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
        text: 'Merged Staging -> Production via Pull Request and celebrated shipping your real app!',
        why: 'You just managed an AI engineering team all the way to production.',
      },
    ],
  },
];
