"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight, Briefcase, Zap, Heart, GraduationCap, Globe2,
  Laptop, BookOpen, Mic2, MonitorSmartphone, Brain, Sparkles,
  ChevronDown, ChevronRight, MapPin, Clock, DollarSign,
  Users, Rocket, Shield, Coffee, Target, Star, Check,
  TrendingUp, Award, MessageSquare
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

/* ─────────── DATA ─────────── */

const metrics = [
  { value: "42+", label: "AI Projects", icon: Brain },
  { value: "18", label: "Engineers", icon: Users },
  { value: "4", label: "Countries", icon: Globe2 },
  { value: "99.9%", label: "Deploy Success", icon: Rocket },
];

const perks = [
  { icon: Heart, title: "Health & Wellness", desc: "Comprehensive health, dental, and vision coverage for you and your family.", bullets: ["Private health insurance", "Mental wellness support", "Gym membership"] },
  { icon: Globe2, title: "Remote-First", desc: "Work from anywhere in the world. Async culture built for deep work.", bullets: ["Flexible timezone", "Co-working stipend", "Home office setup"] },
  { icon: BookOpen, title: "Learning Budget", desc: "$2,000/year for courses, conferences, and skill development.", bullets: ["Udemy, Coursera access", "Conference tickets", "Book allowance"] },
  { icon: Mic2, title: "Conference Budget", desc: "We sponsor your attendance and speaking at global tech events.", bullets: ["Travel covered", "Speaker coaching", "Networking events"] },
  { icon: MonitorSmartphone, title: "MacBook Pro", desc: "Latest MacBook Pro M4 + peripherals to maximize your productivity.", bullets: ["4K Display", "Ergonomic setup", "Annual refresh"] },
  { icon: Brain, title: "AI Subscriptions", desc: "Full access to ChatGPT Plus, Claude Pro, Cursor, and all AI tools.", bullets: ["ChatGPT Plus", "Claude Pro", "GitHub Copilot"] },
  { icon: TrendingUp, title: "Stock Options", desc: "Equity in every internal startup you help build and scale.", bullets: ["Vesting schedule", "Startup equity", "Performance grants"] },
  { icon: Coffee, title: "Flexible Hours", desc: "No 9-to-5. Work when you're most productive and creative.", bullets: ["Core hours only", "Unlimited PTO", "Sabbatical program"] },
];

const positions = [
  { title: "Senior AI Engineer", dept: "Engineering", type: "Full-time", location: "Remote", city: "Amsterdam", salary: "€70k–110k", skills: ["Python", "LLM", "FastAPI"], hot: true },
  { title: "Product Designer (UI/UX)", dept: "Design", type: "Full-time", location: "Hybrid", city: "Baku", salary: "€45k–75k", skills: ["Figma", "Motion", "Design Systems"], hot: false },
  { title: "Startup Founder in Residence", dept: "Venture", type: "Contract", location: "On-site", city: "Baku", salary: "Equity", skills: ["Leadership", "Strategy", "AI"], hot: true },
  { title: "Frontend Developer (Next.js)", dept: "Engineering", type: "Full-time", location: "Remote", city: "Global", salary: "€55k–90k", skills: ["React", "Next.js", "TypeScript"], hot: false },
  { title: "AI Research Scientist", dept: "Research", type: "Full-time", location: "Hybrid", city: "Amsterdam", salary: "€80k–130k", skills: ["PyTorch", "NLP", "Papers"], hot: true },
  { title: "DevOps & Platform Engineer", dept: "Engineering", type: "Full-time", location: "Remote", city: "Global", salary: "€60k–95k", skills: ["K8s", "Terraform", "AWS"], hot: false },
];

const departments = ["All", "Engineering", "Design", "Venture", "Research"];

