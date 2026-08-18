"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Cpu, Layers } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { CaseStudy } from "@/lib/case-studies-data";

interface FeaturedCaseStudyProps {
  caseStudy: CaseStudy;
}

export function FeaturedCaseStudy({ caseStudy }: FeaturedCaseStudyProps) {
  const primaryMetric = caseStudy.metrics[0];
  const secondaryMetric = caseStudy.metrics[1];

  return (
    <FadeIn>
      <div className="relative rounded-[2.5rem] overflow-hidden glass-panel border border-brand/30 bg-brand/[0.02] p-8 sm:p-12 transition-all duration-500 hover:border-brand/50 shadow-[0_0_50px_rgba(255,107,0,0.1)]">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
          {/* Left Column: Narrative & Summary */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="px-3.5 py-1 rounded-full bg-brand/20 border border-brand/40 text-brand text-xs font-bold font-mono tracking-wider">
                FEATURED ARCHITECTURE
              </span>
              <span className="text-xs font-mono text-text-muted">
                {caseStudy.industry} • {caseStudy.year}
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                {caseStudy.title}
              </h2>
              <p className="text-lg text-brand font-medium">
                {caseStudy.headline}
              </p>
            </div>

            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              {caseStudy.shortDescription}
            </p>

            {/* Executive Bullets */}
            <div className="grid sm:grid-cols-2 gap-3 pt-2 text-xs">
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                <span className="text-[10px] text-text-muted uppercase tracking-wider block font-mono">
                  Challenge
                </span>
                <p className="text-white font-medium line-clamp-2">
                  {caseStudy.executiveSummary.challenge}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                <span className="text-[10px] text-brand uppercase tracking-wider block font-mono">
                  Engineered Solution
                </span>
                <p className="text-white font-medium line-clamp-2">
                  {caseStudy.executiveSummary.solution}
                </p>
              </div>
            </div>

            {/* CTA Link */}
            <div className="pt-4 flex items-center gap-4 flex-wrap">
              <Link
                href={`/projects/${caseStudy.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand text-black font-bold text-sm hover:bg-brand-light transition-all duration-300 shadow-[0_0_25px_rgba(255,107,0,0.3)]"
              >
                Inspect Full Architecture & Invariants <ArrowRight className="w-4 h-4" />
              </Link>
              <span className="text-xs text-text-muted font-mono">
                {caseStudy.clientType}
              </span>
            </div>
          </div>

          {/* Right Column: Visual Showcase & Validated Metrics */}
          <div className="lg:col-span-5 space-y-4">
            <div className={`w-full h-80 sm:h-96 rounded-2xl bg-gradient-to-br ${caseStudy.gradientStyle} p-6 flex flex-col justify-between border border-white/10 relative overflow-hidden shadow-2xl`}>
              <div className="absolute inset-0 bg-[url('/noise.png')] opacity-30 mix-blend-overlay pointer-events-none" />
              
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-2 text-white font-bold text-xs">
                  <Cpu className="w-4 h-4 text-brand" />
                  <span>On-Premises Neural Cluster</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-mono font-bold">
                  Zero Cloud Egress
                </span>
              </div>

              {/* Metrics Stack */}
              <div className="space-y-3 relative z-10">
                {primaryMetric && (
                  <div className="p-4 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 space-y-0.5">
                    <div className="flex items-baseline justify-between">
                      <span className="text-3xl font-black text-white">
                        {primaryMetric.value}{primaryMetric.unit || ''}
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
                        {primaryMetric.label}
                      </span>
                    </div>
                    <p className="text-[10px] text-text-muted">
                      {primaryMetric.context}
                    </p>
                  </div>
                )}

                {secondaryMetric && (
                  <div className="p-3.5 rounded-xl bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-text-muted text-[10px] block">{secondaryMetric.label}</span>
                      <strong className="text-white text-sm">{secondaryMetric.value} {secondaryMetric.unit || ''}</strong>
                    </div>
                    <span className="text-[10px] text-text-muted font-mono max-w-[50%] text-right truncate">
                      {secondaryMetric.context}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <p className="text-[11px] text-text-muted font-mono text-center">
              * Metrics evaluated across standardized multi-sequence validation datasets.
            </p>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}
