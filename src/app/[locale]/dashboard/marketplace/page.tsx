"use client";

import { useState } from "react";
import { 
  Sparkles, 
  ShoppingBag, 
  Wrench, 
  ShieldCheck, 
  Star, 
  Download, 
  Layers, 
  Filter, 
  CheckCircle2, 
  ArrowUpRight,
  Plus
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { registeredSkills, AISkillDefinition } from "@/lib/skills-engine";

export default function MarketplacePage() {
  const [selectedVisibility, setSelectedVisibility] = useState<string>("ALL");

  const filtered = registeredSkills.filter(s => {
    if (selectedVisibility === "ALL") return true;
    return s.visibility === selectedVisibility;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <ShoppingBag className="w-8 h-8 text-brand" />
            AI Skills & Capabilities Marketplace
          </h1>
          <p className="text-text-secondary mt-1">
            Discover, evaluate, and install verified AI Skills, Tools, and Workflows under strict tenant isolation.
          </p>
        </div>

        <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-brand text-black font-semibold hover:bg-brand-light transition-colors text-sm glow-brand shadow-[0_0_20px_rgba(255,107,0,0.3)]">
          <Plus className="w-4 h-4" /> Create Custom Skill
        </button>
      </div>

      {/* Filter Tabs */}
      <FadeIn>
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="w-4 h-4 text-text-muted mr-1" />
          {["ALL", "MARKETPLACE", "ENTERPRISE", "ORGANIZATION"].map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedVisibility(tab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedVisibility === tab ? "bg-white text-black" : "bg-white/5 text-text-secondary hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </FadeIn>

      {/* Skills Grid */}
      <StaggerContainer className="grid md:grid-cols-2 gap-6">
        {filtered.map((skill) => (
          <StaggerItem key={skill.skillId}>
            <div className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-brand/40 transition-all flex flex-col justify-between h-full space-y-6 group">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded bg-brand/10 text-brand text-[10px] font-bold font-mono">
                        {skill.category}
                      </span>
                      <span className="text-[10px] text-text-muted font-mono">{skill.version}</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">
                        {skill.publicationState}
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-white group-hover:text-brand transition-colors">
                      {skill.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1 text-xs font-mono font-bold text-emerald-400 bg-white/5 px-2.5 py-1 rounded-lg border border-white/10">
                    <Star className="w-3.5 h-3.5 fill-emerald-400" />
                    <span>{skill.evaluationScore}%</span>
                  </div>
                </div>

                <p className="text-xs text-text-secondary leading-relaxed">
                  {skill.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-white/5 text-xs">
                  <div className="flex items-center gap-2">
                    <Wrench className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span className="text-text-muted text-[11px]">Required Tools: </span>
                    <span className="text-text-secondary font-mono text-[10px]">{skill.allowedTools.join(', ')}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="text-text-muted text-[11px]">Classification: </span>
                    <span className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-bold text-white font-mono">{skill.securityClassification}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs text-text-muted font-mono">
                  {skill.pricingUsd === 0 ? "Free Enterprise Skill" : `$${skill.pricingUsd} / month`}
                </span>

                <button className="px-4 py-2 rounded-xl bg-white/5 hover:bg-brand hover:text-black text-white text-xs font-bold transition-all border border-white/10 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Installed & Active
                </button>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}
