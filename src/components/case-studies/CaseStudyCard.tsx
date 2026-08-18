"use client";

import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldCheck, Sparkles, Building2 } from "lucide-react";
import { motion } from "framer-motion";
import { CaseStudy } from "@/lib/case-studies-data";

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
  priority?: boolean;
}

export function CaseStudyCard({ caseStudy, priority = false }: CaseStudyCardProps) {
  const primaryMetric = caseStudy.metrics[0];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="h-full"
    >
      <Link
        href={`/projects/${caseStudy.slug}`}
        className="group block rounded-[2rem] overflow-hidden glass-panel border border-white/5 hover:border-brand/40 transition-all duration-500 h-full flex flex-col justify-between hover:shadow-[0_0_30px_rgba(255,107,0,0.15)]"
      >
        <div>
          {/* Visual Header */}
          <div className={`w-full h-64 sm:h-72 bg-gradient-to-br ${caseStudy.gradientStyle} flex flex-col justify-between p-6 relative overflow-hidden`}>
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-30 mix-blend-overlay pointer-events-none" />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500 pointer-events-none" />

            {/* Top Badges */}
            <div className="flex items-center justify-between relative z-10">
              <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-bold font-mono tracking-wider text-brand">
                {caseStudy.category}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/10 backdrop-blur-md text-[10px] text-text-muted font-mono flex items-center gap-1">
                <Building2 className="w-3 h-3 text-text-secondary" />
                {caseStudy.clientType.includes('Anonymized') ? 'Anonymized Partner' : 'Enterprise'}
              </span>
            </div>

            {/* Metric Callout inside Visual */}
            {primaryMetric && (
              <div className="relative z-10 bg-black/60 backdrop-blur-md p-4 rounded-2xl border border-white/10 max-w-[85%] group-hover:border-brand/30 transition-colors">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                    {primaryMetric.value}{primaryMetric.unit || ''}
                  </span>
                  <span className="text-xs font-bold text-emerald-400 font-mono flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> {primaryMetric.label}
                  </span>
                </div>
                <p className="text-[11px] text-text-muted mt-0.5 line-clamp-1">
                  {primaryMetric.context}
                </p>
              </div>
            )}
          </div>

          {/* Content Body */}
          <div className="p-6 sm:p-8 space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-text-muted">{caseStudy.industry}</span>
                <span className="text-white/20">•</span>
                <span className="text-xs font-mono text-text-muted">{caseStudy.year}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-brand transition-colors duration-300">
                {caseStudy.title}
              </h3>
            </div>

            <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">
              {caseStudy.shortDescription}
            </p>

            {/* Capability Tags */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {caseStudy.capabilities.slice(0, 3).map((cap) => (
                <span
                  key={cap}
                  className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/5 text-[11px] text-text-muted font-medium"
                >
                  {cap}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Link Action */}
        <div className="px-6 sm:px-8 pb-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-bold text-white group-hover:text-brand transition-colors">
          <span>Read Full Architecture & Outcomes</span>
          <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-brand group-hover:text-black flex items-center justify-center transition-all duration-300">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
