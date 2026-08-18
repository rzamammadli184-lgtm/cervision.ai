"use client";

import { useState } from "react";
import { 
  TrendingUp, 
  AlertTriangle, 
  BrainCircuit, 
  Target, 
  Lightbulb, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  ShieldCheck
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { activeAnomalies, activeForecasts } from "@/lib/predictive-engine";

export default function DecisionSupportPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <BrainCircuit className="w-8 h-8 text-brand" />
            Predictive Intelligence & Decision Support
          </h1>
          <p className="text-text-secondary mt-1">
            Statistical anomaly detection, 2X campaign promotion projections, and evidence-grounded decision recommendations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold font-mono">
            Forecast Engine: ACTIVE
          </span>
        </div>
      </div>

      {/* 2X Campaign Predictive Projections */}
      <FadeIn>
        <div className="glass-panel p-6 rounded-2xl border border-brand/30 bg-brand/[0.02] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-brand font-bold text-sm">
              <Target className="w-5 h-5" />
              <span>2X Team Campaign Q3 — Statistical Trajectory</span>
            </div>
            <span className="text-xs font-mono font-bold bg-brand/10 text-brand px-3 py-1 rounded-full border border-brand/20">
              Model Confidence: 92.4%
            </span>
          </div>

          <p className="text-sm font-semibold text-white">
            Projected 4 additional Companions will reach 60 points before campaign deadline (Promotions: 5 total, 62.5% promotion rate).
          </p>

          <div className="grid md:grid-cols-3 gap-4 pt-2 text-xs">
            <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
              <span className="text-[10px] text-text-muted uppercase tracking-wider block">Top Candidate:</span>
              <strong className="text-white block">Elvin Huseynli (57/60)</strong>
              <span className="text-emerald-400 text-[10px]">ETA: &lt; 24 hours to Ambassador</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
              <span className="text-[10px] text-text-muted uppercase tracking-wider block">Second Velocity Leader:</span>
              <strong className="text-white block">Nadir Karimli (41/60)</strong>
              <span className="text-blue-400 text-[10px]">ETA: ~10 days (1.8 pts/day)</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
              <span className="text-[10px] text-text-muted uppercase tracking-wider block">Recommended Human Action:</span>
              <strong className="text-amber-400 block">Coach Gunel R. (30/60)</strong>
              <span className="text-text-muted text-[10px]">Unlocks +12.5% promotion uplift</span>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Detected Statistical Anomalies */}
      <FadeIn delay={0.1}>
        <div className="space-y-4">
          <h3 className="font-bold text-base text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            Detected Operational Anomalies ({activeAnomalies.length})
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {activeAnomalies.map((anom) => (
              <div key={anom.anomalyId} className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-[10px] text-text-muted">{anom.anomalyId}</span>
                    <h4 className="font-bold text-white text-sm mt-0.5">{anom.metricName}</h4>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    Deviation: {anom.deviationPercentage}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs font-mono p-3 bg-white/[0.02] rounded-xl border border-white/5">
                  <div>
                    <span className="text-[10px] text-text-muted block">Baseline:</span>
                    <span className="text-white">{anom.baselineValue}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-text-muted block">Observed:</span>
                    <span className="text-brand font-bold">{anom.observedValue}</span>
                  </div>
                </div>

                <div className="text-xs text-text-secondary pt-2 border-t border-white/5">
                  <strong className="text-white block mb-1">Recommended Investigation:</strong>
                  {anom.recommendedAction}
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
