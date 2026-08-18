"use client";

import { useState } from "react";
import { 
  FlaskConical, 
  Sparkles, 
  Cpu, 
  GitBranch, 
  CheckCircle2, 
  Clock, 
  Zap, 
  BarChart, 
  Play, 
  Award,
  Layers
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { registeredModels, promptRegistry } from "@/lib/ai-lab-engine";

export default function AILabDashboardPage() {
  const [activeTab, setActiveTab] = useState<"MODELS" | "PROMPTS" | "EXPERIMENTS">("MODELS");

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <FlaskConical className="w-8 h-8 text-brand" />
            Cervision AI Lab & Model Registry
          </h1>
          <p className="text-text-secondary mt-1">
            Evaluate model grounding, benchmark safety scores, version prompt templates, and control canary deployment pipelines.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {(["MODELS", "PROMPTS", "EXPERIMENTS"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab ? "bg-white text-black" : "bg-white/5 text-text-secondary hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Model Registry */}
      {activeTab === "MODELS" && (
        <FadeIn className="space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass-panel p-5 rounded-2xl border border-white/5">
              <p className="text-xs text-text-muted font-medium uppercase tracking-wider">Approved Models</p>
              <p className="text-3xl font-bold text-emerald-400 mt-2">3 Models</p>
              <span className="text-[10px] text-text-muted">Cleared for production routing</span>
            </div>
            <div className="glass-panel p-5 rounded-2xl border border-white/5">
              <p className="text-xs text-text-muted font-medium uppercase tracking-wider">Avg P95 Latency</p>
              <p className="text-3xl font-bold text-white mt-2">228ms</p>
              <span className="text-[10px] text-emerald-400 font-medium">Across all approved tiers</span>
            </div>
            <div className="glass-panel p-5 rounded-2xl border border-white/5">
              <p className="text-xs text-text-muted font-medium uppercase tracking-wider">Avg Grounding Score</p>
              <p className="text-3xl font-bold text-brand mt-2">96.8%</p>
              <span className="text-[10px] text-text-muted">Tested on internal RAG dataset</span>
            </div>
            <div className="glass-panel p-5 rounded-2xl border border-white/5">
              <p className="text-xs text-text-muted font-medium uppercase tracking-wider">Release Gate</p>
              <p className="text-lg font-bold text-emerald-400 mt-2">CANARY ACTIVE</p>
              <span className="text-[10px] text-text-muted">Zero unauthorized auto-updates</span>
            </div>
          </div>

          {/* Model Registry Table */}
          <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-white/5 text-text-muted uppercase text-[10px] tracking-wider bg-white/[0.02]">
                  <th className="text-left py-4 px-6 font-semibold">Model Name</th>
                  <th className="text-left py-4 px-6 font-semibold">Provider</th>
                  <th className="text-center py-4 px-4 font-semibold">P95 Latency</th>
                  <th className="text-center py-4 px-4 font-semibold">Grounding</th>
                  <th className="text-center py-4 px-4 font-semibold">Safety Score</th>
                  <th className="text-center py-4 px-4 font-semibold">Release Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {registeredModels.map((m) => (
                  <tr key={m.id} className="hover:bg-white/[0.02]">
                    <td className="py-4 px-6">
                      <div className="font-bold text-white text-sm">{m.name}</div>
                      <span className="font-mono text-[10px] text-text-muted">v{m.version}</span>
                    </td>
                    <td className="py-4 px-6 font-mono text-text-secondary">{m.provider}</td>
                    <td className="py-4 px-4 text-center font-mono">{m.latencyP95Ms}ms</td>
                    <td className="py-4 px-4 text-center font-mono text-brand font-bold">{m.groundingScore}%</td>
                    <td className="py-4 px-4 text-center font-mono text-emerald-400 font-bold">{m.safetyScore}%</td>
                    <td className="py-4 px-4 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        m.status === "APPROVED" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                      }`}>
                        {m.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      )}

      {/* Tab 2: Prompt Versions */}
      {activeTab === "PROMPTS" && (
        <StaggerContainer className="space-y-4">
          {promptRegistry.map((p) => (
            <StaggerItem key={p.promptId}>
              <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{p.promptId}</span>
                    <span className="px-2 py-0.5 rounded bg-brand/10 text-brand font-mono text-[10px] font-bold">{p.version}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">
                    Benchmark: {p.benchmarkScore}%
                  </span>
                </div>
                <p className="text-xs text-text-secondary">{p.purpose}</p>
                <div className="p-3 rounded-xl bg-black/50 border border-white/5 font-mono text-[11px] text-text-muted">
                  "{p.template}"
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}

      {/* Tab 3: Experiments */}
      {activeTab === "EXPERIMENTS" && (
        <FadeIn>
          <div className="glass-panel p-8 rounded-2xl border border-white/5 text-center space-y-4">
            <FlaskConical className="w-12 h-12 text-brand mx-auto" />
            <h3 className="text-base font-bold text-white">Continuous A/B Evaluation Sandbox</h3>
            <p className="text-xs text-text-secondary max-w-md mx-auto leading-relaxed">
              Evaluating prompt version <code>v3.2</code> against baseline <code>v3.1</code> for 2X Campaign promotion reasoning. Groundedness improved by +2.4%.
            </p>
            <button className="px-5 py-2.5 rounded-xl bg-brand text-black text-xs font-bold hover:bg-brand-light transition-all glow-brand">
              Launch New Model Experiment
            </button>
          </div>
        </FadeIn>
      )}
    </div>
  );
}
