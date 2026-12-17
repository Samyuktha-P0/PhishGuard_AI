import React from 'react';
import {
  FiAlertTriangle,
  FiCheckCircle,
  FiClock,
  FiGlobe,
  FiInfo,
  FiShield,
} from 'react-icons/fi';
import { HiShieldCheck } from 'react-icons/hi2';

function getCheckBadgeStyles(status) {
  if (status === 'danger') {
    return {
      border: 'border-rose-500/30 bg-rose-500/10',
      dot: 'bg-rose-400',
      text: 'text-rose-300',
      label: 'Suspicious',
    };
  }
  if (status === 'warn') {
    return {
      border: 'border-amber-500/30 bg-amber-500/10',
      dot: 'bg-amber-400',
      text: 'text-amber-300',
      label: 'Caution',
    };
  }
  return {
    border: 'border-emerald-500/25 bg-emerald-500/10',
    dot: 'bg-emerald-400',
    text: 'text-emerald-300',
    label: 'Normal',
  };
}

export default function ScanResultCard({ result }) {
  if (!result) return null;

  const isPhishing = result.status === 'phishing';

  return (
    <div
      className={`mt-6 overflow-hidden rounded-2xl border transition-all ${
        isPhishing
          ? 'border-rose-500/40 bg-gradient-to-b from-rose-950/35 via-navy-900/95 to-navy-950/95'
          : 'border-emerald-500/40 bg-gradient-to-b from-emerald-950/30 via-navy-900/95 to-navy-950/95'
      }`}
      aria-live="polite"
    >
      {/* Top Status Banner */}
      <div
        className={`flex flex-col justify-between gap-4 border-b px-6 py-5 sm:flex-row sm:items-center ${
          isPhishing ? 'border-rose-500/25 bg-rose-500/10' : 'border-emerald-500/25 bg-emerald-500/10'
        }`}
      >
        <div className="flex items-start gap-4 sm:items-center">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
              isPhishing
                ? 'border-rose-400/40 bg-rose-500/20 text-rose-400'
                : 'border-emerald-400/40 bg-emerald-500/20 text-emerald-400'
            }`}
          >
            {isPhishing ? (
              <FiAlertTriangle className="h-6 w-6" />
            ) : (
              <HiShieldCheck className="h-7 w-7" />
            )}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  isPhishing
                    ? 'bg-rose-500/20 text-rose-300'
                    : 'bg-emerald-500/20 text-emerald-300'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isPhishing ? 'bg-rose-400' : 'bg-emerald-400'
                  }`}
                />
                {isPhishing ? 'Red Alert • Potential Phishing' : 'Green Status • Legitimate'}
              </span>

              <span className="rounded-full border border-slate-700 bg-navy-900/90 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                Sample Demo Result
              </span>
            </div>

            <h3 className="mt-1.5 text-xl font-bold text-white">
              {result.statusLabel}
            </h3>
          </div>
        </div>

        {/* Sample Confidence Meter */}
        <div className="min-w-[175px] rounded-xl border border-slate-800/90 bg-navy-950/75 px-4 py-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Sample Confidence</span>
            <span
              className={`font-mono text-base font-bold ${
                isPhishing ? 'text-rose-400' : 'text-emerald-400'
              }`}
            >
              {result.confidence}%
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isPhishing ? 'bg-rose-500' : 'bg-emerald-500'
              }`}
              style={{ width: `${result.confidence}%` }}
            />
          </div>
        </div>
      </div>

      {/* Scanned URL Metadata Bar */}
      <div className="border-b border-slate-800/80 bg-navy-950/60 px-6 py-3.5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-2 text-xs text-slate-300">
            <FiGlobe className="h-4 w-4 shrink-0 text-cyan-400" />
            <span className="truncate font-mono">{result.scannedUrl}</span>
          </div>
          <div className="flex shrink-0 items-center gap-4 text-xs text-slate-400">
            <span>Protocol: {result.protocol}</span>
            <span>Length: {result.urlLength} chars</span>
            <span className="inline-flex items-center gap-1">
              <FiClock className="h-3.5 w-3.5" />
              {result.analyzedAt}
            </span>
          </div>
        </div>
      </div>

      {/* Body: Summary + Analysis Details / Suspicious Characteristics */}
      <div className="p-6">
        <p className="text-sm leading-relaxed text-slate-300">{result.summary}</p>

        <div className="mt-5 flex items-center justify-between">
          <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-200">
            <FiShield className="h-4 w-4 text-cyan-400" />
            {isPhishing ? 'Suspicious URL Characteristics (Demo)' : 'URL Analysis Details (Demo)'}
          </h4>
          <span className="font-mono text-xs text-slate-400">
            Demo Risk Index: {result.demoRiskScore}/100
          </span>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {result.checks.map((item) => {
            const badge = getCheckBadgeStyles(item.status);
            return (
              <div
                key={item.label}
                className="rounded-xl border border-slate-800/90 bg-navy-900/70 p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-slate-400">{item.label}</p>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-white break-all">
                      {item.value}
                    </p>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium ${badge.border} ${badge.text}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${badge.dot}`} />
                    {badge.label}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.detail}</p>
              </div>
            );
          })}
        </div>

        {/* Mandatory Demo Disclaimer */}
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 px-4 py-3 text-xs text-slate-300">
          <FiInfo className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
          <p className="leading-relaxed">
            <strong className="font-semibold text-cyan-200">Frontend Demo Notice:</strong> This is
            a simulated demonstration output based on local URL syntax rules. It does not perform
            real-time machine learning inference or verify actual website safety.
          </p>
        </div>

        {!isPhishing && (
          <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
            <FiCheckCircle className="h-3.5 w-3.5 text-emerald-400" />
            Always verify the domain spelling and padlock details in your browser before entering
            sensitive credentials.
          </p>
        )}
      </div>
    </div>
  );
}