const hiringSteps = [
  { step: "01", title: "Apply", desc: "Submit your application — we review within 48 hours.", icon: MessageSquare },
  { step: "02", title: "HR Interview", desc: "30-min culture & values alignment conversation.", icon: Users },
  { step: "03", title: "Technical Challenge", desc: "Take-home or live coding — your choice.", icon: Brain },
  { step: "04", title: "Team Interview", desc: "Meet your future team, ask anything.", icon: Coffee },
  { step: "05", title: "Offer", desc: "Competitive package tailored to you.", icon: Award },
  { step: "06", title: "Welcome", desc: "Onboarding, MacBook, and your first sprint.", icon: Rocket },
];

const careerLevels = [
  { level: "Junior", years: "0-2 yrs", color: "from-blue-400 to-blue-600" },
  { level: "Mid", years: "2-4 yrs", color: "from-emerald-400 to-emerald-600" },
  { level: "Senior", years: "4-7 yrs", color: "from-brand to-yellow-500" },
  { level: "Lead", years: "7-10 yrs", color: "from-orange-400 to-red-500" },
  { level: "Principal", years: "10+ yrs", color: "from-purple-400 to-pink-500" },
  { level: "Partner", years: "∞", color: "from-rose-400 to-brand" },
];

const values = [
  { icon: Target, title: "Think Big", desc: "We solve problems at scale, not incrementally." },
  { icon: Zap, title: "Move Fast", desc: "Velocity is our competitive advantage." },
  { icon: Brain, title: "Build with AI", desc: "AI isn't a buzzword — it's our operating system." },
  { icon: Rocket, title: "Ship Weekly", desc: "Small, frequent releases beat big bang deployments." },
  { icon: BookOpen, title: "Learn Daily", desc: "Growth mindset is a hiring requirement." },
  { icon: Shield, title: "Stay Humble", desc: "Ego kills innovation. We stay curious." },
];

const testimonials = [
  { quote: "Joining Cervision was the best career decision I ever made. The AI-first culture here is real — not just marketing.", name: "Rashad M.", role: "Senior AI Engineer", rating: 5 },
  { quote: "I went from junior to lead in 2 years. The growth opportunities and mentorship are unmatched in Azerbaijan.", name: "Leyla A.", role: "Product Designer", rating: 5 },
  { quote: "The freedom to explore, build, and ship — it's like running your own startup with a safety net.", name: "Daan V.", role: "Full Stack Developer", rating: 5 },
];

const faqs = [
  { q: "Can I work remotely?", a: "Yes! We are a remote-first company. You can work from anywhere in the world. We have team members across 4 countries and counting." },
  { q: "Do you sponsor work visas?", a: "Yes, we sponsor work visas for the Netherlands and Azerbaijan. We work with top immigration lawyers to make the process seamless." },
  { q: "How many interviews are there?", a: "Our process has 4 stages: HR screen (30 min), technical challenge (take-home or live), team interview (45 min), and offer discussion. Total time: ~2 weeks." },
  { q: "What is the salary range?", a: "We offer competitive, market-rate salaries benchmarked against Amsterdam and Berlin tech scenes. Ranges are listed on each position. We also offer equity in internal startups." },
  { q: "What equipment do I get?", a: "MacBook Pro M4 (your choice of specs), 4K external monitor, ergonomic chair, noise-canceling headphones, and a €500 home office stipend." },
  { q: "How much vacation do I get?", a: "Unlimited PTO with a minimum of 25 days encouraged. We believe rest fuels creativity. We also offer a sabbatical program after 3 years." },
];

const partners = ["Microsoft", "Google Cloud", "AWS", "OpenAI", "Vercel", "Supabase"];

/* ─────────── COMPONENTS ─────────── */

