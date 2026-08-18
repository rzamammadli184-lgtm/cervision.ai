"use client";

import { useState } from "react";
import { FolderKanban, Plus, DollarSign, Clock, ArrowRight, User, MoreHorizontal } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

interface Deal {
  id: string;
  title: string;
  client: string;
  value: string;
  probability: string;
  owner: string;
  stage: "DISCOVERY" | "PROPOSAL" | "NEGOTIATION" | "CLOSED_WON";
}

const initialDeals: Deal[] = [
  { id: "d1", title: "Enterprise AI Diagnostics Pipeline", client: "National Medical Center", value: "$120,000", probability: "80%", owner: "Rashad Z.", stage: "NEGOTIATION" },
  { id: "d2", title: "Autonomous CRM Agent Suite", client: "Baku Retail Group", value: "$45,000", probability: "60%", owner: "Leyla A.", stage: "PROPOSAL" },
  { id: "d3", title: "FinTech Risk Underwriting Engine", client: "Caspian Capital Bank", value: "$280,000", probability: "95%", owner: "Rashad Z.", stage: "CLOSED_WON" },
  { id: "d4", title: "Cloud Migration & API Modernization", client: "AzLogistics LLC", value: "$60,000", probability: "40%", owner: "Nadir K.", stage: "DISCOVERY" },
];

const stages = [
  { id: "DISCOVERY", title: "Discovery", color: "border-blue-500/30 text-blue-400" },
  { id: "PROPOSAL", title: "Proposal Sent", color: "border-purple-500/30 text-purple-400" },
  { id: "NEGOTIATION", title: "Negotiation", color: "border-brand/30 text-brand" },
  { id: "CLOSED_WON", title: "Closed Won", color: "border-emerald-500/30 text-emerald-400" },
];

export default function OpportunitiesPage() {
  const [deals] = useState<Deal[]>(initialDeals);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <FolderKanban className="w-8 h-8 text-brand" />
            Opportunities Pipeline
          </h1>
          <p className="text-text-secondary mt-1">
            Track deals, contract values, and AI deployment milestones.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold">
            Pipeline Total: <strong className="text-brand font-mono text-sm ml-1">$505,000</strong>
          </div>
          <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-brand text-black font-semibold hover:bg-brand-light transition-colors text-sm shadow-md">
            <Plus className="w-4 h-4" /> New Opportunity
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stages.map((stage) => {
          const stageDeals = deals.filter(d => d.stage === stage.id);
          const stageTotal = stageDeals.reduce((acc, curr) => acc + parseInt(curr.value.replace(/[^0-9]/g, "")), 0);

          return (
            <div key={stage.id} className="flex flex-col gap-4">
              {/* Column Header */}
              <div className={`glass-panel p-4 rounded-xl border-t-2 ${stage.color} flex items-center justify-between bg-white/[0.02]`}>
                <div>
                  <h3 className="font-bold text-xs uppercase tracking-wider">{stage.title}</h3>
                  <span className="text-[10px] text-text-muted font-mono">${stageTotal.toLocaleString()} ({stageDeals.length})</span>
                </div>
                <span className="w-5 h-5 rounded-full bg-white/5 text-text-muted text-[10px] font-bold flex items-center justify-center">
                  {stageDeals.length}
                </span>
              </div>

              {/* Deal Cards */}
              <div className="space-y-3">
                {stageDeals.map((deal) => (
                  <div key={deal.id} className="glass-panel p-5 rounded-2xl border border-white/5 hover:border-white/20 transition-all cursor-pointer group space-y-3">
                    <div className="flex items-start justify-between">
                      <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">{deal.client}</span>
                      <button className="text-text-muted hover:text-white">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>

                    <h4 className="font-bold text-sm text-white group-hover:text-brand transition-colors leading-snug">
                      {deal.title}
                    </h4>

                    <div className="flex items-center justify-between pt-2 border-t border-white/5 text-xs">
                      <span className="font-mono font-bold text-brand">{deal.value}</span>
                      <span className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-text-muted">
                        Win: {deal.probability}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 pt-1 text-[11px] text-text-muted">
                      <User className="w-3.5 h-3.5" />
                      <span>{deal.owner}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
