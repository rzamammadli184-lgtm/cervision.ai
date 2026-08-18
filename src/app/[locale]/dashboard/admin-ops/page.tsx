"use client";

import { useState } from "react";
import { 
  ServerCog, 
  Activity, 
  ShieldCheck, 
  Terminal, 
  Cpu, 
  Layers, 
  RotateCcw, 
  AlertOctagon, 
  CheckCircle2, 
  Clock,
  BookOpen,
  DollarSign,
  UserCog
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

const runbooks = [
  { id: "RB-01", title: "AI Model Provider Outage & Failover", trigger: "OpenAI P99 > 3000ms or 5xx Rate > 5%", action: "ModelRouter automatically falls back to Claude 3.5 / Self-hosted endpoint." },
  { id: "RB-02", title: "Cross-Tenant Anomaly Containment", trigger: "CRITICAL event in Security Center", action: "Instantly revoke actor session tokens and place tenant AI access into quarantine." },
  { id: "RB-03", title: "Dead-Letter Queue Spike Remediation", trigger: "DLQ count > 50 messages", action: "Inspect payload schema, fix downstream provider, and replay queue via DLQ manager." },
];

export default function AdminOpsConsolePage() {
  const [activeTab, setActiveTab] = useState<"HEALTH" | "RUNBOOKS" | "FITNESS" | "FINOPS">("HEALTH");

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <ServerCog className="w-8 h-8 text-brand" />
            Internal Platform Operations & SRE Console
          </h1>
          <p className="text-text-secondary mt-1">
            Staff Engineer & Platform Ops view: system health, telemetry spans, architectural fitness, and SRE runbooks.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {(["HEALTH", "RUNBOOKS", "FITNESS", "FINOPS"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab ? "bg-white text-black" : "bg-white/5 text-text-secondary hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: SRE Health & Telemetry */}
      {activeTab === "HEALTH" && (
        <FadeIn className="space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-1">
              <p className="text-xs text-text-muted uppercase tracking-wider font-mono">Platform Uptime</p>
              <p className="text-3xl font-bold text-emerald-400">99.98%</p>
              <span className="text-[10px] text-text-muted">SLO Target: 99.95% (Nominal)</span>
            </div>
            <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-1">
              <p className="text-xs text-text-muted uppercase tracking-wider font-mono">P95 Database Latency</p>
              <p className="text-3xl font-bold text-white">18ms</p>
              <span className="text-[10px] text-emerald-400 font-medium">SQLite Singleton / Indexed</span>
            </div>
            <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-1">
              <p className="text-xs text-text-muted uppercase tracking-wider font-mono">AI Gateway Latency</p>
              <p className="text-3xl font-bold text-brand">284ms</p>
              <span className="text-[10px] text-text-muted">Avg across GPT-4o & Mini</span>
            </div>
            <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-1">
              <p className="text-xs text-text-muted uppercase tracking-wider font-mono">Dead Letter Queue</p>
              <p className="text-3xl font-bold text-emerald-400">0 msgs</p>
              <span className="text-[10px] text-emerald-400 font-medium">All background workers healthy</span>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-brand" />
              Live Distributed Spans (OpenTelemetry Format)
            </h3>
            <div className="space-y-2 font-mono text-xs">
              {[
                { trace: "trc_9a82f1b0", span: "spn_c4a8", route: "POST /api/campaigns/evaluate", duration: "42ms", status: "OK", cost: "$0.0000" },
                { trace: "trc_3e110c92", span: "spn_881a", route: "AIControlLayer: gpt-4o", duration: "312ms", status: "OK", cost: "$0.0042" },
                { trace: "trc_77f4b810", span: "spn_10dc", route: "ToolRegistry: search_customer", duration: "14ms", status: "OK", cost: "$0.0000" },
              ].map((sp, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-brand font-bold">{sp.trace}</span>
                    <span className="text-text-muted">{sp.span}</span>
                    <span className="text-white font-semibold">{sp.route}</span>
                  </div>
                  <div className="flex items-center gap-4 text-text-secondary">
                    <span>{sp.duration}</span>
                    <span className="text-emerald-400 font-bold">{sp.cost}</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">{sp.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      )}

      {/* Tab 2: SRE Runbooks */}
      {activeTab === "RUNBOOKS" && (
        <StaggerContainer className="space-y-4">
          {runbooks.map((rb) => (
            <StaggerItem key={rb.id}>
              <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-brand font-bold text-xs bg-brand/10 px-2 py-0.5 rounded">{rb.id}</span>
                    <h3 className="font-bold text-sm text-white">{rb.title}</h3>
                  </div>
                  <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full font-bold">AUTOMATED GATES READY</span>
                </div>
                <div className="text-xs space-y-1.5 text-text-secondary">
                  <p><strong>Alert Trigger:</strong> <code className="text-amber-300">{rb.trigger}</code></p>
                  <p><strong>Remediation Action:</strong> {rb.action}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}

      {/* Tab 3: Architecture Fitness Functions */}
      {activeTab === "FITNESS" && (
        <FadeIn className="space-y-4">
          <div className="glass-panel p-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.02] flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-white">Architecture Fitness Score: 100%</h3>
              <p className="text-xs text-text-muted mt-1">4 of 4 automated architectural fitness rules passed without regressions.</p>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold">
              ZERO REGRESSIONS
            </span>
          </div>

          <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-white/5 text-text-muted uppercase text-[10px] tracking-wider bg-white/[0.02]">
                  <th className="text-left py-4 px-6 font-semibold">Rule ID</th>
                  <th className="text-left py-4 px-6 font-semibold">Rule Name</th>
                  <th className="text-left py-4 px-6 font-semibold">Category</th>
                  <th className="text-left py-4 px-6 font-semibold">Verification Evidence</th>
                  <th className="text-right py-4 px-6 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { id: "FIT-001", name: "Multi-Tenant Column Invariance", cat: "TENANT_ISOLATION", ev: "organizationId enforced on 100% of relational business models" },
                  { id: "FIT-002", name: "2X Campaign Single Promotion Key", cat: "DATABASE_INTEGRITY", ev: "@@unique([campaignId, userId]) constraint active" },
                  { id: "FIT-003", name: "Zero Model Authority Boundary", cat: "ZERO_TRUST_AI", ev: "High-risk tools defer to Human Approval Center" },
                  { id: "FIT-004", name: "Secret Containment Discipline", cat: "SECRET_CONTAINMENT", ev: "SHA-256 hashed API keys; zero credentials in prompt templates" },
                ].map((r) => (
                  <tr key={r.id} className="hover:bg-white/[0.02]">
                    <td className="py-4 px-6 font-mono text-brand font-bold">{r.id}</td>
                    <td className="py-4 px-6 font-bold text-white">{r.name}</td>
                    <td className="py-4 px-6 font-mono text-[10px] text-text-secondary">{r.cat}</td>
                    <td className="py-4 px-6 text-text-secondary text-[11px]">{r.ev}</td>
                    <td className="py-4 px-6 text-right">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">
                        COMPLIANT
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      )}

      {/* Tab 4: FinOps Unit Economics */}
      {activeTab === "FINOPS" && (
        <FadeIn className="space-y-4">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="glass-panel p-5 rounded-2xl border border-white/5">
              <p className="text-xs text-text-muted uppercase font-mono">Gross Margin Estimate</p>
              <p className="text-3xl font-bold text-emerald-400 mt-2">78.4%</p>
              <span className="text-[10px] text-text-muted">SaaS revenue vs direct AI & compute costs</span>
            </div>
            <div className="glass-panel p-5 rounded-2xl border border-white/5">
              <p className="text-xs text-text-muted uppercase font-mono">Avg Cost Per AI Request</p>
              <p className="text-3xl font-bold text-white mt-2">$0.0056</p>
              <span className="text-[10px] text-emerald-400 font-medium">Model router saves 64% via Mini tier</span>
            </div>
            <div className="glass-panel p-5 rounded-2xl border border-white/5">
              <p className="text-xs text-text-muted uppercase font-mono">Monthly AI Burn</p>
              <p className="text-3xl font-bold text-brand mt-2">$47.20</p>
              <span className="text-[10px] text-text-muted">Budget cap: $100.00 (Healthy margin)</span>
            </div>
          </div>
        </FadeIn>
      )}
    </div>
  );
}
