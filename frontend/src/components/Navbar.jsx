import React, { useState } from 'react';
import { FiArrowRight, FiLogOut, FiMenu, FiShield, FiUser, FiX } from 'react-icons/fi';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { NAV_LINKS } from '../utils/constants';

export default function Navbar({ activeSection, onNavigateSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isHomePage = location.pathname === '/';

  const handleNavClick = (targetId) => {
    setMobileOpen(false);
    if (isHomePage) {
      onNavigateSection(targetId);
    } else {
      navigate('/', { state: { scrollTo: targetId } });
    }
  };

  const handleGetStarted = () => {
    setMobileOpen(false);
    if (isAuthenticated && user) {
      navigate(`/workspace/${encodeURIComponent(user.username)}`);
    } else {
      navigate('/auth');
    }
  };

  const handleSignOut = () => {
    setMobileOpen(false);
    signOut();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-navy-950/85 backdrop-blur-lg">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Primary Navigation"
      >
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 text-cyan-300 transition-colors group-hover:border-cyan-400/60">
            <FiShield className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight text-white">
            PhishGuard <span className="text-cyan-400">AI</span>
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = isHomePage && activeSection === item.targetId;
            return (
              <button
                key={item.targetId}
                type="button"
                onClick={() => handleNavClick(item.targetId)}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-cyan-500/10 text-cyan-300'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Desktop Right Corner: User Badge or Get Started */}
        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated && user ? (
            <>
              <button
                type="button"
                onClick={handleGetStarted}
                title={`${user.username} (${user.profession})`}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-3.5 py-2 text-sm font-semibold text-cyan-200 transition-colors hover:border-cyan-400/60 hover:bg-cyan-500/15"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-300">
                  <FiUser className="h-3.5 w-3.5" />
                </span>
                <span className="max-w-[140px] truncate">{user.username}</span>
              </button>

              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-navy-900 px-3 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-rose-500/40 hover:text-rose-300"
              >
                <FiLogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleGetStarted}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-glow-sm transition-all hover:from-cyan-400 hover:to-blue-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
            >
              Get Started
              <FiArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          {isAuthenticated && user && (
            <button
              type="button"
              onClick={handleGetStarted}
              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/35 bg-cyan-500/10 px-2.5 py-1.5 text-xs font-semibold text-cyan-200"
            >
              <FiUser className="h-3.5 w-3.5 text-cyan-300" />
              <span className="max-w-[90px] truncate">{user.username}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-navy-900 p-2 text-slate-300 transition-colors hover:border-slate-700 hover:text-white"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-navy-950/95 px-4 pb-5 pt-3 md:hidden">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive = isHomePage && activeSection === item.targetId;
              return (
                <button
                  key={item.targetId}
                  type="button"
                  onClick={() => handleNavClick(item.targetId)}
                  className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-cyan-500/10 text-cyan-300'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            {isAuthenticated && user ? (
              <div className="mt-2 flex flex-col gap-2 border-t border-slate-800 pt-3">
                <button
                  type="button"
                  onClick={handleGetStarted}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <FiUser className="h-4 w-4" />
                  {user.username}&apos;s Workspace
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-navy-900 px-4 py-2 text-sm font-medium text-rose-300"
                >
                  <FiLogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleGetStarted}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                Get Started
                <FiArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
