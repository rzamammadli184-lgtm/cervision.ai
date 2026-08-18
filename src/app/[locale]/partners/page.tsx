"use client";

import Link from "next/link";
import { Handshake, Building2, Landmark, Laptop, ArrowRight, ShieldCheck, Zap, Globe } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { motion } from "framer-motion";

const categories = [
  { 
    icon: Building2, 
    title: "Corporate Partners", 
    desc: "Enterprise clients undergoing AI-driven digital transformation.",
    color: "from-blue-500 to-indigo-500" 
  },
  { 
    icon: Landmark, 
    title: "Universities", 
    desc: "Academic institutions collaborating on AI research and talent pipeline.",
    color: "from-emerald-500 to-teal-500"
  },
  { 
    icon: Handshake, 
    title: "Startup Ecosystem", 
    desc: "VCs, Angel Investors, and incubators co-investing in our ventures.",
    color: "from-brand to-orange-500"
  },
  { 
    icon: Laptop, 
    title: "Technology Providers", 
    desc: "Cloud providers and tech platforms powering our infrastructure.",
    color: "from-purple-500 to-pink-500"
  },
];

const partnersList = [
  "Microsoft", "Google Cloud", "AWS", "NVIDIA", "OpenAI", "Anthropic", "Vercel", "Supabase", "Stripe", "Figma"
];

export default function PartnersPage() {
  return (
    <div className="flex flex-col overflow-hidden pb-32">
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative min-h-[60vh] flex items-center px-4 sm:px-6 lg:px-8 pt-20 border-b border-border">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand/10 blur-[150px] rounded-[100%] pointer-events-none" />
        
        <div className="max-w-5xl mx-auto w-full text-center relative z-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8 backdrop-blur-md">
              <Globe className="w-4 h-4 text-brand" />
              <span className="text-sm font-bold text-brand uppercase tracking-wider">Global Network</span>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.1}>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
              Ecosystem <br />
              <span className="text-gradient">Partners</span>
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <p className="text-lg sm:text-xl md:text-2xl text-text-secondary leading-relaxed max-w-3xl mx-auto mb-10">
              We collaborate with global technology providers, enterprise clients, and top universities to scale our impact and accelerate AI adoption.
            </p>
          </FadeIn>
          
          <FadeIn delay={0.3}>
            <Link href="#inquiry" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand text-black font-bold hover:bg-brand-light transition-all duration-300 glow-brand">
              Become a Partner <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════ INFINITE MARQUEE (PARTNERS) ═══════════ */}
      <section className="py-12 border-b border-border bg-white/[0.02] overflow-hidden flex whitespace-nowrap">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity }}
          className="flex items-center gap-16 px-8"
        >
          {/* Double the list for seamless looping */}
          {[...partnersList, ...partnersList].map((partner, i) => (
            <div key={i} className="text-2xl sm:text-3xl font-bold text-text-muted/40 uppercase tracking-widest flex items-center gap-16">
              <span>{partner}</span>
              <div className="w-2 h-2 rounded-full bg-border" />
            </div>
          ))}
        </motion.div>
      </section>

      {/* ═══════════ PARTNERSHIP CATEGORIES ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 w-full">
        <FadeIn>
          <div className="text-center mb-16">
             <span className="text-brand text-sm font-bold uppercase tracking-widest">Collaboration</span>
             <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4">How We Partner</h2>
          </div>
        </FadeIn>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <StaggerItem key={i}>
              <motion.div 
                whileHover={{ y: -8 }} 
                className="glass-panel p-8 rounded-3xl h-full relative overflow-hidden group border border-white/5 hover:border-white/20 transition-all duration-500"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${cat.color} opacity-10 blur-[40px] rounded-full group-hover:opacity-20 transition-opacity`} />
                
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 relative z-10 shadow-inner group-hover:bg-white/10 transition-colors">
                  <cat.icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="text-xl font-bold mb-3 relative z-10">{cat.title}</h3>
                <p className="text-text-secondary leading-relaxed relative z-10">{cat.desc}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* ═══════════ BENEFITS ═══════════ */}
      <section className="border-y border-border bg-bg-secondary/30 py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div className="relative aspect-square sm:aspect-[4/3] rounded-[2rem] glass-panel border border-brand/20 p-8 flex flex-col justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-brand/20 blur-[100px] rounded-full pointer-events-none" />
                
                <div className="relative z-10 space-y-8">
                  <div className="flex items-center gap-6 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                    <ShieldCheck className="w-8 h-8 text-brand shrink-0" />
                    <div>
                      <div className="font-bold text-white mb-1">Enterprise Grade</div>
                      <div className="text-sm text-text-secondary">Bank-level security and SLA guarantees.</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md ml-8">
                    <Zap className="w-8 h-8 text-blue-400 shrink-0" />
                    <div>
                      <div className="font-bold text-white mb-1">High Velocity</div>
                      <div className="text-sm text-text-secondary">Rapid prototyping to production in weeks.</div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="left">
              <div>
                <span className="text-brand text-sm font-bold uppercase tracking-widest">Why Cervision</span>
                <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-6">Unfair Advantage</h2>
                <p className="text-lg text-text-secondary leading-relaxed mb-8">
                  Partnering with Cervision gives you direct access to Azerbaijan's top 1% of AI and engineering talent. We don't act as an agency; we act as your elite external R&D and product team.
                </p>
                <ul className="space-y-4">
                  {["Co-investment opportunities in our spin-offs", "First access to our proprietary AI models", "Dedicated engineering pods for enterprise scaling"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-white font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ═══════════ INQUIRY CTA ═══════════ */}
      <section id="inquiry" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <FadeIn>
          <div className="glass-panel p-10 sm:p-16 rounded-[3rem] text-center relative overflow-hidden border border-brand/20">
            <div className="absolute inset-0 bg-gradient-to-t from-brand/10 to-transparent pointer-events-none" />
            
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Let's Build Together</h2>
              <p className="text-text-secondary text-lg mb-10 max-w-xl mx-auto">
                Whether you are an investor looking for high-growth startups or an enterprise seeking digital transformation.
              </p>
              
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-brand text-black font-bold hover:bg-brand-light transition-all duration-300 glow-brand">
                Submit Partnership Inquiry <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
