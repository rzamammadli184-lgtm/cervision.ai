"use client";

import { useState } from "react";
import { 
  Bot, 
  Play, 
  Pause, 
  ShieldCheck, 
  Wrench, 
  Zap, 
  Clock, 
  Activity, 
  CheckCircle2, 
  Sparkles,
  Sliders
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { motion } from "framer-motion";

interface AgentUI {
  id: string;
  name: string;
  purpose: string;
  tools: string[];
  tokenBudget: string;
  usedTokens: string;
  status: "ACTIVE" | "PAUSED";
  approvalPolicy: "AUTOMATIC" | "REQUIRES_HUMAN_SIGN_OFF";
}

const initialAgents: AgentUI[] = [
  {
    id: "agent_campaign_intel",
    name: "Campaign Intelligence Agent",
    purpose: "Monitors 2X Team progression, tracks Companions near 60 points, and calculates promotion velocities without mutating team counts.",
    tools: ["query_campaign_metrics", "calculate_promotion_velocity"],
    tokenBudget: "50,000",
    usedTokens: "14,200",
    status: "ACTIVE",
    approvalPolicy: "AUTOMATIC",
  },
  {
    id: "agent_crm_operations",
    name: "CRM Operations Agent",
    purpose: "Scans enterprise leads, manages customer follow-ups, and drafts updates subject to human operator verification.",
    tools: ["search_customer", "update_customer_status"],
    tokenBudget: "35,000",
    usedTokens: "8,900",
    status: "ACTIVE",
    approvalPolicy: "REQUIRES_HUMAN_SIGN_OFF",
  },
  {
    id: "agent_security_watchdog",
    name: "Security & Red Team Watchdog",
    purpose: "Continuously runs regression suites, intercepts prompt injection anomalies, and enforces tenant isolation boundaries.",
    tools: ["query_security_events", "contain_suspicious_session"],
    tokenBudget: "100,000",
    usedTokens: "32,400",
    status: "ACTIVE",
    approvalPolicy: "REQUIRES_HUMAN_SIGN_OFF",
  },
  {
    id: "agent_analytics_reporter",
    name: "Executive Analytics Agent",
    purpose: "Aggregates weekly P95 latencies, cost distributions, and tenant volume metrics into automated reports.",
    tools: ["get_platform_metrics", "export_kpi_summary"],
    tokenBudget: "25,000",
    usedTokens: "4,100",
    status: "ACTIVE",
    approvalPolicy: "AUTOMATIC",
  },
];

export default function AgentsOrchestratorPage() {
  const [agents, setAgents] = useState<AgentUI[]>(initialAgents);

  const toggleStatus = (id: string) => {
    setAgents(prev => prev.map(a => a.id === id ? { ...a, status: a.status === "ACTIVE" ? "PAUSED" : "ACTIVE" } : a));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Bot className="w-8 h-8 text-brand" />
            AI Agent Orchestration
          </h1>
          <p className="text-text-secondary mt-1">
            Scoped, role-bounded intelligent workers operating under strict token quotas and deterministic rules.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold flex items-center gap-2">
            <Activity className="w-4 h-4" /> 4 Agents Managed
          </span>
        </div>
      </div>

      {/* Agents Grid */}
      <StaggerContainer className="grid md:grid-cols-2 gap-6">
        {agents.map((agent) => (
          <StaggerItem key={agent.id}>
            <div className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-white/15 transition-all space-y-6 flex flex-col justify-between h-full">
              
              {/* Card Header */}
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand/20 to-orange-500/20 text-brand border border-brand/30 flex items-center justify-center font-bold">
                      <Bot className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-white">{agent.name}</h3>
                      <span className="text-[10px] font-mono text-text-muted">{agent.id}</span>
                    </div>
                  </div>

                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    agent.status === "ACTIVE" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-white/5 text-text-muted border border-white/10"
                  }`}>
                    {agent.status}
                  </span>
                </div>

                <p className="text-xs text-text-secondary leading-relaxed">
                  {agent.purpose}
                </p>
              </div>

              {/* Tools & Constraints */}
              <div className="space-y-4 pt-4 border-t border-white/5 text-xs">
                <div>
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-1.5">Authorized Tools:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {agent.tools.map((t, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-text-secondary font-mono text-[10px] flex items-center gap-1">
                        <Wrench className="w-2.5 h-2.5 text-brand" /> {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 bg-white/[0.02] p-3 rounded-xl border border-white/5">
                  <div>
                    <span className="text-[10px] text-text-muted block">Token Consumption:</span>
                    <span className="font-mono font-bold text-white text-xs">{agent.usedTokens} / {agent.tokenBudget}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-text-muted block">Approval Policy:</span>
                    <span className={`text-[10px] font-bold ${
                      agent.approvalPolicy === "AUTOMATIC" ? "text-emerald-400" : "text-amber-400"
                    }`}>
                      {agent.approvalPolicy === "AUTOMATIC" ? "Autonomous" : "Human Required"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Control Action */}
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => toggleStatus(agent.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 ${
                    agent.status === "ACTIVE" 
                      ? "bg-white/5 hover:bg-white/10 text-text-secondary hover:text-white border border-white/10" 
                      : "bg-brand text-black hover:bg-brand-light"
                  }`}
                >
                  {agent.status === "ACTIVE" ? <><Pause className="w-3.5 h-3.5" /> Pause Agent</> : <><Play className="w-3.5 h-3.5" /> Activate Agent</>}
                </button>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}
