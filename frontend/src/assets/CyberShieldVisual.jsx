import React from 'react';
import { FiCheckCircle, FiLock, FiShield, FiTerminal } from 'react-icons/fi';

export default function CyberShieldVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-lg" aria-hidden="true">
      {/* Subtle ambient radial glow */}
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-600/20 via-cyan-500/10 to-transparent blur-2xl" />

      <div className="glass-card relative overflow-hidden rounded-2xl p-6 shadow-glow">
        {/* Top mock window bar */}
        <div className="mb-6 flex items-center justify-between border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/80" />
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
            <FiTerminal className="h-3 w-3" />
            URL Feature Preview
          </span>
        </div>

        {/* Center Shield Illustration */}
        <div className="relative flex flex-col items-center py-4">
          <div className="relative flex h-44 w-44 items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-cyan-500/20" />
            <div className="absolute inset-4 rounded-full border border-dashed border-blue-400/25" />
            <div className="absolute inset-8 rounded-full bg-gradient-to-b from-cyan-500/15 to-blue-600/10" />

            <svg
              viewBox="0 0 120 120"
              className="relative h-28 w-28 drop-shadow-[0_0_20px_rgba(34,211,238,0.28)]"
              fill="none"
            >
              <path
                d="M60 12L22 28V56C22 80.5 38.2 102.2 60 109C81.8 102.2 98 80.5 98 56V28L60 12Z"
                fill="#0b1224"
                stroke="#22d3ee"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M60 22L31 34V55.5C31 74.8 43.6 92.1 60 98.1C76.4 92.1 89 74.8 89 55.5V34L60 22Z"
                fill="#0f172e"
                stroke="#3b82f6"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <path
                d="M46 60L55.5 69.5L75 49"
                stroke="#34d399"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <p className="mt-2 text-xs font-medium uppercase tracking-widest text-cyan-300/90">
            URL-Based ML Inspection Pipeline
          </p>
        </div>

        {/* Bottom Feature Signal Chips */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-800/90 bg-navy-900/80 p-3">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
              <FiLock className="h-3.5 w-3.5 text-cyan-400" />
              <span>Protocol &amp; Domain</span>
            </div>
            <p className="mt-1 font-mono text-[11px] text-slate-400">
              HTTPS, TLD &amp; host length
            </p>
          </div>

          <div className="rounded-xl border border-slate-800/90 bg-navy-900/80 p-3">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
              <FiShield className="h-3.5 w-3.5 text-blue-400" />
              <span>Token Signals</span>
            </div>
            <p className="mt-1 font-mono text-[11px] text-slate-400">
              Subdomains, hyphens &amp; IP
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-3.5 py-2.5 text-xs text-emerald-300">
          <span className="flex items-center gap-2 font-medium">
            <FiCheckCircle className="h-4 w-4 text-emerald-400" />
            Frontend Demo Mode Active
          </span>
          <span className="font-mono text-[11px] text-emerald-400/90">UI Ready</span>
        </div>
      </div>
    </div>
  );
}
