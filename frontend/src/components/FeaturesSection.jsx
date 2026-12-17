import React from 'react';
import {
  FiBookOpen,
  FiCpu,
  FiLayout,
  FiLink2,
  FiSearch,
  FiShield,
} from 'react-icons/fi';
import { FEATURES_LIST } from '../utils/constants';
import SectionHeader from './SectionHeader';

const FEATURE_ICONS = {
  cpu: FiCpu,
  search: FiSearch,
  shieldAlert: FiShield,
  link: FiLink2,
  layout: FiLayout,
  book: FiBookOpen,
};

export default function FeaturesSection() {
  return (
    <section id="features" className="border-b border-slate-800/70 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Core Capabilities"
          title="Built for Smarter Phishing Defence"
          subtitle="PhishGuard AI combines structured URL inspection with a clean SaaS workflow designed for upcoming machine learning integration."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES_LIST.map((feature) => {
            const IconComponent = FEATURE_ICONS[feature.iconName] || FiShield;
            return (
              <article
                key={feature.id}
                className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-300">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-slate-700/80 bg-navy-900/90 px-2.5 py-1 text-[11px] font-medium text-slate-400">
                      {feature.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
