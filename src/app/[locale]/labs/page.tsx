"use client";

import { FlaskConical, Code2, Rocket, Microchip, Cpu, Network, Lightbulb, ArrowRight } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { motion } from "framer-motion";

const experiments = [
  {
    icon: Network,
    title: "AZ-LLM Foundation Models",
    desc: "Training open-weight LLMs specifically optimized for Azerbaijani syntax, semantics, and cultural context.",
    status: "In Progress",
    progress: 75,
    color: "from-brand to-orange-500"
  },
  {
    icon: Cpu,
    title: "Autonomous Agents",
    desc: "Frameworks for creating multi-agent systems that can autonomously research, plan, and execute complex workflows.",
    status: "Beta",
    progress: 90,
    color: "from-blue-500 to-purple-500"
  },
  {
    icon: Code2,
    title: "AI-First Code Generation",
    desc: "Internal tooling that generates boilerplate, writes tests, and performs security audits automatically.",
    status: "Active",
    progress: 100,
    color: "from-emerald-500 to-teal-500"
  }
];

const moonshots = [
  { title: "Brain-Computer Interfaces for Devs", year: "2028+" },
  { title: "Self-Healing Infrastructure", year: "2027" },
  { title: "Zero-Latency Realtime Translation", year: "2026" }
];

export default function LabsPage() {
  return (
    <div className="flex flex-col overflow-hidden pb-32">
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative min-h-[70vh] flex items-center px-4 sm:px-6 lg:px-8 pt-20 border-b border-border">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.05] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
        
        {/* Glowing Orbs */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }} 
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-brand/10 blur-[120px] rounded-full pointer-events-none" 
        />
        <motion.div 
          animate={{ scale: [1, 1.3, 1], rotate: [360, 180, 360] }} 
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] left-[10%] w-[500px] h-[500px] bg-purple-500/10 blur-[130px] rounded-full pointer-events-none" 
        />

        <div className="max-w-5xl mx-auto w-full text-center relative z-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand/30 bg-brand/5 mb-8 backdrop-blur-md">
              <FlaskConical className="w-4 h-4 text-brand animate-pulse" />
              <span className="text-sm font-bold text-brand uppercase tracking-wider">Research & Development</span>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.1}>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
              Cervision <span className="text-gradient font-serif italic pr-4">Labs</span>
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <p className="text-lg sm:text-xl md:text-2xl text-text-secondary leading-relaxed max-w-3xl mx-auto mb-10">
              The deep-tech incubator and venture studio where we experiment with frontier technologies, build open-source AI, and incubate our own startups.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#experiments" className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-all duration-300 flex items-center gap-2">
                View Experiments <ArrowRight className="w-4 h-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="px-8 py-4 rounded-full border border-border bg-glass hover:bg-glass-hover transition-colors font-medium flex items-center gap-2">
                <Code2 className="w-4 h-4 text-brand" /> Open Source
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════ EXPERIMENTS (R&D) ═══════════ */}
      <section id="experiments" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 w-full">
        <FadeIn>
          <div className="mb-16">
            <span className="text-brand text-sm font-bold uppercase tracking-widest">Active Research</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4">Frontier AI Projects</h2>
          </div>
        </FadeIn>

        <StaggerContainer className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          {experiments.map((exp, i) => (
            <StaggerItem key={i}>
              <div className="glass-panel p-8 rounded-[2rem] h-full flex flex-col relative overflow-hidden group hover:border-brand/30 transition-colors duration-500">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${exp.color} opacity-10 blur-[40px] rounded-full group-hover:opacity-20 transition-opacity`} />
                
                <div className="flex justify-between items-start mb-8 relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <exp.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-white/5 border border-border">
                    {exp.status}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold mb-4 relative z-10">{exp.title}</h3>
                <p className="text-text-secondary leading-relaxed mb-8 flex-grow relative z-10">
                  {exp.desc}
                </p>

                {/* Progress Bar */}
                <div className="w-full relative z-10">
                  <div className="flex justify-between text-xs text-text-muted mb-2 font-medium">
                    <span>Progress</span>
                    <span>{exp.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-bg-primary rounded-full overflow-hidden border border-white/5">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${exp.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                      className={`h-full bg-gradient-to-r ${exp.color}`}
                    />
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* ═══════════ VENTURE STUDIO ═══════════ */}
      <section className="border-y border-border bg-bg-secondary/30 py-24 sm:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div>
                <span className="text-brand text-sm font-bold uppercase tracking-widest">Internal Startups</span>
                <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-6">The Venture Studio</h2>
                <p className="text-lg text-text-secondary leading-relaxed mb-8">
                  We don't just build for clients. We allocate 20% of our engineering and design capacity to incubating our own SaaS products. When an internal tool solves a major problem, we productize it, fund it, and spin it off.
                </p>
                <ul className="space-y-4 mb-10">
                  {["Product-Led Growth", "AI-First Architecture", "Global SaaS Scalability"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-medium">
                      <Rocket className="w-5 h-5 text-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a href="/projects" className="inline-flex items-center gap-2 text-brand font-semibold hover:text-brand-light transition-colors">
                  View our Spin-offs <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </FadeIn>

            <FadeIn direction="left">
              <div className="relative">
                <div className="aspect-square sm:aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-white/5 to-white/[0.01] border border-white/10 p-2 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
                  <div className="w-full h-full rounded-[1.5rem] bg-bg-primary flex flex-col items-center justify-center p-8 text-center relative z-10 border border-white/5">
                    <Microchip className="w-16 h-16 text-white/20 mb-6" />
                    <h3 className="text-2xl font-bold mb-2 text-white/50">Incubation Sandbox</h3>
                    <p className="text-text-muted text-sm">Authorized personnel only</p>
                    
                    {/* Simulated Code/Data Flow */}
                    <div className="mt-8 flex flex-col gap-3 w-full max-w-xs">
                      {[60, 85, 40].map((width, i) => (
                        <div key={i} className="h-2 rounded-full bg-white/5 overflow-hidden">
                           <motion.div 
                             animate={{ x: ["-100%", "200%"] }} 
                             transition={{ duration: 2 + i, repeat: Infinity, ease: "linear" }}
                             className="h-full w-1/2 bg-brand/30 rounded-full"
                           />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ═══════════ MOONSHOTS ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <FadeIn>
          <div className="text-center mb-16">
             <span className="text-brand text-sm font-bold uppercase tracking-widest">Future Concepts</span>
             <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">Moonshots</h2>
          </div>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-3 gap-6">
          {moonshots.map((shot, i) => (
            <StaggerItem key={i}>
              <motion.div whileHover={{ y: -5 }} className="glass-panel p-8 rounded-2xl flex flex-col items-center text-center h-full group">
                <Lightbulb className="w-8 h-8 text-white/30 mb-6 group-hover:text-brand transition-colors duration-300" />
                <h3 className="text-xl font-bold mb-4">{shot.title}</h3>
                <div className="mt-auto px-4 py-1.5 rounded-full bg-white/5 text-sm font-medium text-text-muted">
                  Target: {shot.year}
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>
    </div>
  );
}
