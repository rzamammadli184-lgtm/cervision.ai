"use client";

import Link from "next/link";
import { ArrowRight, Layout, BrainCircuit, Bot, Workflow, Paintbrush, Briefcase, Rocket, Sparkles, Code2, Database } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { motion } from "framer-motion";
import { useState } from "react";

const services = [
  {
    id: "ai-agents",
    title: "AI Agents & Automation",
    desc: "Intelligent autonomous agents to automate complex workflows, customer service, and data processing at scale.",
    icon: Bot,
    color: "from-brand to-orange-500",
    features: ["Custom LLM Integration", "Multi-Agent Workflows", "Process Automation", "24/7 Autonomy"],
  },
  {
    id: "ai-solutions",
    title: "Enterprise AI Solutions",
    desc: "Custom machine learning models, computer vision, and predictive analytics tailored for your industry.",
    icon: BrainCircuit,
    color: "from-blue-500 to-purple-500",
    features: ["Predictive Analytics", "Computer Vision", "NLP & RAG Systems", "Data Engineering"],
  },
  {
    id: "product-design",
    title: "Product & UI/UX Design",
    desc: "Pixel-perfect, user-centric interfaces and end-to-end product strategy for scalable digital platforms.",
    icon: Layout,
    color: "from-pink-500 to-rose-500",
    features: ["User Research", "Wireframing & Prototyping", "Design Systems", "Motion Design"],
  },
  {
    id: "mvp",
    title: "Startup MVP Development",
    desc: "Rapid prototyping and agile full-stack development to launch your MVP and find product-market fit fast.",
    icon: Rocket,
    color: "from-emerald-500 to-teal-500",
    features: ["Next.js & React", "Scalable Backends", "Fast Iteration", "Market Readiness"],
  },
  {
    id: "digital-transformation",
    title: "Digital Transformation",
    desc: "Modernizing legacy systems through cloud architecture, API integrations, and advanced web technologies.",
    icon: Workflow,
    color: "from-indigo-500 to-blue-500",
    features: ["Cloud Migration", "API Development", "Legacy Modernization", "Security & Scaling"],
  },
  {
    id: "branding",
    title: "Branding & Identity",
    desc: "Strategic brand positioning, modern visual identity, and comprehensive design systems for tech companies.",
    icon: Briefcase,
    color: "from-amber-500 to-yellow-500",
    features: ["Logo & Identity", "Brand Strategy", "Voice & Tone", "Marketing Assets"],
  }
];

export default function ServicesPage() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="flex flex-col overflow-hidden pb-32">
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative min-h-[60vh] flex items-center px-4 sm:px-6 lg:px-8 pt-20 border-b border-border">
        {/* Abstract Topography Background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        {/* Core Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand/10 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-5xl mx-auto w-full text-center relative z-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-brand" />
              <span className="text-sm font-bold text-brand uppercase tracking-wider">Our Capabilities</span>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.1}>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
              Engineering the <br />
              <span className="text-gradient">Impossible</span>
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <p className="text-lg sm:text-xl md:text-2xl text-text-secondary leading-relaxed max-w-3xl mx-auto mb-10">
              From autonomous AI agents to breathtaking product design, we provide the full spectrum of innovation services to build category-defining tech.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════ SERVICES GRID ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 w-full relative z-10">
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, i) => (
            <StaggerItem key={service.id}>
              <motion.div
                onHoverStart={() => setHoveredId(service.id)}
                onHoverEnd={() => setHoveredId(null)}
                whileHover={{ y: -8 }}
                className="glass-panel p-8 rounded-[2rem] h-full flex flex-col relative overflow-hidden group border border-white/5 hover:border-white/20 transition-all duration-500 cursor-pointer"
              >
                {/* Dynamic Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-[0.05] transition-opacity duration-500`} />
                
                {/* Glow behind icon */}
                <div className={`absolute top-8 left-8 w-16 h-16 bg-gradient-to-br ${service.color} opacity-20 blur-[20px] rounded-full group-hover:opacity-40 transition-opacity duration-500`} />

                <div className="relative z-10 flex-grow">
                  <motion.div 
                    animate={hoveredId === service.id ? { rotate: 10, scale: 1.1 } : { rotate: 0, scale: 1 }}
                    className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 shadow-inner"
                  >
                    <service.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/60 transition-all duration-300">
                    {service.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed mb-8">
                    {service.desc}
                  </p>
                  
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm font-medium text-text-muted group-hover:text-text-secondary transition-colors duration-300">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="relative z-10 flex items-center text-sm font-bold text-white mt-auto pt-6 border-t border-white/5 group-hover:border-white/10 transition-colors">
                  <span className="group-hover:text-brand transition-colors duration-300">Explore Service</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 group-hover:text-brand transition-all duration-300" />
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* ═══════════ PROCESS / HOW WE WORK ═══════════ */}
      <section className="border-y border-border bg-bg-secondary/30 py-24 sm:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
             <div className="text-center mb-20">
               <span className="text-brand text-sm font-bold uppercase tracking-widest">Methodology</span>
               <h2 className="text-4xl sm:text-5xl font-bold mt-4">How We Build</h2>
             </div>
          </FadeIn>
          
          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand/20 to-transparent -translate-y-1/2 z-0" />
            
            {[
              { step: "01", title: "Discovery & Strategy", desc: "We analyze your market, users, and technical requirements to define a roadmap." },
              { step: "02", title: "Design & Prototyping", desc: "Crafting pixel-perfect UIs and interactive prototypes to validate the user experience." },
              { step: "03", title: "AI & Engineering", desc: "Building scalable architectures, training models, and writing production-ready code." },
              { step: "04", title: "Launch & Scale", desc: "Deploying to production, monitoring metrics, and iterating based on real user data." }
            ].map((phase, i) => (
              <FadeIn key={i} delay={i * 0.1} className="relative z-10">
                <div className="glass-panel p-8 rounded-3xl h-full border border-white/5 bg-bg-primary/80 backdrop-blur-xl group hover:border-brand/30 transition-colors">
                  <div className="text-brand font-bold text-xl mb-4">{phase.step}</div>
                  <h3 className="text-xl font-bold mb-3">{phase.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{phase.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 text-center">
        <FadeIn>
          <div className="glass-panel p-12 sm:p-16 rounded-[3rem] relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-brand/10 to-transparent pointer-events-none" />
            <h2 className="text-3xl sm:text-5xl font-bold mb-6 relative z-10">Have a project in mind?</h2>
            <p className="text-lg text-text-secondary mb-10 max-w-xl mx-auto relative z-10">
              Whether you need an autonomous AI agent or a complete digital transformation, we're ready to build it.
            </p>
            <Link href="/contact" className="relative z-10 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand text-black font-bold hover:bg-brand-light transition-all duration-300 glow-brand">
              Start a Conversation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
