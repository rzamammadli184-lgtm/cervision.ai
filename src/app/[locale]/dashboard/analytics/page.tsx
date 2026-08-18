"use client";

import { BarChart3, Zap, Target, ShieldAlert, TrendingUp } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { motion } from "framer-motion";

const aiUsageData = [
  { day: "Mon", requests: 1200 },
  { day: "Tue", requests: 1450 },
  { day: "Wed", requests: 980 },
  { day: "Thu", requests: 1680 },
  { day: "Fri", requests: 1340 },
  { day: "Sat", requests: 420 },
  { day: "Sun", requests: 310 },
];

const maxRequests = Math.max(...aiUsageData.map(d => d.requests));

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-text-secondary mt-1">Platform usage, AI observability, and campaign performance metrics.</p>
      </div>

      {/* AI Usage Chart */}
      <FadeIn>
        <div className="glass-panel p-6 rounded-2xl border border-white/5">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-lg font-bold">AI Requests — Last 7 Days</h2>
              <p className="text-sm text-text-muted mt-1">Total: 7,380 requests</p>
            </div>
            <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
              <TrendingUp className="w-4 h-4" /> +18.3% vs prior week
            </div>
          </div>

          {/* Bar Chart */}
          <div className="flex items-end justify-between gap-3 h-48">
            {aiUsageData.map((d, i) => {
              const heightPct = (d.requests / maxRequests) * 100;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs text-text-muted font-mono">{d.requests}</span>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${heightPct}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                    className="w-full bg-gradient-to-t from-brand/60 to-brand rounded-t-lg relative group cursor-pointer hover:from-brand/80 transition-all"
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-white text-black text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {d.requests} requests
                    </div>
                  </motion.div>
                  <span className="text-xs text-text-muted">{d.day}</span>
                </div>
              );
            })}
          </div>
        </div>
      </FadeIn>

      {/* Metrics Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <FadeIn delay={0.1}>
          <div className="glass-panel p-6 rounded-2xl border border-white/5">
            <h3 className="text-sm font-medium text-text-muted mb-4">Model Usage Distribution</h3>
            <div className="space-y-4">
              {[
                { model: "GPT-4o", pct: 68, color: "bg-brand" },
                { model: "GPT-4o-mini", pct: 24, color: "bg-blue-500" },
                { model: "Claude 3.5", pct: 8, color: "bg-purple-500" },
              ].map((m, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-white font-medium">{m.model}</span>
                    <span className="text-text-muted">{m.pct}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${m.pct}%` }}
                      transition={{ duration: 1, delay: 0.3 + i * 0.15 }}
                      className={`h-full rounded-full ${m.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="glass-panel p-6 rounded-2xl border border-white/5">
            <h3 className="text-sm font-medium text-text-muted mb-4">Token Consumption</h3>
            <div className="text-center py-6">
              <p className="text-4xl font-bold text-white">2.4M</p>
              <p className="text-sm text-text-muted mt-2">Total tokens this month</p>
              <div className="mt-4 flex items-center justify-center gap-6 text-sm">
                <div>
                  <p className="font-bold text-white">1.8M</p>
                  <p className="text-xs text-text-muted">Input</p>
                </div>
                <div className="h-6 w-px bg-white/10" />
                <div>
                  <p className="font-bold text-white">600K</p>
                  <p className="text-xs text-text-muted">Output</p>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="glass-panel p-6 rounded-2xl border border-white/5">
            <h3 className="text-sm font-medium text-text-muted mb-4">Cost Breakdown</h3>
            <div className="text-center py-6">
              <p className="text-4xl font-bold text-white">$47.20</p>
              <p className="text-sm text-text-muted mt-2">Estimated cost this month</p>
              <div className="mt-4 h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "47%" }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-brand"
                />
              </div>
              <p className="text-xs text-text-muted mt-2">47% of $100 monthly budget</p>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Campaign Performance */}
      <FadeIn delay={0.4}>
        <div className="glass-panel p-6 rounded-2xl border border-white/5">
          <h2 className="text-lg font-bold mb-6">Campaign Performance Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5 text-text-muted">
                  <th className="text-left py-3 px-4 font-medium text-xs uppercase tracking-wider">Campaign</th>
                  <th className="text-center py-3 px-4 font-medium text-xs uppercase tracking-wider">Eligible</th>
                  <th className="text-center py-3 px-4 font-medium text-xs uppercase tracking-wider">Promoted</th>
                  <th className="text-center py-3 px-4 font-medium text-xs uppercase tracking-wider">Rate</th>
                  <th className="text-center py-3 px-4 font-medium text-xs uppercase tracking-wider">Avg Progress</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "2X Team Q3 2026", eligible: 8, promoted: 1, rate: "12.5%", avgProgress: "48%" },
                  { name: "Growth Sprint Q2", eligible: 12, promoted: 5, rate: "41.7%", avgProgress: "72%" },
                ].map((c, i) => (
                  <tr key={i} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-4 font-medium text-white">{c.name}</td>
                    <td className="py-4 px-4 text-center text-text-secondary">{c.eligible}</td>
                    <td className="py-4 px-4 text-center text-brand font-bold">{c.promoted}</td>
                    <td className="py-4 px-4 text-center text-text-secondary">{c.rate}</td>
                    <td className="py-4 px-4 text-center text-text-secondary">{c.avgProgress}</td>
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
