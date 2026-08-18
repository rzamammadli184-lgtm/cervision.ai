"use client";

import { useState } from "react";
import { 
  Target, 
  Award, 
  TrendingUp, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  AlertCircle,
  Play,
  RotateCcw
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { motion, AnimatePresence } from "framer-motion";

interface Participant {
  id: string;
  name: string;
  avatar: string;
  startScore: number;
  currentScore: number;
  targetScore: number;
  status: "COMPANION" | "AMBASSADOR";
  isEligible: boolean;
  qualifiedAt?: string;
}

const initialParticipants: Participant[] = [
  { id: "p1", name: "Elvin Huseynli", avatar: "EH", startScore: 20, currentScore: 57, targetScore: 60, status: "COMPANION", isEligible: true },
  { id: "p2", name: "Leyla Aliyeva", avatar: "LA", startScore: 15, currentScore: 60, targetScore: 60, status: "AMBASSADOR", isEligible: true, qualifiedAt: "2026-08-15 14:49" },
  { id: "p3", name: "Nadir Karimli", avatar: "NK", startScore: 28, currentScore: 41, targetScore: 60, status: "COMPANION", isEligible: true },
  { id: "p4", name: "Gunel Rustamova", avatar: "GR", startScore: 22, currentScore: 30, targetScore: 60, status: "COMPANION", isEligible: true },
  { id: "p5", name: "Tural Mammadov", avatar: "TM", startScore: 35, currentScore: 48, targetScore: 60, status: "COMPANION", isEligible: false },
];

export default function CampaignsPage() {
  const [participants, setParticipants] = useState<Participant[]>(initialParticipants);
  const [lastPromotion, setLastPromotion] = useState<string | null>(null);

  const handleAddPoints = (id: string, points: number) => {
    setParticipants(prev => prev.map(p => {
      if (p.id !== id) return p;
      if (!p.isEligible) return p;

      const newScore = Math.min(p.currentScore + points, 60);
      const isPromoted = newScore >= 60 && p.status === "COMPANION";

      if (isPromoted) {
        setLastPromotion(p.name);
      }

      return {
        ...p,
        currentScore: newScore,
        status: newScore >= 60 ? "AMBASSADOR" : p.status,
        qualifiedAt: newScore >= 60 ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : p.qualifiedAt
      };
    }));
  };

  const resetDemo = () => {
    setParticipants(initialParticipants);
    setLastPromotion(null);
  };

  const eligibleCount = participants.filter(p => p.isEligible).length;
  const promotedCount = participants.filter(p => p.isEligible && p.status === "AMBASSADOR").length;
  const promotionRate = ((promotedCount / eligibleCount) * 100).toFixed(1);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Target className="w-8 h-8 text-brand" />
            2X Team Campaign Management
          </h1>
          <p className="text-text-secondary mt-1">
            Real-time promotion tracking: eligible Companions (start &lt; 30) upgrade to Ambassador upon reaching 60 points.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={resetDemo}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-semibold text-text-secondary hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset State
          </button>
        </div>
      </div>

      {/* Promotion Alert Celebration */}
      <AnimatePresence>
        {lastPromotion && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-5 rounded-2xl bg-gradient-to-r from-brand/20 via-brand/10 to-transparent border border-brand/40 flex items-center justify-between shadow-[0_0_30px_rgba(255,107,0,0.2)]"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand text-black flex items-center justify-center font-bold">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">🎉 Rank Promotion Executed!</h4>
                <p className="text-xs text-text-secondary mt-0.5">
                  <strong className="text-brand">{lastPromotion}</strong> reached 60/60 points and has been promoted from <span className="font-mono font-bold">COMPANION</span> to <span className="font-mono font-bold text-brand">AMBASSADOR</span>.
                  Total team count remains strictly unchanged.
                </p>
              </div>
            </div>
            <button 
              onClick={() => setLastPromotion(null)}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white"
            >
              Dismiss
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* KPI Metrics */}
      <FadeIn>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-panel p-5 rounded-2xl border border-white/5">
            <p className="text-xs text-text-muted font-medium uppercase tracking-wider">Eligible Companions</p>
            <p className="text-3xl font-bold text-white mt-2">{eligibleCount}</p>
            <span className="text-[10px] text-text-muted">Start score &lt; 30 locked snapshot</span>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-white/5">
            <p className="text-xs text-text-muted font-medium uppercase tracking-wider">Members Promoted</p>
            <p className="text-3xl font-bold text-brand mt-2">{promotedCount}</p>
            <span className="text-[10px] text-brand font-medium">Rank updated to Ambassador</span>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-white/5">
            <p className="text-xs text-text-muted font-medium uppercase tracking-wider">Promotion Rate</p>
            <p className="text-3xl font-bold text-white mt-2">{promotionRate}%</p>
            <span className="text-[10px] text-emerald-400 font-medium">Formula: Promoted / Eligible</span>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-white/5">
            <p className="text-xs text-text-muted font-medium uppercase tracking-wider">Target Objective</p>
            <p className="text-3xl font-bold text-blue-400 mt-2">60 pts</p>
            <span className="text-[10px] text-text-muted">Universal qualification goal</span>
          </div>
        </div>
      </FadeIn>

      {/* Live Campaign Participants Ledger */}
      <FadeIn delay={0.1}>
        <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden shadow-xl">
          <div className="p-5 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white/[0.02]">
            <div>
              <h3 className="font-bold text-sm text-white">Live Campaign Ledger & Simulation</h3>
              <p className="text-xs text-text-muted">Click '+3 Pts' or '+10 Pts' to test real-time qualification and promotion logic.</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider self-start sm:self-auto">
              Campaign: ACTIVE
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-white/5 text-text-muted uppercase text-[10px] tracking-wider bg-white/[0.01]">
                  <th className="text-left py-4 px-6 font-semibold">Team Member</th>
                  <th className="text-center py-4 px-4 font-semibold">Start Score</th>
                  <th className="text-left py-4 px-6 font-semibold">Progress to 60</th>
                  <th className="text-center py-4 px-4 font-semibold">Current Rank</th>
                  <th className="text-center py-4 px-4 font-semibold">Eligibility</th>
                  <th className="text-right py-4 px-6 font-semibold">Simulate Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {participants.map((p) => {
                  const pct = Math.round((p.currentScore / p.targetScore) * 100);
                  const isAmbassador = p.status === "AMBASSADOR";

                  return (
                    <tr key={p.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-white/10 text-white font-bold text-xs flex items-center justify-center shrink-0">
                            {p.avatar}
                          </div>
                          <div>
                            <span className="font-bold text-white text-sm block">{p.name}</span>
                            {p.qualifiedAt && (
                              <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-mono">
                                <CheckCircle2 className="w-3 h-3" /> Qualified at {p.qualifiedAt}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4 text-center font-mono font-medium text-text-secondary">
                        {p.startScore} pts
                      </td>

                      <td className="py-4 px-6 min-w-[200px]">
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[11px] font-mono">
                            <span className={isAmbassador ? "text-brand font-bold" : "text-white"}>{p.currentScore} / {p.targetScore}</span>
                            <span className="text-text-muted">{pct}%</span>
                          </div>
                          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                              animate={{ width: `${pct}%` }}
                              transition={{ duration: 0.5 }}
                              className={`h-full rounded-full ${
                                isAmbassador ? "bg-brand" :
                                !p.isEligible ? "bg-slate-600" :
                                pct >= 90 ? "bg-emerald-400" : "bg-blue-500"
                              }`}
                            />
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4 text-center">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase ${
                          isAmbassador ? "bg-brand text-black font-extrabold shadow-[0_0_15px_rgba(255,107,0,0.3)]" : "bg-white/5 text-text-secondary border border-white/10"
                        }`}>
                          {p.status}
                        </span>
                      </td>

                      <td className="py-4 px-4 text-center">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                          p.isEligible ? "text-emerald-400 bg-emerald-500/10" : "text-text-muted bg-white/5"
                        }`}>
                          {p.isEligible ? "ELIGIBLE" : "LOCKED OUT (Start >= 30)"}
                        </span>
                      </td>

                      <td className="py-4 px-6 text-right">
                        {p.isEligible && !isAmbassador ? (
                          <div className="flex items-center justify-end gap-1.5">
                            <button 
                              onClick={() => handleAddPoints(p.id, 3)}
                              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white font-mono text-[11px] transition-colors border border-white/10 hover:border-brand/40"
                            >
                              +3 pts
                            </button>
                            <button 
                              onClick={() => handleAddPoints(p.id, 10)}
                              className="px-2.5 py-1 rounded-lg bg-brand/10 hover:bg-brand text-brand hover:text-black font-mono font-bold text-[11px] transition-colors border border-brand/30"
                            >
                              +10 pts
                            </button>
                          </div>
                        ) : isAmbassador ? (
                          <span className="text-brand font-bold text-xs flex items-center justify-end gap-1">
                            <Award className="w-3.5 h-3.5" /> Promoted
                          </span>
                        ) : (
                          <span className="text-text-muted text-[10px]">Ineligible</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </FadeIn>

      {/* Strict Compliance Box */}
      <FadeIn delay={0.2}>
        <div className="glass-panel p-6 rounded-2xl border border-white/5 bg-blue-500/5 space-y-2">
          <h4 className="font-bold text-sm text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-blue-400" />
            Strict Business Rules Enforced by Backend Engine:
          </h4>
          <ul className="text-xs text-text-secondary space-y-1.5 list-disc list-inside">
            <li><strong>No new users created:</strong> Promotions only mutate the member's <code className="text-brand">status</code> attribute.</li>
            <li><strong>Snapshot lock:</strong> Users with initial baseline score &ge; 30 are marked ineligible and cannot be retroactively added.</li>
            <li><strong>Single Promotion Constraint:</strong> A unique composite key <code className="text-brand">(campaignId, userId)</code> in database guarantees no double promotions.</li>
          </ul>
        </div>
      </FadeIn>
    </div>
  );
}
