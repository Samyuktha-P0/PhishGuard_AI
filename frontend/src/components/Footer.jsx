import React from 'react';
import { FiShield } from 'react-icons/fi';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { NAV_LINKS } from '../utils/constants';

export default function Footer({ onNavigateSection }) {
  const currentYear = new Date().getFullYear();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (targetId) => {
    if (location.pathname === '/') {
      onNavigateSection(targetId);
    } else {
      navigate('/', { state: { scrollTo: targetId } });
    }
  };

  const handleWorkspaceClick = () => {
    if (isAuthenticated && user) {
      navigate(`/workspace/${encodeURIComponent(user.username)}`);
    } else {
      navigate('/auth');
    }
  };

  return (
    <footer className="bg-navy-950 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-slate-800/80 pb-8 md:flex-row md:items-center">
          {/* Logo & Description */}
          <div className="max-w-md">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="inline-flex items-center gap-2.5 text-left focus:outline-none"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                <FiShield className="h-4 w-4" />
              </span>
              <span className="text-base font-bold tracking-tight text-white">
                PhishGuard <span className="text-cyan-400">AI</span>
              </span>
            </button>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              AI-Powered Phishing Website Detection Using URL-Based Machine Learning. Modern
              cybersecurity web application with per-user URL testing workspaces.
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((item) => (
              <button
                key={item.targetId}
                type="button"
                onClick={() => handleNavClick(item.targetId)}
                className="text-sm font-medium text-slate-400 transition-colors hover:text-cyan-300"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleWorkspaceClick}
              className="text-sm font-medium text-cyan-400 transition-colors hover:text-cyan-300"
            >
              {isAuthenticated ? 'My Workspace' : 'Get Started'}
            </button>
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; {currentYear} PhishGuard AI. All rights reserved.</p>
          <p>Demo URL classification active • Trained ML model integration planned.</p>
        </div>
      </div>
    </footer>
  );
}
