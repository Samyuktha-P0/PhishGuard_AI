import React from 'react';
import { FiBarChart2, FiInfo } from 'react-icons/fi';
import { DEMO_STATISTICS } from '../utils/constants';
import SectionHeader from './SectionHeader';

export default function StatisticsSection() {
  return (
    <section className="border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Sample Project Metrics"
          title="Demo Overview & Target Architecture"
          subtitle="Illustrative sample indicators and planned project benchmarks for this frontend prototype."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DEMO_STATISTICS.map((stat) => (
            <div
              key={stat.id}
              className="glass-card glass-card-hover rounded-2xl p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-300">
                  <FiBarChart2 className="h-3 w-3" />
                  {stat.tag}
                </span>
              </div>
              <p className="mt-4 font-mono text-3xl font-bold tracking-tight text-white">
                {stat.value}
              </p>
              <h3 className="mt-1.5 text-sm font-semibold text-slate-200">
                {stat.label}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {stat.subtext}
              </p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-6 flex max-w-3xl items-start gap-2.5 rounded-xl border border-slate-800 bg-navy-900/70 px-4 py-3 text-xs text-slate-400">
          <FiInfo className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
          <p>
            <strong className="text-slate-200">Note on Sample Data:</strong> Figures displayed above
            are placeholder demo indicators and planned architecture targets—not live production
            model benchmarks.
          </p>
        </div>
      </div>
    </section>
  );
}
