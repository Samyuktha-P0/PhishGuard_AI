import React from 'react';
import { FiAlertTriangle, FiCode, FiLayers, FiShield } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SectionHeader from './SectionHeader';

const ABOUT_PILLARS = [
  {
    icon: FiAlertTriangle,
    title: 'The Phishing Challenge',
    description:
      'Phishing attacks deceive users with lookalike domains, deceptive subdomains, and urgent login lures—causing credential theft and financial loss.',
  },
  {
    icon: FiShield,
    title: 'Why URL-Based ML Helps',
    description:
      'URL-based machine learning examines lexical and structural URL attributes directly—flagging suspicious patterns before a risky webpage is ever opened.',
  },
  {
    icon: FiLayers,
    title: 'Isolated User Workspaces',
    description:
      'Each registered user receives an independent workspace and private SQLite-backed dataset to test, intercept, and review their own website URLs.',
  },
];

export default function AboutSection({ onNavigateSection }) {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleOpenScanner = () => {
    if (isAuthenticated && user) {
      navigate(`/workspace/${encodeURIComponent(user.username)}`);
    } else {
      navigate('/auth');
    }
  };

  return (
    <section
      id="about"
      className="border-b border-slate-800/70 bg-navy-900/35 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Narrative */}
          <div className="lg:col-span-6">
            <SectionHeader
              align="left"
              eyebrow="About PhishGuard AI"
              title="Safer Web Navigation Through URL Intelligence"
              subtitle="PhishGuard AI is an educational cybersecurity application built to help users inspect suspicious links and understand how URL-based machine learning detects phishing websites."
            />

            <p className="mt-5 text-sm leading-relaxed text-slate-400 sm:text-base">
              Modern phishing campaigns evolve rapidly, often spinning up short-lived domains
              that mimic trusted banking, cloud, or e-commerce brands. Instead of relying solely
              on static blocklists, URL-based machine learning evaluates measurable link patterns—such
              as domain complexity, protocol usage, obfuscation symbols, and lexical keywords—to
              surface early warning signs.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleOpenScanner}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-glow-sm transition-all hover:from-cyan-400 hover:to-blue-500"
              >
                {isAuthenticated ? 'Open My Workspace' : 'Get Started'}
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('how-it-works')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-navy-900 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-500/40 hover:text-white"
              >
                View Detection Steps
              </button>
            </div>
          </div>

          {/* Right Cards */}
          <div className="space-y-4 lg:col-span-6">
            {ABOUT_PILLARS.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="glass-card glass-card-hover flex items-start gap-4 rounded-2xl p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-300">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}

            <div className="rounded-2xl border border-blue-500/25 bg-blue-500/5 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300">
                <FiCode className="h-4 w-4" />
                User Accounts &amp; Future ML Integration
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Sign-in, sign-up, and per-user URL scan datasets are persisted in the connected
                backend database. URL classification currently uses clearly labelled demo heuristic
                logic until the trained ML model is integrated.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
