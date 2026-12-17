import React from 'react';
import {
  FiCheckSquare,
  FiChevronRight,
  FiCpu,
  FiGlobe,
  FiSliders,
} from 'react-icons/fi';
import { HOW_IT_WORKS_STEPS } from '../utils/constants';
import SectionHeader from './SectionHeader';

const STEP_ICONS = {
  globe: FiGlobe,
  sliders: FiSliders,
  brain: FiCpu,
  checkSquare: FiCheckSquare,
};

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-b border-slate-800/70 bg-navy-900/35 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Detection Workflow"
          title="How PhishGuard AI Works"
          subtitle="A transparent four-stage pipeline from URL submission to readable classification output."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const IconComponent = STEP_ICONS[item.iconName] || FiGlobe;
            const isLast = idx === HOW_IT_WORKS_STEPS.length - 1;

            return (
              <div key={item.step} className="relative flex flex-col">
                <article className="glass-card glass-card-hover flex h-full flex-col rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold tracking-widest text-cyan-400">
                      STEP {item.step}
                    </span>
                    <span className="rounded-full border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-medium text-blue-300">
                      {item.statusTag}
                    </span>
                  </div>

                  <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-500/25 bg-gradient-to-br from-cyan-500/15 to-blue-600/15 text-cyan-300">
                    <IconComponent className="h-6 w-6" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </article>

                {!isLast && (
                  <div
                    className="pointer-events-none absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-slate-700 bg-navy-900 p-1 text-cyan-400 lg:flex"
                    aria-hidden="true"
                  >
                    <FiChevronRight className="h-4 w-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
