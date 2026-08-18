"use client";

import { useState } from "react";
import { 
  ShieldCheck, 
  Lock, 
  FileCheck2, 
  CheckCircle2, 
  AlertCircle, 
  Layers, 
  Cpu, 
  FileText,
  Activity
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { nistPillars, riskRegister } from "@/lib/trust-engine";

export default function TrustCenterPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-brand" />
            AI Trust, Governance & Compliance Center
          </h1>
          <p className="text-text-secondary mt-1">
            Enterprise trust posture structured according to the NIST AI Risk Management Framework (Govern, Map, Measure, Manage).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold font-mono">
            NIST AI RMF: 100% Controls Active
          </span>
        </div>
      </div>

      {/* NIST 4-Pillar Grid */}
      <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {nistPillars.map((p) => (
          <StaggerItem key={p.pillar}>
            <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4 h-full flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs text-brand">{p.pillar}</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">
                    {p.status}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-white">{p.title}</h3>
                <p className="text-xs text-text-secondary leading-relaxed">{p.description}</p>
              </div>

              <div className="pt-3 border-t border-white/5 text-[11px] font-mono text-text-muted flex items-center justify-between">
                <span>Active Controls:</span>
                <strong className="text-white">{p.controlsCount} verified</strong>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* Risk Register Table */}
      <FadeIn delay={0.1}>
        <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden shadow-xl">
          <div className="p-5 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
            <h3 className="font-bold text-sm text-white">Continuous AI Risk Register</h3>
            <span className="text-xs font-mono text-text-muted">Zero Critical Open Gaps</span>
          </div>

          <div className="divide-y divide-white/5 text-xs">
            {riskRegister.map((risk) => (
              <div key={risk.riskId} className="p-5 hover:bg-white/[0.02] space-y-2">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="font-mono text-[10px] text-brand font-bold bg-brand/10 px-2 py-0.5 rounded">
                      {risk.riskId}
                    </span>
                    <span className="font-bold text-white text-sm">{risk.title}</span>
                    <span className="px-2 py-0.5 rounded bg-white/5 text-[10px] text-text-muted font-mono">{risk.category}</span>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold flex items-center gap-1 shrink-0">
                    <CheckCircle2 className="w-3 h-3" /> {risk.status}
                  </span>
                </div>

                <div className="bg-white/[0.01] p-3 rounded-xl border border-white/5 text-[11px] text-emerald-300 font-mono">
                  <span className="text-text-muted uppercase text-[9px] block mb-0.5">Implemented Architectural Mitigation:</span>
                  {risk.mitigation}
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
