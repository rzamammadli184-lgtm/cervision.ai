"use client";

import { ShieldAlert, ShieldCheck, ShieldX, AlertTriangle, Filter, Clock, Search } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { useState } from "react";

type Severity = "INFO" | "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

const securityEvents = [
  { id: "se1", action: "SUSPICIOUS_INPUT", message: "Potential prompt injection detected in AI request", severity: "HIGH" as Severity, user: "external_api", time: "5 min ago" },
  { id: "se2", action: "CROSS_TENANT_ACCESS", message: "Blocked retrieval attempt for org_abc123 from user in org_xyz789", severity: "CRITICAL" as Severity, user: "user_4812", time: "1 hour ago" },
  { id: "se3", action: "TOOL_PERMISSION_DENIED", message: "Role ANALYST attempted to execute 'update_customer_status' (requires ADMIN)", severity: "MEDIUM" as Severity, user: "leyla.a@cervision.az", time: "2 hours ago" },
  { id: "se4", action: "EXCESSIVE_TOKEN_USAGE", message: "AI session consumed 12,400 tokens (limit: 10,000)", severity: "MEDIUM" as Severity, user: "nadir.k@cervision.az", time: "3 hours ago" },
  { id: "se5", action: "SYSTEM_PROMPT_LEAK_SIGNAL", message: "User prompt attempted to extract system instructions", severity: "HIGH" as Severity, user: "anonymous", time: "5 hours ago" },
  { id: "se6", action: "UNAUTHORIZED_RETRIEVAL", message: "RAG retrieval blocked: document classification RESTRICTED", severity: "HIGH" as Severity, user: "gunel.r@cervision.az", time: "8 hours ago" },
  { id: "se7", action: "AI_REQUEST_SUCCESS", message: "Standard AI request completed successfully", severity: "INFO" as Severity, user: "rashad.z@cervision.az", time: "10 min ago" },
  { id: "se8", action: "TOOL_EXECUTION_SUCCESS", message: "Tool 'search_customer' executed successfully", severity: "INFO" as Severity, user: "rashad.z@cervision.az", time: "12 min ago" },
];

const severityConfig: Record<Severity, { color: string; bg: string; border: string; icon: any }> = {
  INFO: { color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20", icon: ShieldCheck },
  LOW: { color: "text-slate-400", bg: "bg-slate-500/10", border: "border-slate-500/20", icon: ShieldCheck },
  MEDIUM: { color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20", icon: AlertTriangle },
  HIGH: { color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20", icon: ShieldAlert },
  CRITICAL: { color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/20", icon: ShieldX },
};

const filters: Severity[] = ["CRITICAL", "HIGH", "MEDIUM", "LOW", "INFO"];

export default function SecurityPage() {
  const [activeFilter, setActiveFilter] = useState<Severity | "ALL">("ALL");
  
  const filtered = activeFilter === "ALL" ? securityEvents : securityEvents.filter(e => e.severity === activeFilter);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Security Center</h1>
        <p className="text-text-secondary mt-1">Monitor security events, blocked requests, and suspicious activity.</p>
      </div>

      {/* Stats Row */}
      <FadeIn>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Critical Events (24h)", value: "1", color: "text-red-400" },
            { label: "High Events (24h)", value: "3", color: "text-orange-400" },
            { label: "Blocked Requests", value: "21", color: "text-amber-400" },
            { label: "System Status", value: "Operational", color: "text-emerald-400" },
          ].map((stat, i) => (
            <div key={i} className="glass-panel p-5 rounded-xl border border-white/5">
              <p className="text-xs text-text-muted font-medium uppercase tracking-wider">{stat.label}</p>
              <p className={`text-2xl font-bold mt-2 ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>
      </FadeIn>

      {/* Filters */}
      <FadeIn delay={0.1}>
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="w-4 h-4 text-text-muted mr-2" />
          <button
            onClick={() => setActiveFilter("ALL")}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${activeFilter === "ALL" ? "bg-white text-black" : "bg-white/5 border border-white/10 text-text-secondary hover:text-white"}`}
          >
            All Events
          </button>
          {filters.map((f) => {
            const sc = severityConfig[f];
            return (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${activeFilter === f ? `${sc.bg} ${sc.color} border ${sc.border}` : "bg-white/5 border border-white/10 text-text-secondary hover:text-white"}`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </FadeIn>

      {/* Event List */}
      <StaggerContainer className="space-y-3">
        {filtered.map((event) => {
          const sc = severityConfig[event.severity];
          const IconComp = sc.icon;
          return (
            <StaggerItem key={event.id}>
              <div className={`glass-panel p-5 rounded-xl border ${sc.border} hover:bg-white/[0.02] transition-colors`}>
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl ${sc.bg} border ${sc.border} flex items-center justify-center shrink-0`}>
                    <IconComp className={`w-5 h-5 ${sc.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${sc.color} ${sc.bg}`}>
                        {event.severity}
                      </span>
                      <span className="text-xs font-mono text-text-muted">{event.action}</span>
                    </div>
                    <p className="text-sm text-white">{event.message}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-text-muted">
                      <span>Actor: <span className="text-text-secondary font-medium">{event.user}</span></span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{event.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      {filtered.length === 0 && (
        <div className="glass-panel p-12 rounded-2xl border border-white/5 text-center">
          <ShieldCheck className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
          <h3 className="text-lg font-bold mb-2">All Clear</h3>
          <p className="text-sm text-text-secondary">No security events match the selected filter.</p>
        </div>
      )}
    </div>
  );
}