function ParticleField() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-brand/40"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut",
          }}
        />
      ))}
      {/* Neural connection lines */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={`line-${i}`}
          className="absolute h-[1px] bg-gradient-to-r from-transparent via-brand/20 to-transparent"
          style={{
            width: `${100 + Math.random() * 200}px`,
            left: `${Math.random() * 80}%`,
            top: `${Math.random() * 100}%`,
            transform: `rotate(${Math.random() * 60 - 30}deg)`,
          }}
          animate={{ opacity: [0, 0.5, 0] }}
          transition={{
            duration: 3 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}

function FAQItem({ item, isOpen, toggle }: { item: typeof faqs[0]; isOpen: boolean; toggle: () => void }) {
  return (
    <motion.div
      className={`glass-panel rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? "border-brand/30" : "hover:border-white/10"}`}
    >
      <button onClick={toggle} className="w-full flex items-center justify-between p-6 sm:p-8 text-left gap-4">
        <span className="text-base sm:text-lg font-semibold">{item.q}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown className={`w-5 h-5 shrink-0 transition-colors ${isOpen ? "text-brand" : "text-text-secondary"}`} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 sm:px-8 pb-6 sm:pb-8 text-text-secondary leading-relaxed">
              {item.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─────────── MAIN PAGE ─────────── */

export default function CareersPage() {
  const [activeDept, setActiveDept] = useState("All");
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [hoveredPerk, setHoveredPerk] = useState<number | null>(null);

  const filteredPositions = activeDept === "All" ? positions : positions.filter(p => p.dept === activeDept);

  return (
    <div className="flex flex-col overflow-hidden">

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative min-h-[90vh] flex items-center px-4 sm:px-6 lg:px-8">
        <ParticleField />
        <div className="absolute inset-0 bg-gradient-to-b from-brand/5 via-transparent to-bg-primary pointer-events-none" />
        <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-brand/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-20 left-10 w-[400px] h-[400px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div>
            <FadeIn delay={0.1}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand/30 bg-brand/5 mb-8">
                <Sparkles className="w-4 h-4 text-brand" />
                <span className="text-sm font-bold text-brand uppercase tracking-wider">We&apos;re Hiring</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
                Join the <br />
                <span className="text-gradient">Mission</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="text-lg sm:text-xl text-text-secondary leading-relaxed mb-10 max-w-lg">
                We&apos;re building the future of AI in Azerbaijan and beyond. Join a team of bold thinkers, makers, and innovators.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="flex flex-wrap gap-4">
                <a href="#positions" className="px-8 py-4 rounded-full bg-brand text-black font-semibold hover:bg-brand-light transition-all duration-300 flex items-center gap-2 group glow-brand">
                  View Open Roles
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#culture" className="px-8 py-4 rounded-full border border-border bg-glass hover:bg-glass-hover transition-colors font-medium">
                  Life at Cervision
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Right: Live Metrics */}
          <FadeIn delay={0.3} direction="left">
            <div className="grid grid-cols-2 gap-4">
              {metrics.map((m, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.03, y: -4 }}
                  className="glass-panel p-6 sm:p-8 rounded-2xl relative overflow-hidden group cursor-default"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 bg-brand/5 blur-[40px] rounded-full group-hover:bg-brand/15 transition-all duration-500" />
                  <m.icon className="w-5 h-5 text-brand/60 mb-4" />
                  <div className="text-3xl sm:text-4xl font-bold text-white mb-1 tracking-tight">{m.value}</div>
                  <div className="text-xs sm:text-sm text-text-secondary font-medium uppercase tracking-wider">{m.label}</div>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════ TRUSTED BY ═══════════ */}
      <section className="border-y border-border bg-bg-secondary/30 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-center text-text-muted text-sm font-medium uppercase tracking-widest mb-8">Trusted by leading companies</p>
          </FadeIn>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            {partners.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="text-text-muted/50 hover:text-text-secondary transition-colors font-bold text-lg sm:text-xl tracking-wider cursor-default"
              >
                {p}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ WHY CERVISION / PERKS ═══════════ */}
      <section id="culture" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <FadeIn>
          <div className="text-center mb-16 sm:mb-20">
            <span className="text-brand text-sm font-bold uppercase tracking-widest">Why Cervision</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">Built for the Best</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              We invest in our people like we invest in our startups — with everything we&apos;ve got.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {perks.map((perk, i) => (
            <StaggerItem key={i}>
              <motion.div
                onHoverStart={() => setHoveredPerk(i)}
                onHoverEnd={() => setHoveredPerk(null)}
                whileHover={{ y: -8 }}
                className="glass-panel p-6 rounded-2xl h-full relative overflow-hidden group cursor-default transition-all duration-500 hover:border-brand/30"
              >
                <div className={`absolute inset-0 bg-gradient-to-br from-brand/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  <motion.div
                    animate={hoveredPerk === i ? { rotate: 12, scale: 1.1 } : { rotate: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center mb-5"
                  >
                    <perk.icon className="w-6 h-6 text-brand" />
                  </motion.div>

                  <h3 className="text-lg font-bold mb-2">{perk.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed mb-4">{perk.desc}</p>

                  <div className="border-t border-border pt-4 space-y-2">
                    {perk.bullets.map((b, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm text-text-secondary">
                        <Check className="w-3.5 h-3.5 text-brand shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* ═══════════ EMPLOYEE TESTIMONIALS ═══════════ */}
      <section className="border-y border-border bg-bg-secondary/30 py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="text-brand text-sm font-bold uppercase tracking-widest">Life at Cervision</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">Hear From the Team</h2>
            </div>
          </FadeIn>

          <StaggerContainer className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((t, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -6 }} className="glass-panel p-8 rounded-3xl h-full flex flex-col relative overflow-hidden group">
                  <div className="absolute top-4 right-4 text-6xl font-serif text-brand/10 leading-none select-none">&ldquo;</div>
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star key={s} className="w-4 h-4 text-brand fill-brand" />
                    ))}
                  </div>
                  <p className="text-text-secondary leading-relaxed mb-8 flex-grow italic">&ldquo;{t.quote}&rdquo;</p>
                  <div className="flex items-center gap-4 border-t border-border pt-6">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand to-yellow-500 flex items-center justify-center text-black font-bold text-sm">
                      {t.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{t.name}</div>
                      <div className="text-xs text-text-muted">{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════════ OPEN POSITIONS ═══════════ */}
      <section id="positions" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-brand text-sm font-bold uppercase tracking-widest">Open Positions</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4">Find Your Role</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setActiveDept(dept)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeDept === dept
                      ? "bg-brand text-black"
                      : "bg-white/5 border border-border text-text-secondary hover:text-white hover:border-white/20"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        <div className="flex flex-col gap-4">
          <AnimatePresence mode="popLayout">
            {filteredPositions.map((job, i) => (
              <motion.div
                key={job.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
              >
                <motion.div
                  whileHover={{ y: -3 }}
                  className="glass-panel p-6 sm:p-8 rounded-2xl group cursor-pointer hover:border-brand/30 transition-all duration-300 relative overflow-hidden"
                >
                  {job.hot && (
                    <div className="absolute top-4 right-4 sm:top-6 sm:right-6 px-3 py-1 rounded-full bg-brand/10 border border-brand/30 text-brand text-xs font-bold flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3" /> Hot
                    </div>
                  )}

                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="flex-grow">
                      <h3 className="text-xl sm:text-2xl font-bold mb-3 group-hover:text-brand transition-colors">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-text-secondary">
                        <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5" /> {job.dept}</span>
                        <span className="text-border">|</span>
                        <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {job.type}</span>
                        <span className="text-border">|</span>
                        <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {job.location} · {job.city}</span>
                        <span className="text-border">|</span>
                        <span className="flex items-center gap-1.5 text-brand font-semibold"><DollarSign className="w-3.5 h-3.5" /> {job.salary}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex flex-wrap gap-2">
                        {job.skills.map((skill) => (
                          <span key={skill} className="px-3 py-1 rounded-lg bg-white/5 border border-border text-xs font-medium text-text-secondary">
                            {skill}
                          </span>
                        ))}
                      </div>
                      <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-brand group-hover:text-black transition-all duration-300 shrink-0">
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* ═══════════ HIRING PROCESS ═══════════ */}
      <section className="border-y border-border bg-bg-secondary/30 py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16 sm:mb-20">
              <span className="text-brand text-sm font-bold uppercase tracking-widest">Hiring Process</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">From Apply to Onboard</h2>
              <p className="text-text-secondary text-lg max-w-xl mx-auto">Average time: 2 weeks. No ghosting. Ever.</p>
            </div>
          </FadeIn>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {hiringSteps.map((s, i) => (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="glass-panel p-8 rounded-2xl relative overflow-hidden group h-full"
                >
                  <div className="absolute top-4 right-4 text-5xl font-bold text-white/[0.03] select-none">{s.step}</div>
                  <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center mb-6 group-hover:bg-brand/20 transition-colors">
                    <s.icon className="w-6 h-6 text-brand" />
                  </div>
                  <div className="text-brand text-xs font-bold tracking-widest mb-2">STEP {s.step}</div>
                  <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{s.desc}</p>

                  {i < hiringSteps.length - 1 && (
                    <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                      <ChevronRight className="w-6 h-6 text-brand/30" />
                    </div>
                  )}
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════════ CAREER GROWTH ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="text-brand text-sm font-bold uppercase tracking-widest">Career Growth</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">Your Path Forward</h2>
            <p className="text-text-secondary text-lg max-w-xl mx-auto">Clear, transparent career progression. No politics.</p>
          </div>
        </FadeIn>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-0">
          {careerLevels.map((cl, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="flex items-center">
                <motion.div
                  whileHover={{ scale: 1.08, y: -4 }}
                  className="relative"
                >
                  <div className={`w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br ${cl.color} p-[1px]`}>
                    <div className="w-full h-full bg-bg-primary rounded-2xl flex flex-col items-center justify-center gap-1">
                      <span className="font-bold text-lg">{cl.level}</span>
                      <span className="text-xs text-text-muted">{cl.years}</span>
                    </div>
                  </div>
                </motion.div>
                {i < careerLevels.length - 1 && (
                  <div className="hidden sm:block w-8 h-[2px] bg-gradient-to-r from-white/10 to-white/5" />
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ═══════════ COMPANY VALUES ═══════════ */}
      <section className="border-y border-border bg-bg-secondary/30 py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="text-brand text-sm font-bold uppercase tracking-widest">Our Values</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">What Drives Us</h2>
            </div>
          </FadeIn>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -6, borderColor: "rgba(255,176,32,0.3)" }}
                  className="glass-panel p-8 rounded-2xl group cursor-default h-full transition-all duration-300"
                >
                  <motion.div
                    whileHover={{ rotate: 12 }}
                    className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-brand/10 transition-colors"
                  >
                    <v.icon className="w-7 h-7 text-brand" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                  <p className="text-text-secondary leading-relaxed">{v.desc}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════════ FAQ ═══════════ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="text-brand text-sm font-bold uppercase tracking-widest">FAQ</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">Questions? Answered.</h2>
          </div>
        </FadeIn>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <FAQItem
                item={faq}
                isOpen={openFAQ === i}
                toggle={() => setOpenFAQ(openFAQ === i ? null : i)}
              />
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ═══════════ FINAL CTA ═══════════ */}
      <section className="border-t border-border bg-bg-secondary/30 py-24 sm:py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="glass-panel rounded-3xl p-10 sm:p-16 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-brand/10 via-transparent to-purple-500/10 pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand/10 blur-[120px] rounded-full pointer-events-none" />

              <div className="relative z-10">
                <Sparkles className="w-8 h-8 text-brand mx-auto mb-6" />
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">Ready to Build the Future?</h2>
                <p className="text-text-secondary text-lg max-w-xl mx-auto mb-10">
                  Your next chapter starts here. Join the team that&apos;s shaping Azerbaijan&apos;s AI ecosystem.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href="#positions" className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand text-black font-bold hover:bg-brand-light transition-all duration-300 flex items-center justify-center gap-2 glow-brand">
                    Apply Today <ArrowRight className="w-4 h-4" />
                  </a>
                  <Link href="/contact" className="w-full sm:w-auto px-8 py-4 rounded-full border border-border bg-glass hover:bg-glass-hover transition-colors font-medium text-center">
                    Talk with Founder
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
