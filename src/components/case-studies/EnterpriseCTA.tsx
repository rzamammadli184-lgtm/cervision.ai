"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, MessageSquare } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";

export function EnterpriseCTA() {
  return (
    <FadeIn>
      <div className="relative rounded-[2.5rem] overflow-hidden glass-panel border border-brand/40 bg-gradient-to-b from-brand/10 via-black to-black p-8 sm:p-14 text-center space-y-6 shadow-[0_0_60px_rgba(255,107,0,0.15)]">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand/20 border border-brand/30 text-brand text-xs font-bold font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>COLLABORATION & PARTNERSHIPS</span>
        </div>

        <div className="max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Have a complex problem worth engineering?
          </h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            Tell us what operational bottlenecks or AI challenges you're trying to solve. We'll help map the product, data, and model architecture required to achieve measurable outcomes.
          </p>
        </div>

        <div className="pt-2 flex items-center justify-center gap-4 flex-wrap">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-brand text-black font-bold text-sm hover:bg-brand-light transition-all shadow-[0_0_30px_rgba(255,107,0,0.4)]"
          >
            <MessageSquare className="w-4 h-4" /> Start a Conversation
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-sm border border-white/10 transition-all"
          >
            Explore Platform Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </FadeIn>
  );
}
