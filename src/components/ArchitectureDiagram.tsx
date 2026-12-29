import React from 'react';

interface ArchitectureDiagramProps {
  variant: 'big-picture' | 'devops-flow';
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ variant }) => {
  if (variant === 'devops-flow') {
    return (
      <div className="diagram-card">
        <div className="diagram-caption">Visual Mental Model — Staging vs. Production DevOps</div>
        <svg
          className="diagram-svg"
          viewBox="0 0 740 205"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Staging and Production Pull Request DevOps flow"
        >
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#78716c" />
            </marker>
          </defs>

          {/* Box 1 */}
          <rect x="10" y="34" width="196" height="128" rx="12" fill="#FAF9F6" stroke="#D6D3D1" strokeWidth="1.5" />
          <text x="26" y="62" fill="#1D4E3E" fontSize="11" fontWeight="700" letterSpacing="0.06em">
            1. FEATURE BRANCH
          </text>
          <text x="26" y="88" fill="#1C1917" fontSize="14.5" fontWeight="700">
            Build Locally
          </text>
          <text x="26" y="110" fill="#57534E" fontSize="12">
            AI agent edits one feature
          </text>
          <text x="26" y="128" fill="#57534E" fontSize="12">
            at a time. Safe to break
          </text>
          <text x="26" y="146" fill="#57534E" fontSize="12">
            or discard anytime.
          </text>

          {/* Arrow 1 */}
          <line x1="206" y1="98" x2="262" y2="98" stroke="#78716C" strokeWidth="1.8" markerEnd="url(#arrow)" />
          <text x="234" y="86" textAnchor="middle" fill="#57534E" fontSize="10.5" fontWeight="600">
            Open PR
          </text>
          <text x="234" y="116" textAnchor="middle" fill="#78716C" fontSize="10">
            CI checks
          </text>

          {/* Box 2 */}
          <rect x="270" y="34" width="200" height="128" rx="12" fill="#FFFAF0" stroke="#EAB354" strokeWidth="1.5" />
          <text x="286" y="62" fill="#9A5B04" fontSize="11" fontWeight="700" letterSpacing="0.06em">
            2. STAGING (PREVIEW)
          </text>
          <text x="286" y="88" fill="#1C1917" fontSize="14.5" fontWeight="700">
            Test App + Test DB
          </text>
          <text x="286" y="110" fill="#5C3A06" fontSize="12">
            Separate Staging Supabase
          </text>
          <text x="286" y="128" fill="#5C3A06" fontSize="12">
            &amp; Sandbox payments. Test
          </text>
          <text x="286" y="146" fill="#5C3A06" fontSize="12">
            on real phone + browser.
          </text>

          {/* Arrow 2 */}
          <line x1="470" y1="98" x2="526" y2="98" stroke="#78716C" strokeWidth="1.8" markerEnd="url(#arrow)" />
          <text x="498" y="86" textAnchor="middle" fill="#57534E" fontSize="10.5" fontWeight="600">
            Approve PR
          </text>
          <text x="498" y="116" textAnchor="middle" fill="#78716C" fontSize="10">
            Verified
          </text>

          {/* Box 3 */}
          <rect x="534" y="34" width="196" height="128" rx="12" fill="#EFF6F2" stroke="#1D4E3E" strokeWidth="1.8" />
          <text x="550" y="62" fill="#1D4E3E" fontSize="11" fontWeight="700" letterSpacing="0.06em">
            3. PRODUCTION (LIVE)
          </text>
          <text x="550" y="88" fill="#1C1917" fontSize="14.5" fontWeight="700">
            Live Users + Live DB
          </text>
          <text x="550" y="110" fill="#174634" fontSize="12">
            App Store, Google Play,
          </text>
          <text x="550" y="128" fill="#174634" fontSize="12">
            and Live Web. Real user
          </text>
          <text x="550" y="146" fill="#174634" fontSize="12">
            data stays protected.
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="diagram-card">
      <div className="diagram-caption">Visual Mental Model — The Six Building Blocks of a Modern App</div>
      <svg
        className="diagram-svg"
        viewBox="0 0 790 245"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Modern Universal App Architecture Diagram"
      >
        <defs>
          <marker
            id="arrow-bp"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#78716c" />
          </marker>
        </defs>

        {/* PM */}
        <rect x="10" y="76" width="136" height="84" rx="12" fill="#EFF6F2" stroke="#1D4E3E" strokeWidth="1.8" />
        <text x="78" y="106" textAnchor="middle" fill="#1D4E3E" fontSize="10.5" fontWeight="700" letterSpacing="0.06em">
          YOU
        </text>
        <text x="78" y="127" textAnchor="middle" fill="#1C1917" fontSize="14" fontWeight="700">
          Program Manager
        </text>
        <text x="78" y="145" textAnchor="middle" fill="#57534E" fontSize="11">
          Specs &amp; Guardrails
        </text>

        <line x1="146" y1="118" x2="176" y2="118" stroke="#78716C" strokeWidth="1.6" markerEnd="url(#arrow-bp)" />

        {/* Agent */}
        <rect x="182" y="76" width="144" height="84" rx="12" fill="#FAF9F6" stroke="#D6D3D1" strokeWidth="1.5" />
        <text x="254" y="106" textAnchor="middle" fill="#57534E" fontSize="10.5" fontWeight="700" letterSpacing="0.06em">
          AI ENGINE
        </text>
        <text x="254" y="127" textAnchor="middle" fill="#1C1917" fontSize="14" fontWeight="700">
          Any Coding Agent
        </text>
        <text x="254" y="145" textAnchor="middle" fill="#57534E" fontSize="11">
          Reads AGENTS.md
        </text>

        <line x1="326" y1="118" x2="356" y2="118" stroke="#78716C" strokeWidth="1.6" markerEnd="url(#arrow-bp)" />

        {/* GitHub */}
        <rect x="362" y="76" width="140" height="84" rx="12" fill="#181A1F" stroke="#181A1F" strokeWidth="1.5" />
        <text x="432" y="106" textAnchor="middle" fill="#A1A1AA" fontSize="10.5" fontWeight="700" letterSpacing="0.06em">
          SOURCE OF TRUTH
        </text>
        <text x="432" y="127" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">
          GitHub Repo
        </text>
        <text x="432" y="145" textAnchor="middle" fill="#D4D4D8" fontSize="11">
          PRs &amp; Undo Button
        </text>

        {/* Branches to Right Stack */}
        <path d="M 502 104 C 534 104, 530 48, 560 48" stroke="#78716C" strokeWidth="1.5" markerEnd="url(#arrow-bp)" />
        <line x1="502" y1="118" x2="560" y2="118" stroke="#78716C" strokeWidth="1.5" markerEnd="url(#arrow-bp)" />
        <path d="M 502 132 C 534 132, 530 190, 560 190" stroke="#78716C" strokeWidth="1.5" markerEnd="url(#arrow-bp)" />

        {/* Right Stack 1: Universal App */}
        <rect x="566" y="16" width="214" height="62" rx="10" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="1.5" />
        <text x="582" y="40" fill="#1D4E3E" fontSize="10" fontWeight="700" letterSpacing="0.05em">
          UNIVERSAL APP (EXPO)
        </text>
        <text x="582" y="61" fill="#1C1917" fontSize="13" fontWeight="600">
          iOS + Android + Web
        </text>

        {/* Right Stack 2: Supabase */}
        <rect x="566" y="88" width="214" height="62" rx="10" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="1.5" />
        <text x="582" y="112" fill="#1D4E3E" fontSize="10" fontWeight="700" letterSpacing="0.05em">
          DATABASE &amp; AUTH
        </text>
        <text x="582" y="133" fill="#1C1917" fontSize="13" fontWeight="600">
          Supabase (RLS Secured)
        </text>

        {/* Right Stack 3: Payments & Monitoring */}
        <rect x="566" y="160" width="214" height="62" rx="10" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="1.5" />
        <text x="582" y="184" fill="#1D4E3E" fontSize="10" fontWeight="700" letterSpacing="0.05em">
          PAYMENTS &amp; HEALTH
        </text>
        <text x="582" y="205" fill="#1C1917" fontSize="13" fontWeight="600">
          Stripe / RevenueCat / Sentry
        </text>
      </svg>
    </div>
  );
};
