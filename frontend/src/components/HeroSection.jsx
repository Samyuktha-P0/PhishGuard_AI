import React, { useState } from 'react';
import { FiAlertCircle, FiCheckCircle, FiInfo, FiLock, FiSearch, FiShield } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import CyberShieldVisual from '../assets/CyberShieldVisual';
import { useAuth } from '../context/AuthContext';
import { validateUrl } from '../utils/urlValidator';

export default function HeroSection() {
  const [heroUrl, setHeroUrl] = useState('');
  const [heroError, setHeroError] = useState('');
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateUrl(heroUrl);
    if (!validation.valid) {
      setHeroError(validation.error);
      return;
    }

    setHeroError('');
    const pendingUrl = heroUrl.trim();
    if (isAuthenticated && user) {
      navigate(`/workspace/${encodeURIComponent(user.username)}`, {
        state: { pendingUrl },
      });
    } else {
      navigate('/auth', {
        state: { pendingUrl },
      });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/70 pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pt-20"
    >
      {/* Subtle radial accents */}
      <div className="pointer-events-none absolute left-1/4 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute right-1/4 top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-300">
            <FiShield className="h-3.5 w-3.5" />
            <span>AI-Powered Phishing Detection • Personal User Workspaces</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            Stay One Step Ahead of{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Phishing Attacks
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Protect yourself from malicious websites. Analyse website URLs and identify potential
            phishing threats using AI-powered detection.
          </p>

          {/* Hero URL Quick-Scan Form */}
          <form onSubmit={handleSubmit} className="mt-8 max-w-xl" noValidate>
            <label htmlFor="hero-url-input" className="sr-only">
              Website URL to scan
            </label>
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-700/80 bg-navy-900/90 p-2 shadow-lg focus-within:border-cyan-400/60 sm:flex-row sm:items-center">
              <div className="flex flex-1 items-center gap-2.5 px-3">
                <FiSearch className="h-5 w-5 shrink-0 text-slate-400" />
                <input
                  id="hero-url-input"
                  type="url"
                  value={heroUrl}
                  onChange={(e) => {
                    setHeroUrl(e.target.value);
                    if (heroError) setHeroError('');
                  }}
                  placeholder="Enter a URL (e.g., https://example.com)"
                  className="w-full bg-transparent py-2 text-sm text-white placeholder-slate-500 focus:outline-none sm:text-base"
                />
              </div>
              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-glow-sm transition-all hover:from-cyan-400 hover:to-blue-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
              >
                Scan URL
              </button>
            </div>

            {heroError && (
              <p
                role="alert"
                className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-rose-400"
              >
                <FiAlertCircle className="h-4 w-4 shrink-0" />
                <span>{heroError}</span>
              </p>
            )}
          </form>

          {/* Small Trust & Security Info */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-slate-400 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <FiLock className="h-4 w-4 text-cyan-400" />
              Separate per-user URL datasets
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FiCheckCircle className="h-4 w-4 text-emerald-400" />
              Instant URL syntax validation
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FiInfo className="h-4 w-4 text-blue-400" />
              Simulated demo results (ML model planned)
            </span>
          </div>
        </div>

        {/* Right Column Visual */}
        <div className="lg:col-span-5">
          <CyberShieldVisual />
        </div>
      </div>
    </section>
  );
}
