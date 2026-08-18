"use client";

import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Cpu, 
  Layers, 
  Lock, 
  Eye, 
  Workflow, 
  FileText, 
  Building2, 
  Calendar, 
  MapPin, 
  Sparkles,
  Quote
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { CaseStudyService } from "@/lib/case-studies-data";
import { CaseStudyCard } from "@/components/case-studies/CaseStudyCard";
import { EnterpriseCTA } from "@/components/case-studies/EnterpriseCTA";

export default function CaseStudyDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const caseStudy = CaseStudyService.getBySlug(slug);

  if (!caseStudy) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="glass-panel p-12 rounded-[2rem] border border-white/5 text-center space-y-6 max-w-lg">
          <FileText className="w-16 h-16 text-text-muted mx-auto" />
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-white">Case Study Not Found</h1>
            <p className="text-sm text-text-secondary">
              The requested case study "{slug}" is either in review or does not exist.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand text-black font-bold text-xs hover:bg-brand-light transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Case Studies
          </Link>
        </div>
      </div>
    );
  }

  const relatedCaseStudies = CaseStudyService.getRelated(caseStudy.slug, 3);

  return (
    <div className="flex flex-col overflow-hidden pb-32 space-y-20 pt-20">
      {/* ═══════════ BREADCRUMBS & TOP NAV ═══════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <FadeIn>
          <div className="flex items-center justify-between py-4 border-b border-white/5 text-xs font-mono">
            <div className="flex items-center gap-2 text-text-muted">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link href="/projects" className="hover:text-white transition-colors">Case Studies</Link>
              <span>/</span>
              <span className="text-brand font-bold">{caseStudy.title}</span>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-text-secondary hover:text-brand transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All Case Studies
            </Link>
          </div>
        </FadeIn>
      </div>

      {/* ═══════════ HERO & EXECUTIVE HEADER ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8">
        <FadeIn>
          <div className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="px-3.5 py-1 rounded-full bg-brand/10 border border-brand/30 text-brand text-xs font-bold font-mono tracking-wider">
                {caseStudy.category}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-text-secondary text-xs font-mono">
                {caseStudy.industry}
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono font-bold">
                {caseStudy.confidentiality === 'ANONYMIZED' ? 'Anonymized Client' : 'Public Case Study'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
              {caseStudy.title}
            </h1>
            <p className="text-xl sm:text-2xl text-text-secondary font-medium max-w-3xl">
              {caseStudy.headline}
            </p>
          </div>
        </FadeIn>

        {/* Project Meta Bar */}
        <FadeIn delay={0.1}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 rounded-2xl glass-panel border border-white/5 text-xs font-mono">
            <div className="space-y-1">
              <span className="text-[10px] text-text-muted uppercase tracking-wider block">Client Partner</span>
              <strong className="text-white block truncate">{caseStudy.clientType}</strong>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-text-muted uppercase tracking-wider block">Timeline & Year</span>
              <strong className="text-white block">{caseStudy.year}</strong>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-text-muted uppercase tracking-wider block">Location</span>
              <strong className="text-white block">{caseStudy.location}</strong>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-text-muted uppercase tracking-wider block">Scope</span>
              <strong className="text-brand block truncate">{caseStudy.engagementType}</strong>
            </div>
          </div>
        </FadeIn>

        {/* Executive Summary Box */}
        <FadeIn delay={0.2}>
          <div className="p-8 rounded-[2rem] glass-panel border border-brand/30 bg-brand/[0.02] space-y-6">
            <div className="flex items-center gap-2 text-brand font-bold text-xs font-mono uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Executive Brief</span>
            </div>

            <div className="grid md:grid-cols-3 gap-6 text-xs sm:text-sm">
              <div className="space-y-2 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-text-muted block">The Challenge</span>
                <p className="text-text-secondary leading-relaxed">{caseStudy.executiveSummary.challenge}</p>
              </div>

              <div className="space-y-2 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-brand block">The Solution</span>
                <p className="text-white leading-relaxed">{caseStudy.executiveSummary.solution}</p>
              </div>

              <div className="space-y-2 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 block">The Impact</span>
                <p className="text-emerald-300 leading-relaxed font-medium">{caseStudy.executiveSummary.impact}</p>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ═══════════ STRUCTURED METRICS WITH METHODOLOGY ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-4">
        <FadeIn>
          <div className="space-y-1">
            <span className="text-xs font-mono text-brand uppercase tracking-wider font-bold">MEASURABLE OUTCOMES</span>
            <h2 className="text-2xl font-bold text-white">Engineered Performance Benchmarks</h2>
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-3 gap-6">
          {caseStudy.metrics.map((m, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="p-6 rounded-2xl glass-panel border border-white/5 space-y-3 h-full flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-text-muted">{m.label}</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold font-mono">
                      VERIFIED
                    </span>
                  </div>
                  <div className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                    {m.value} {m.unit || ''}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5 text-xs text-text-secondary">
                  <p>{m.context}</p>
                  {m.sampleSize && (
                    <span className="text-[10px] text-text-muted font-mono block mt-1">
                      Sample: {m.sampleSize}
                    </span>
                  )}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ═══════════ CHALLENGE & CONTEXT ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <FadeIn>
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              <span className="text-xs font-mono text-brand uppercase tracking-wider font-bold">THE PROBLEM SPACE</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Operational Context & Bottlenecks
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="text-base text-text-secondary leading-relaxed">
                {caseStudy.challenge.background}
              </p>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
                  Key Operational Bottlenecks:
                </h3>
                <ul className="space-y-2 text-sm text-text-secondary">
                  {caseStudy.challenge.operationalBottlenecks.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-text-muted">
                <strong className="text-white block mb-1">Why Off-The-Shelf Tools Failed:</strong>
                {caseStudy.challenge.priorLimitations}
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ═══════════ SOLUTION & ARCHITECTURE ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8">
        <FadeIn>
          <div className="space-y-1">
            <span className="text-xs font-mono text-brand uppercase tracking-wider font-bold">SYSTEM DESIGN</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Engineered Architecture & Delivery
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="glass-panel p-8 rounded-[2rem] border border-white/5 space-y-6">
            <p className="text-base text-text-secondary leading-relaxed max-w-3xl">
              {caseStudy.solution.overview}
            </p>

            {/* Visual Step-by-Step Architecture Pipeline */}
            <div className="space-y-4 pt-4 border-t border-white/5">
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted">
                End-to-End Architectural Pipeline
              </h3>

              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {caseStudy.architecture.map((arch) => (
                  <div
                    key={arch.step}
                    className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-2 flex flex-col justify-between"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-black text-brand">0{arch.step}</span>
                        <span className="text-[9px] font-mono text-text-muted uppercase px-1.5 py-0.5 rounded bg-white/5">
                          {arch.layer}
                        </span>
                      </div>
                      <h4 className="font-bold text-xs text-white">{arch.title}</h4>
                    </div>
                    <p className="text-[11px] text-text-secondary leading-relaxed">
                      {arch.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ═══════════ AI GOVERNANCE & SECURITY ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-6">
        <FadeIn>
          <div className="flex items-center gap-2 text-brand font-mono text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>AI SECURITY & TRUST BOUNDARIES</span>
          </div>
          <h2 className="text-2xl font-bold text-white mt-1">
            Zero-Trust Governance & Human Oversight
          </h2>
        </FadeIn>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StaggerItem>
            <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-2 h-full">
              <div className="flex items-center gap-2 text-xs font-bold text-white font-mono">
                <Lock className="w-4 h-4 text-brand" /> Access Control
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                {caseStudy.aiSecurityStory.accessControl}
              </p>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-2 h-full">
              <div className="flex items-center gap-2 text-xs font-bold text-white font-mono">
                <Layers className="w-4 h-4 text-blue-400" /> Data Isolation
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                {caseStudy.aiSecurityStory.dataIsolation}
              </p>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-2 h-full">
              <div className="flex items-center gap-2 text-xs font-bold text-white font-mono">
                <Eye className="w-4 h-4 text-emerald-400" /> Human Oversight
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                {caseStudy.aiSecurityStory.humanOversight}
              </p>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-2 h-full">
              <div className="flex items-center gap-2 text-xs font-bold text-white font-mono">
                <FileText className="w-4 h-4 text-purple-400" /> Audit Ledger
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                {caseStudy.aiSecurityStory.auditPolicy}
              </p>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </section>

      {/* ═══════════ TECHNOLOGY STACK ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-6">
        <FadeIn>
          <span className="text-xs font-mono text-brand uppercase tracking-wider font-bold">ENGINEERING TOOLKIT</span>
          <h2 className="text-2xl font-bold text-white mt-1">Technology & Frameworks</h2>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {caseStudy.technologyStack.map((group, idx) => (
            <FadeIn key={idx} delay={idx * 0.05}>
              <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-3 h-full">
                <h3 className="font-bold text-xs font-mono text-brand uppercase tracking-wider">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ═══════════ OUTCOMES & IMPACT ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-6">
        <FadeIn>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Business Impact */}
            <div className="glass-panel p-8 rounded-[2rem] border border-white/5 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                Operational & Business Impact
              </h3>
              <ul className="space-y-3 text-sm text-text-secondary">
                {caseStudy.outcomes.businessImpact.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Impact */}
            <div className="glass-panel p-8 rounded-[2rem] border border-white/5 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-brand" />
                Technical & Engineering Impact
              </h3>
              <ul className="space-y-3 text-sm text-text-secondary">
                {caseStudy.outcomes.technicalImpact.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ═══════════ TESTIMONIAL (IF AVAILABLE) ═══════════ */}
      {caseStudy.testimonial && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <FadeIn>
            <div className="glass-panel p-8 sm:p-12 rounded-[2rem] border border-brand/30 bg-brand/[0.02] text-center space-y-4 relative">
              <Quote className="w-8 h-8 text-brand/40 mx-auto" />
              <p className="text-base sm:text-xl text-white italic font-serif leading-relaxed">
                "{caseStudy.testimonial.quote}"
              </p>
              <div className="pt-2 text-xs font-mono space-y-0.5">
                <strong className="text-brand block">{caseStudy.testimonial.author}</strong>
                <span className="text-text-muted">{caseStudy.testimonial.role}, {caseStudy.testimonial.organization}</span>
              </div>
            </div>
          </FadeIn>
        </section>
      )}

      {/* ═══════════ RELATED CASE STUDIES ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-6">
        <FadeIn>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono text-brand uppercase tracking-wider font-bold">CONTINUE EXPLORING</span>
              <h2 className="text-2xl font-bold text-white mt-1">Related Case Studies</h2>
            </div>
            <Link
              href="/projects"
              className="text-xs font-bold text-white hover:text-brand transition-colors flex items-center gap-1"
            >
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {relatedCaseStudies.map((rel) => (
            <CaseStudyCard key={rel.id} caseStudy={rel} />
          ))}
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <EnterpriseCTA />
      </section>
    </div>
  );
}
