import React from 'react';

export default function SectionHeader({ eyebrow, title, subtitle, align = 'center' }) {
  const alignmentClasses = align === 'left' ? 'text-left' : 'mx-auto text-center';

  return (
    <div className={`max-w-2xl ${alignmentClasses}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-400 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
