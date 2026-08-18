"use client";

import Link from "next/link";
import { Target, Globe, Zap, Users, Brain, Rocket, ArrowRight, CheckCircle2 } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const team = [
  { name: "Rashad Z.", role: "Founder & CEO", initials: "RZ", color: "from-brand to-orange-500" },
  { name: "Aydin M.", role: "Head of AI Research", initials: "AM", color: "from-blue-500 to-purple-500" },
  { name: "Leyla A.", role: "Lead Product Designer", initials: "LA", color: "from-pink-500 to-rose-500" },
  { name: "Nadir H.", role: "VP of Engineering", initials: "NH", color: "from-emerald-500 to-teal-500" },
];

const timeline = [
  { year: "2020", title: "The Inception", desc: "Started as a boutique AI consultancy in Baku, helping local enterprises automate workflows." },
  { year: "2022", title: "Cervision Labs Launch", desc: "Opened our internal R&D division focusing on LLMs and generative AI for the Azerbaijani language." },
  { year: "2024", title: "Venture Studio Model", desc: "Pivoted to a venture builder, incubating our own AI products and spinning them off as startups." },
  { year: "2026", title: "Global Expansion", desc: "Opened offices in Amsterdam and Dubai, scaling our ecosystem to the global stage." },
];

export default function AboutPage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <div className="flex flex-col overflow-hidden pb-32">
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative min-h-[70vh] flex items-center px-4 sm:px-6 lg:px-8 pt-20">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.15] mix-blend-overlay pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand/10 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto w-full text-center relative z-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
              <span className="text-sm font-medium text-text-secondary">Building the Impossible</span>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.1}>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
              The Cervision <br />
              <span className="text-gradient">Story</span>
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <p className="text-lg sm:text-xl md:text-2xl text-text-secondary leading-relaxed max-w-3xl mx-auto">
              We are an elite collective of engineers, designers, and founders. We don't just write code; we engineer ecosystems, incubate startups, and shape the future of AI.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════ MISSION & VISION ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Mission */}
          <FadeIn direction="right" delay={0.1}>
            <div className="glass-panel p-10 sm:p-14 rounded-[2rem] relative overflow-hidden h-full group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand/10 blur-[80px] rounded-full group-hover:bg-brand/20 transition-all duration-700" />
              
              <div className="w-16 h-16 rounded-2xl bg-brand/10 border border-brand/20 flex items-center justify-center mb-8">
                <Target className="w-8 h-8 text-brand" />
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-text-secondary leading-relaxed mb-8">
                To empower visionaries and enterprises by co-creating category-defining AI products and digital experiences that accelerate human progress.
              </p>
              
              <ul className="space-y-4">
                {["Build category-defining products", "Automate the mundane with AI", "Empower ambitious founders"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-text-primary font-medium">
                    <CheckCircle2 className="w-5 h-5 text-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
          
          {/* Vision */}
          <FadeIn direction="left" delay={0.2}>
            <div className="glass-panel p-10 sm:p-14 rounded-[2rem] relative overflow-hidden h-full group">
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 blur-[80px] rounded-full group-hover:bg-blue-500/20 transition-all duration-700" />
              
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-8">
                <Globe className="w-8 h-8 text-blue-400" />
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">Our Vision</h2>
              <p className="text-lg text-text-secondary leading-relaxed mb-8">
                To establish Azerbaijan as a global nexus for AI innovation and startup venturing, fostering an ecosystem where world-class talent and capital converge.
              </p>
              
              <ul className="space-y-4">
                {["Global tech hub in Baku", "World-class engineering talent", "Bridging capital and innovation"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-text-primary font-medium">
                    <CheckCircle2 className="w-5 h-5 text-blue-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════ TIMELINE ═══════════ */}
      <section className="border-y border-border bg-bg-secondary/30 py-24 sm:py-32 relative overflow-hidden" ref={containerRef}>
        <motion.div style={{ y }} className="absolute top-0 right-10 text-[20rem] font-bold text-white/[0.02] select-none pointer-events-none leading-none">
          HISTORY
        </motion.div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn>
            <div className="text-center mb-20">
              <span className="text-brand text-sm font-bold uppercase tracking-widest">Our Journey</span>
              <h2 className="text-4xl sm:text-5xl font-bold mt-4">How It Started</h2>
            </div>
          </FadeIn>

          <div className="relative border-l-2 border-border ml-4 md:ml-0 md:left-1/2 md:-translate-x-1/2 space-y-16">
            {timeline.map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className={`relative flex flex-col md:flex-row items-start ${i % 2 === 0 ? 'md:flex-row-reverse' : ''} group`}>
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-[-9px] md:left-1/2 md:-ml-[9px] w-4 h-4 rounded-full bg-bg-secondary border-2 border-brand group-hover:bg-brand transition-colors duration-300 z-10 shadow-[0_0_10px_rgba(255,176,32,0.5)]" />
                  
                  {/* Content */}
                  <div className={`pl-8 md:pl-0 w-full md:w-1/2 ${i % 2 === 0 ? 'md:pl-12' : 'md:pr-12 md:text-right'}`}>
                    <div className="glass-panel p-6 sm:p-8 rounded-2xl group-hover:border-brand/30 transition-colors duration-300 relative overflow-hidden">
                      <div className={`absolute top-0 ${i % 2 === 0 ? 'left-0' : 'right-0'} w-1 h-full bg-brand opacity-0 group-hover:opacity-100 transition-opacity`} />
                      <span className="text-brand font-bold text-xl mb-2 block">{item.year}</span>
                      <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                      <p className="text-text-secondary leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CORE VALUES ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <FadeIn>
          <div className="mb-16 sm:mb-20 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-brand text-sm font-bold uppercase tracking-widest">DNA</span>
              <h2 className="text-4xl sm:text-5xl font-bold mt-4">Core Values</h2>
            </div>
            <p className="text-text-secondary text-lg max-w-md text-center sm:text-right">
              The non-negotiable principles that drive our innovation engine and shape our culture.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Zap, title: "Radical Innovation", desc: "We challenge the status quo to build what's next. Safe is risky." },
            { icon: Target, title: "Design Excellence", desc: "Every pixel, API, and algorithm is crafted with obsessive precision." },
            { icon: Users, title: "Collective Genius", desc: "We win as an ecosystem, uniting diverse talents and perspectives." },
            { icon: Rocket, title: "Relentless Execution", desc: "Ideas are cheap. We focus on flawless, high-velocity delivery." },
          ].map((val, i) => (
            <StaggerItem key={i}>
              <motion.div whileHover={{ y: -5 }} className="p-8 rounded-[2rem] glass-panel-hover h-full flex flex-col items-start border border-white/5 bg-white/[0.02]">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 shadow-inner">
                  <val.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{val.title}</h3>
                <p className="text-text-secondary leading-relaxed">{val.desc}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* ═══════════ THE TEAM ═══════════ */}
      <section className="border-t border-border bg-bg-secondary/50 py-24 sm:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16 sm:mb-20">
              <span className="text-brand text-sm font-bold uppercase tracking-widest">Leadership</span>
              <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-6">Meet The Makers</h2>
              <p className="text-text-secondary text-lg max-w-2xl mx-auto">
                Built by founders, for founders. Our leadership team brings decades of combined experience in AI, design, and scaling startups.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {team.map((member, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ scale: 1.02 }} className="group cursor-pointer">
                  <div className="glass-panel p-2 rounded-3xl mb-4 relative overflow-hidden aspect-square flex items-center justify-center">
                    <div className={`absolute inset-0 bg-gradient-to-br ${member.color} opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
                    <div className="w-24 h-24 rounded-full bg-bg-primary flex items-center justify-center text-3xl font-bold shadow-2xl relative z-10 border border-white/10 group-hover:scale-110 transition-transform duration-500">
                      {member.initials}
                    </div>
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-bold">{member.name}</h3>
                    <p className="text-brand text-sm font-medium">{member.role}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
          
          <FadeIn delay={0.4} className="mt-16 text-center">
             <Link href="/careers" className="inline-flex items-center gap-2 text-text-secondary hover:text-brand transition-colors font-semibold">
               Join the team <ArrowRight className="w-4 h-4" />
             </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
