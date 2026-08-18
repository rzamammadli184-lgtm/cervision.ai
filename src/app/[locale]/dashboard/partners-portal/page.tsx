"use client";

import { useState } from "react";
import { 
  Users2, 
  Handshake, 
  Building, 
  Lock, 
  FileText, 
  FolderKanban, 
  CheckCircle2, 
  Share2,
  ExternalLink,
  ShieldCheck
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { activeEcosystemRelationships } from "@/lib/ecosystem-engine";

export default function PartnersPortalPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Handshake className="w-8 h-8 text-brand" />
            Partner & Ecosystem Collaboration Hub
          </h1>
          <p className="text-text-secondary mt-1">
            Controlled B2B sharing: external partners and customers only access explicitly shared resources.
          </p>
        </div>

        <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-brand text-black font-semibold hover:bg-brand-light transition-colors text-sm shadow-[0_0_20px_rgba(255,107,0,0.3)]">
          <Share2 className="w-4 h-4" /> Invite Partner / Client
        </button>
      </div>

      {/* Sharing Scope Guarantees */}
      <FadeIn>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-white font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              PARTNER_SHARED
            </div>
            <p className="text-xs text-text-secondary">Assigned opportunities, joint case studies, and co-selling pipeline.</p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-white font-mono">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              CUSTOMER_SHARED
            </div>
            <p className="text-xs text-text-secondary">Customer-specific deliverables, SLAs, and AI support sessions.</p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-white font-mono">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              ORGANIZATION_PRIVATE
            </div>
            <p className="text-xs text-text-secondary">Strictly isolated internal data. Zero external access permitted.</p>
          </div>
        </div>
      </FadeIn>

      {/* Relationships Table */}
      <FadeIn delay={0.1}>
        <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden shadow-xl">
          <div className="p-5 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
            <h3 className="font-bold text-sm text-white">Active Ecosystem Relationships</h3>
            <span className="text-xs text-text-muted font-mono">Total: {activeEcosystemRelationships.length} Entities</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-white/5 text-text-muted uppercase text-[10px] tracking-wider bg-white/[0.01]">
                  <th className="text-left py-4 px-6 font-semibold">Entity Name</th>
                  <th className="text-left py-4 px-4 font-semibold">Ecosystem Role</th>
                  <th className="text-left py-4 px-4 font-semibold">Sharing Policy</th>
                  <th className="text-center py-4 px-4 font-semibold">Shared Deals</th>
                  <th className="text-center py-4 px-4 font-semibold">Shared Docs</th>
                  <th className="text-right py-4 px-6 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {activeEcosystemRelationships.map((rel) => (
                  <tr key={rel.relationshipId} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-6 font-bold text-white text-sm flex items-center gap-2">
                      <Building className="w-4 h-4 text-brand shrink-0" />
                      {rel.externalEntityName}
                    </td>
                    <td className="py-4 px-4 font-mono text-text-secondary">
                      <span className="px-2 py-0.5 rounded bg-white/5 text-white font-bold text-[10px]">
                        {rel.role}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-mono text-[11px] text-brand">
                      {rel.sharingScope}
                    </td>
                    <td className="py-4 px-4 text-center font-mono text-white font-semibold">
                      {rel.sharedOpportunitiesCount}
                    </td>
                    <td className="py-4 px-4 text-center font-mono text-white font-semibold">
                      {rel.sharedDocumentsCount}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">
                        <CheckCircle2 className="w-3 h-3" /> {rel.status}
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
