"use client";

import { useState } from "react";
import { FileCheck2, Search, Filter, Clock, ArrowDownUp, CheckCircle, AlertCircle, ShieldAlert } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

interface AuditEntry {
  id: string;
  action: string;
  user: string;
  resource: string;
  ip: string;
  severity: "INFO" | "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  timestamp: string;
  status: "SUCCESS" | "FAILED" | "BLOCKED";
}

const auditLogs: AuditEntry[] = [
  { id: "aud_01", action: "CAMPAIGN_PROMOTION_EXECUTED", user: "system (engine)", resource: "User: Leyla A. -> AMBASSADOR", ip: "127.0.0.1", severity: "INFO", timestamp: "2026-08-15 14:49:34", status: "SUCCESS" },
  { id: "aud_02", action: "TOOL_EXECUTION_DENIED", user: "leyla.a@cervision.az", resource: "Tool: update_customer_status", ip: "192.168.1.45", severity: "HIGH", timestamp: "2026-08-15 14:32:10", status: "BLOCKED" },
  { id: "aud_03", action: "CROSS_TENANT_ACCESS_PREVENTED", user: "user_ext_881", resource: "Org: org_cerv_baku", ip: "85.132.24.11", severity: "CRITICAL", timestamp: "2026-08-15 13:10:04", status: "BLOCKED" },
  { id: "aud_04", action: "AI_SESSION_STARTED", user: "rashad.z@cervision.az", resource: "Model: gpt-4o", ip: "192.168.1.10", severity: "INFO", timestamp: "2026-08-15 12:45:00", status: "SUCCESS" },
  { id: "aud_05", action: "CONTACT_RECORD_CREATED", user: "rashad.z@cervision.az", resource: "Contact: Aydan Mammadova", ip: "192.168.1.10", severity: "LOW", timestamp: "2026-08-15 11:20:15", status: "SUCCESS" },
  { id: "aud_06", action: "CAMPAIGN_SNAPSHOT_CREATED", user: "rashad.z@cervision.az", resource: "Campaign: 2X Team Q3", ip: "192.168.1.10", severity: "INFO", timestamp: "2026-08-15 09:00:00", status: "SUCCESS" },
  { id: "aud_07", action: "PROMPT_INJECTION_DETECTED", user: "anonymous_session", resource: "Gateway: AIControlLayer", ip: "45.12.89.201", severity: "HIGH", timestamp: "2026-08-15 08:14:22", status: "BLOCKED" },
];

export default function AuditLogsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filtered = auditLogs.filter(log => {
    const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.resource.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || log.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <FileCheck2 className="w-8 h-8 text-brand" />
            Audit Logs
          </h1>
          <p className="text-text-secondary mt-1">
            Immutable system logs tracking every user action, AI tool execution, and security event.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-white hover:bg-white/10 transition-colors">
            Export CSV
          </button>
          <button className="px-4 py-2 rounded-xl bg-brand text-black text-xs font-bold hover:bg-brand-light transition-colors">
            Live Stream (Active)
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <FadeIn>
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by action, user, resource..." 
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-text-muted focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all"
            />
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            {["ALL", "SUCCESS", "BLOCKED", "FAILED"].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  statusFilter === st ? "bg-white text-black" : "bg-white/5 border border-white/10 text-text-secondary hover:text-white"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </FadeIn>

      {/* Logs Table */}
      <FadeIn delay={0.1}>
        <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono">
              <thead>
                <tr className="border-b border-white/5 text-text-muted uppercase text-[10px] tracking-wider bg-white/[0.02]">
                  <th className="text-left py-3.5 px-6 font-semibold">Timestamp</th>
                  <th className="text-left py-3.5 px-6 font-semibold">Action</th>
                  <th className="text-left py-3.5 px-6 font-semibold">Actor / User</th>
                  <th className="text-left py-3.5 px-6 font-semibold">Resource Details</th>
                  <th className="text-center py-3.5 px-6 font-semibold">Severity</th>
                  <th className="text-center py-3.5 px-6 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map((entry) => (
                  <tr key={entry.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="py-4 px-6 text-text-muted whitespace-nowrap">{entry.timestamp}</td>
                    <td className="py-4 px-6 font-bold text-white group-hover:text-brand transition-colors whitespace-nowrap">
                      {entry.action}
                    </td>
                    <td className="py-4 px-6 text-text-secondary">{entry.user}</td>
                    <td className="py-4 px-6 text-text-secondary font-sans text-xs">{entry.resource}</td>
                    <td className="py-4 px-6 text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        entry.severity === "CRITICAL" ? "bg-red-500/20 text-red-400 border border-red-500/30" :
                        entry.severity === "HIGH" ? "bg-orange-500/20 text-orange-400" :
                        entry.severity === "MEDIUM" ? "bg-amber-500/20 text-amber-400" : "bg-blue-500/20 text-blue-400"
                      }`}>
                        {entry.severity}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${
                        entry.status === "SUCCESS" ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
                      }`}>
                        {entry.status === "SUCCESS" ? <CheckCircle className="w-3 h-3" /> : <ShieldAlert className="w-3 h-3" />}
                        {entry.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
