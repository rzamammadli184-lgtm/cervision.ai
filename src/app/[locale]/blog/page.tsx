"use client";

import Link from "next/link";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { ArrowUpRight, BookOpen, Clock, Calendar, Search, ArrowRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const categories = ["All", "Artificial Intelligence", "Product Design", "Startups", "Engineering"];

const featuredPost = {
  title: "The Future of Autonomous AI Agents in Enterprise B2B SaaS",
  category: "Artificial Intelligence",
  date: "Oct 24, 2026",
  time: "8 min read",
  author: "Rashad Z.",
  desc: "How multi-agent systems are moving beyond basic LLM wrappers to execute complex, multi-step workflows autonomously, and why this is the biggest shift since cloud computing.",
  image: "from-brand/20 via-brand/5 to-transparent",
  slug: "future-ai-agents"
};

const posts = [
  { title: "Building Stripe-like UI: A Design Case Study", category: "Product Design", date: "Oct 18, 2026", time: "6 min read", author: "Leyla A.", image: "from-pink-500/20", slug: "stripe-like-ui" },
  { title: "Azerbaijan's Startup Ecosystem: 2026 Report", category: "Startups", date: "Oct 05, 2026", time: "12 min read", author: "Cervision Research", image: "from-blue-500/20", slug: "az-startup-2026" },
  { title: "From Concept to MVP in 30 Days", category: "Startups", date: "Sep 28, 2026", time: "5 min read", author: "Nadir H.", image: "from-emerald-500/20", slug: "concept-to-mvp" },
  { title: "Why Micro-Animations Matter in Modern Apps", category: "Product Design", date: "Sep 15, 2026", time: "4 min read", author: "Leyla A.", image: "from-purple-500/20", slug: "micro-animations" },
  { title: "Scaling Next.js 16 for Enterprise Architecture", category: "Engineering", date: "Sep 02, 2026", time: "9 min read", author: "Nadir H.", image: "from-slate-500/20", slug: "scaling-nextjs" },
  { title: "Fine-tuning LLMs on Low-Resource Languages", category: "Artificial Intelligence", date: "Aug 20, 2026", time: "15 min read", author: "Aydin M.", image: "from-orange-500/20", slug: "llm-low-resource" },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  
  const filteredPosts = activeCategory === "All" 
    ? posts 
    : posts.filter(p => p.category === activeCategory);

  return (
    <div className="flex flex-col overflow-hidden pb-32">
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay pointer-events-none" />
        <div className="absolute top-0 right-[20%] w-[500px] h-[500px] bg-brand/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8">
                <BookOpen className="w-4 h-4 text-brand" />
                <span className="text-sm font-bold text-brand uppercase tracking-wider">Journal</span>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.1}>
              <h1 className="text-5xl sm:text-7xl font-bold tracking-tight leading-[1.1]">
                Insights & <br />
                <span className="text-gradient">Perspectives</span>
              </h1>
            </FadeIn>
          </div>
          
          <FadeIn delay={0.2} direction="left" className="md:w-1/3">
            <p className="text-lg text-text-secondary leading-relaxed">
              Deep dives into artificial intelligence, product design, engineering, and the realities of building scalable startups.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════ FEATURED POST ═══════════ */}
      {activeCategory === "All" && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
          <FadeIn delay={0.3}>
            <Link href={`/blog/${featuredPost.slug}`} className="group block relative rounded-[2.5rem] overflow-hidden glass-panel border border-white/5 hover:border-brand/30 transition-all duration-500">
              <div className="grid md:grid-cols-2 min-h-[400px]">
                {/* Visual */}
                <div className={`relative h-64 md:h-auto bg-gradient-to-br ${featuredPost.image} p-10 flex items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-white/5`}>
                   <div className="absolute inset-0 bg-[url('/noise.png')] opacity-30 mix-blend-overlay" />
                   <motion.div 
                     whileHover={{ scale: 1.05, rotate: 2 }}
                     transition={{ type: "spring", stiffness: 300, damping: 20 }}
                     className="w-48 h-48 rounded-full border border-white/20 bg-white/5 backdrop-blur-xl shadow-2xl flex items-center justify-center relative z-10"
                   >
                     <Sparkles className="w-16 h-16 text-brand" />
                   </motion.div>
                </div>
                
                {/* Content */}
                <div className="p-8 sm:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-brand text-xs font-bold uppercase tracking-wider">
                      Featured
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-text-secondary text-xs font-bold uppercase tracking-wider">
                      {featuredPost.category}
                    </span>
                  </div>
                  
                  <h2 className="text-3xl sm:text-4xl font-bold mb-6 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/60 transition-all duration-300">
                    {featuredPost.title}
                  </h2>
                  
                  <p className="text-text-secondary text-lg leading-relaxed mb-8">
                    {featuredPost.desc}
                  </p>
                  
                  <div className="mt-auto flex flex-wrap items-center gap-6 text-sm font-medium text-text-muted">
                    <div className="flex items-center gap-2 text-white">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand to-orange-500 flex items-center justify-center text-black font-bold text-xs">
                        {featuredPost.author.split(' ').map(n=>n[0]).join('')}
                      </div>
                      {featuredPost.author}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" /> {featuredPost.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" /> {featuredPost.time}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </FadeIn>
        </section>
      )}

      {/* ═══════════ CATEGORIES & SEARCH ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 sticky top-20 z-40 bg-bg-primary/80 backdrop-blur-xl border-y border-border">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-2 flex-grow overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                  activeCategory === cat
                    ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                    : "bg-white/5 border border-white/10 text-text-secondary hover:text-white hover:border-white/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input 
              type="text" 
              placeholder="Search articles..." 
              className="w-full pl-11 pr-4 py-3 rounded-full bg-black/50 border border-white/10 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand text-sm text-white placeholder:text-text-muted transition-all"
            />
          </div>
        </div>
      </section>

      {/* ═══════════ GRID ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, i) => (
              <motion.div
                key={post.slug}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Link href={`/blog/${post.slug}`} className="group glass-panel rounded-[2rem] cursor-pointer hover:border-brand/30 transition-all duration-500 flex flex-col h-full relative overflow-hidden border border-white/5">
                  
                  {/* Image/Gradient Area */}
                  <div className={`h-48 bg-gradient-to-br ${post.image} to-transparent border-b border-white/5 relative overflow-hidden`}>
                     <div className="absolute inset-0 bg-[url('/noise.png')] opacity-30 mix-blend-overlay" />
                     <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                     <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-brand transition-all duration-300">
                        <ArrowUpRight className="w-5 h-5 text-white group-hover:text-black" />
                     </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="mb-4">
                      <span className="text-text-secondary text-xs font-bold tracking-wider uppercase border border-white/10 px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold group-hover:text-brand transition-colors mb-6 leading-snug">
                      {post.title}
                    </h3>
                    
                    <div className="mt-auto pt-6 border-t border-white/5 flex flex-col gap-3">
                      <div className="flex items-center justify-between text-xs font-medium text-text-muted">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" /> {post.date}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" /> {post.time}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-white">
                         <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px]">
                            {post.author.split(' ').map(n=>n[0]).join('')}
                         </div>
                         {post.author}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* ═══════════ NEWSLETTER ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <FadeIn>
          <div className="glass-panel p-10 sm:p-16 rounded-[3rem] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-12 border border-brand/20">
            <div className="absolute inset-0 bg-gradient-to-r from-brand/10 to-transparent pointer-events-none" />
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-brand/20 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="relative z-10 max-w-xl text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Stay Ahead of the Curve</h2>
              <p className="text-text-secondary text-lg">
                Join 10,000+ founders, engineers, and designers who receive our bi-weekly insights on building the future. No spam, ever.
              </p>
            </div>
            
            <form className="relative z-10 w-full lg:w-auto flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="you@company.com" 
                className="w-full sm:w-80 px-6 py-4 rounded-full bg-black/50 border border-white/10 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand text-white placeholder:text-white/30 backdrop-blur-md transition-all"
                required
              />
              <button type="submit" className="px-8 py-4 rounded-full bg-brand text-black font-bold hover:bg-brand-light transition-all duration-300 shrink-0">
                Subscribe
              </button>
            </form>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
