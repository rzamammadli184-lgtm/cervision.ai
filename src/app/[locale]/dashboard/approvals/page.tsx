"use client";

import { useState } from "react";
import { 
  UserCheck, 
  Check, 
  X, 
  Clock, 
  ShieldAlert, 
  AlertTriangle, 
  Wrench, 
  Bot, 
  ArrowRight,
  Filter,
  CheckCircle2
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { motion, AnimatePresence } from "framer-motion";

interface ApprovalItem {
  id: string;
  agent: string;
  tool: string;
  actionSummary: string;
  requester: string;
  riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  status: "PENDING" | "APPROVED" | "REJECTED";
  timestamp: string;
}

const initialApprovals: ApprovalItem[] = [
  {
    id: "appr_01",
    agent: "CRM Operations Agent",
    tool: "update_customer_status",
    actionSummary: "Promote National Medical Center CRM account tier to 'VIP_ENTERPRISE'",
    requester: "agent_crm_operations",
    riskLevel: "MEDIUM",
    status: "PENDING",
    timestamp: "10 min ago",
  },
  {
    id: "appr_02",
    agent: "Security Watchdog",
    tool: "contain_suspicious_session",
    actionSummary: "Throttle anonymous session after 3 consecutive prompt injection anomalies",
    requester: "agent_security_watchdog",
    riskLevel: "HIGH",
    status: "PENDING",
    timestamp: "25 min ago",
  },
  {
    id: "appr_03",
    agent: "Campaign Intelligence Agent",
    tool: "trigger_qualification_audit",
    actionSummary: "Verify milestone event for Elvin H. reaching 57 points",
    requester: "agent_campaign_intel",
    riskLevel: "LOW",
    status: "APPROVED",
    timestamp: "2 hours ago",
  },
];

export default function HumanApprovalCenterPage() {
  const [approvals, setApprovals] = useState<ApprovalItem[]>(initialApprovals);
  const [filter, setFilter] = useState<"ALL" | "PENDING" | "RESOLVED">("ALL");

  const handleDecision = (id: string, decision: "APPROVED" | "REJECTED") => {
    setApprovals(prev => prev.map(a => a.id === id ? { ...a, status: decision } : a));
  };

  const filtered = approvals.filter(a => {
    if (filter === "PENDING") return a.status === "PENDING";
    if (filter === "RESOLVED") return a.status !== "PENDING";
    return true;
  });

  const pendingCount = approvals.filter(a => a.status === "PENDING").length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <UserCheck className="w-8 h-8 text-brand" />
            Human Approval Center
          </h1>
          <p className="text-text-secondary mt-1">
            Zero-Trust Governance: High-sensitivity AI actions require explicit human operator sign-off before execution.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold flex items-center gap-2">
            <Clock className="w-4 h-4" /> {pendingCount} Actions Pending Review
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <FadeIn>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-text-muted mr-1" />
          {(["ALL", "PENDING", "RESOLVED"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filter === tab ? "bg-white text-black" : "bg-white/5 text-text-secondary hover:text-white"
              }`}
            >
              {tab === "PENDING" ? `Pending (${pendingCount})` : tab}
            </button>
          ))}
        </div>
      </FadeIn>

      {/* Approvals Feed */}
      <StaggerContainer className="space-y-4">
        {filtered.map((item) => (
          <StaggerItem key={item.id}>
            <div className={`glass-panel p-6 rounded-2xl border transition-all ${
              item.status === "PENDING" ? "border-amber-500/30 bg-amber-500/[0.02]" : "border-white/5"
            }`}>
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                
                {/* Details */}
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-brand font-mono">
                      <Bot className="w-3.5 h-3.5" /> {item.agent}
                    </span>
                    <span className="text-text-muted text-xs">•</span>
                    <span className="flex items-center gap-1.5 text-xs font-mono text-text-secondary">
                      <Wrench className="w-3.5 h-3.5 text-blue-400" /> Tool: <code className="text-white font-bold">{item.tool}</code>
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      item.riskLevel === "HIGH" ? "bg-red-500/20 text-red-400" : "bg-amber-500/20 text-amber-400"
                    }`}>
                      Risk: {item.riskLevel}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-white leading-relaxed">
                    {item.actionSummary}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-text-muted">
                    <span>ID: <code className="text-text-secondary font-mono">{item.id}</code></span>
                    <span>Requested by: <span className="text-text-secondary">{item.requester}</span></span>
                    <span>Time: <span className="text-text-secondary">{item.timestamp}</span></span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 shrink-0">
                  {item.status === "PENDING" ? (
                    <>
                      <button 
                        onClick={() => handleDecision(item.id, "REJECTED")}
                        className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-red-500/10 border border-white/10 hover:border-red-500/30 text-xs font-bold text-text-secondary hover:text-red-400 transition-all flex items-center gap-1.5"
                      >
                        <X className="w-4 h-4" /> Reject
                      </button>
                      <button 
                        onClick={() => handleDecision(item.id, "APPROVED")}
                        className="px-5 py-2.5 rounded-xl bg-brand text-black text-xs font-bold hover:bg-brand-light transition-all flex items-center gap-1.5 glow-brand"
                      >
                        <Check className="w-4 h-4" /> Approve & Execute
                      </button>
                    </>
                  ) : (
                    <span className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                      item.status === "APPROVED" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
                    }`}>
                      {item.status === "APPROVED" ? <CheckCircle2 className="w-4 h-4" /> : <X className="w-4 h-4" />}
                      {item.status}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}
