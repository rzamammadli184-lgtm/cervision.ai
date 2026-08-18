"use client";

import { useState } from "react";
import { 
  CreditCard, 
  Zap, 
  Check, 
  ArrowUpRight, 
  ShieldCheck, 
  TrendingUp, 
  AlertCircle,
  FileText,
  DollarSign
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { planCatalog } from "@/lib/billing-engine";

export default function BillingEconomicsPage() {
  const [currentTier, setCurrentTier] = useState<string>("ENTERPRISE");

  const currentPlan = planCatalog[currentTier] || planCatalog.ENTERPRISE;
  const usedTokens = 8420000;
  const tokenPct = Math.round((usedTokens / currentPlan.monthlyTokens) * 100);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <CreditCard className="w-8 h-8 text-brand" />
            Billing & AI Economics
          </h1>
          <p className="text-text-secondary mt-1">
            Manage organization plan entitlements, token quotas, and AI operational cost meters.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3.5 py-1.5 rounded-xl bg-brand/10 border border-brand/20 text-brand text-xs font-bold font-mono">
            Active Plan: {currentPlan.name} (${currentPlan.monthlyPriceUsd}/mo)
          </span>
        </div>
      </div>

      {/* Usage Meter Cards */}
      <FadeIn>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-2">
            <p className="text-xs text-text-muted font-medium uppercase tracking-wider">Token Consumption</p>
            <p className="text-3xl font-bold text-white">8.42M <span className="text-xs text-text-muted font-normal">/ 25M</span></p>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-brand rounded-full" style={{ width: `${tokenPct}%` }} />
            </div>
            <span className="text-[10px] text-text-secondary block">{tokenPct}% of monthly quota used</span>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-white/5">
            <p className="text-xs text-text-muted font-medium uppercase tracking-wider">Estimated AI Cost</p>
            <p className="text-3xl font-bold text-emerald-400 mt-2">$47.20</p>
            <span className="text-[10px] text-text-muted">Calculated via Provider Cost Engine</span>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-white/5">
            <p className="text-xs text-text-muted font-medium uppercase tracking-wider">Active Agents</p>
            <p className="text-3xl font-bold text-white mt-2">4 <span className="text-xs text-text-muted font-normal">/ {currentPlan.maxAgents}</span></p>
            <span className="text-[10px] text-emerald-400 font-medium">Within plan allowance</span>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-white/5">
            <p className="text-xs text-text-muted font-medium uppercase tracking-wider">Billing Status</p>
            <p className="text-lg font-bold text-emerald-400 mt-2">PAID · AUTO-RENEW</p>
            <span className="text-[10px] text-text-muted">Next cycle: Sep 1, 2026</span>
          </div>
        </div>
      </FadeIn>

      {/* Plan Entitlements Catalog */}
      <FadeIn delay={0.1}>
        <div className="space-y-4">
          <h2 className="text-lg font-bold">Subscription Plans & Entitlements</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {Object.values(planCatalog).map((plan) => {
              const isSelected = plan.tier === currentTier;
              return (
                <div 
                  key={plan.tier}
                  className={`glass-panel p-6 rounded-2xl border flex flex-col justify-between transition-all ${
                    isSelected ? "border-brand/40 bg-brand/[0.02] shadow-[0_0_25px_rgba(255,107,0,0.15)]" : "border-white/5"
                  }`}
                >
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-bold text-base text-white">{plan.name}</h3>
                      <div className="flex items-baseline gap-1 mt-2">
                        <span className="text-3xl font-bold">${plan.monthlyPriceUsd}</span>
                        <span className="text-xs text-text-muted">/ month</span>
                      </div>
                    </div>

                    <ul className="space-y-2.5 text-xs text-text-secondary pt-4 border-t border-white/5">
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-brand shrink-0" />
                        <span><strong>{(plan.monthlyTokens / 1_000_000).toFixed(1)}M</strong> tokens / month</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-brand shrink-0" />
                        <span>Up to <strong>{plan.maxUsers}</strong> team members</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-brand shrink-0" />
                        <span>Up to <strong>{plan.maxAgents}</strong> AI Agents</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-brand shrink-0" />
                        <span>Models: <code className="text-white text-[10px]">{plan.allowedModels.join(', ')}</code></span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-6">
                    <button
                      onClick={() => setCurrentTier(plan.tier)}
                      className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all ${
                        isSelected 
                          ? "bg-white/10 text-white border border-white/20 cursor-default" 
                          : "bg-brand text-black hover:bg-brand-light"
                      }`}
                    >
                      {isSelected ? "Current Active Plan" : "Switch Plan"}
                    </button>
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
