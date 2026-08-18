"use client";

import { useState } from "react";
import { 
  Building2, 
  ShieldCheck, 
  Users, 
  Lock, 
  Layers, 
  Check, 
  Sliders, 
  KeyRound, 
  FileCheck2,
  AlertTriangle
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { defaultGovernancePolicies, DataClassification } from "@/lib/governance-engine";

export default function GovernanceDashboardPage() {
  const [policies, setPolicies] = useState(defaultGovernancePolicies);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Building2 className="w-8 h-8 text-brand" />
            Enterprise Governance & Policy Engine
          </h1>
          <p className="text-text-secondary mt-1">
            Configure hierarchical organization permissions, SSO identity providers, and 4-tier data classification gates.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold font-mono">
            SSO / SCIM: Ready (Okta / Entra)
          </span>
        </div>
      </div>

      {/* Organization Departments Hierarchy */}
      <FadeIn>
        <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4">
          <h3 className="font-bold text-base text-white">Hierarchical Structure — Cervision Global HQ</h3>
          <div className="grid md:grid-cols-3 gap-4 text-xs">
            {[
              { dept: "Engineering & DeepTech", teams: ["AI Core Pod", "Venture Studio Labs"], head: "Rashad Zamanov", members: 12 },
              { dept: "Product & Operations", teams: ["CRM Strategy", "Campaign Ops"], head: "Leyla Aliyeva", members: 8 },
              { dept: "Security & Governance", teams: ["Zero-Trust Audit Pod"], head: "Security Lead", members: 4 },
            ].map((d, i) => (
              <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
                <div className="flex items-center justify-between font-bold text-white">
                  <span>{d.dept}</span>
                  <span className="text-brand font-mono">{d.members} members</span>
                </div>
                <p className="text-text-muted">Lead: <span className="text-text-secondary">{d.head}</span></p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {d.teams.map((t, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-text-secondary">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>

      {/* 4-Tier Data Classification Governance Grid */}
      <FadeIn delay={0.1}>
        <div className="space-y-4">
          <h3 className="font-bold text-base text-white">Data Classification & AI Boundary Policies</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(Object.keys(policies) as DataClassification[]).map((tier) => {
              const p = policies[tier];
              const badgeColors = {
                PUBLIC: "border-emerald-500/30 text-emerald-400 bg-emerald-500/5",
                INTERNAL: "border-blue-500/30 text-blue-400 bg-blue-500/5",
                CONFIDENTIAL: "border-amber-500/30 text-amber-400 bg-amber-500/5",
                RESTRICTED: "border-red-500/30 text-red-400 bg-red-500/5",
              }[tier];

              return (
                <div key={tier} className={`glass-panel p-5 rounded-2xl border ${badgeColors} space-y-4 flex flex-col justify-between`}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-xs">{tier}</span>
                      <span className="text-[10px] text-text-muted">Retention: {p.retentionDays}d</span>
                    </div>

                    <div className="space-y-2 text-xs text-text-secondary">
                      <div className="flex items-center justify-between">
                        <span>RAG Vector Search:</span>
                        <span className={`font-bold text-[10px] ${p.ragIndexingAllowed ? "text-emerald-400" : "text-red-400"}`}>
                          {p.ragIndexingAllowed ? "PERMITTED" : "BLOCKED"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>External AI Models:</span>
                        <span className={`font-bold text-[10px] ${p.externalAiModelAllowed ? "text-emerald-400" : "text-red-400"}`}>
                          {p.externalAiModelAllowed ? "PERMITTED" : "RESTRICTED"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Data Export:</span>
                        <span className={`font-bold text-[10px] ${p.exportAllowed ? "text-emerald-400" : "text-red-400"}`}>
                          {p.exportAllowed ? "ALLOWED" : "DENIED"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/5 text-[10px] text-text-muted">
                    <span>Authorized Roles: </span>
                    <span className="text-white font-mono">{p.allowedRoles.join(', ')}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
