"use client";

import Link from "next/link";
import { Users, GraduationCap, Calendar, HeartHandshake, MapPin, ExternalLink, ArrowRight, MessageSquare } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { motion } from "framer-motion";

const events = [
  {
    title: "AI & Future of Work in Baku",
    date: "OCT 12",
    time: "18:30 - 21:00",
    location: "Cervision HQ",
    type: "Meetup",
    image: "from-blue-900 to-bg-primary"
  },
  {
    title: "Hackathon: Autonomous Agents",
    date: "NOV 04",
    time: "48 Hours",
    location: "Baku State University",
    type: "Hackathon",
    image: "from-purple-900 to-bg-primary"
  },
  {
    title: "Design Systems Workshop",
    date: "NOV 18",
    time: "14:00 - 17:00",
    location: "Online",
    type: "Workshop",
    image: "from-brand-dark to-bg-primary"
  }
];

export default function CommunityPage() {
  return (
    <div className="flex flex-col overflow-hidden pb-32">
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative min-h-[60vh] flex items-center px-4 sm:px-6 lg:px-8 pt-20">
        {/* Animated Network Nodes */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-[20%] w-64 h-64 bg-brand/10 blur-[100px] rounded-full" />
          <div className="absolute bottom-20 right-[20%] w-80 h-80 bg-purple-500/10 blur-[120px] rounded-full" />
          
          <motion.div 
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-brand/20 to-transparent rotate-45"
          />
          <motion.div 
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-purple-500/20 to-transparent -rotate-45"
          />
        </div>

        <div className="max-w-5xl mx-auto w-full text-center relative z-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8 backdrop-blur-md">
              <Users className="w-4 h-4 text-brand" />
              <span className="text-sm font-bold text-brand uppercase tracking-wider">The Ecosystem</span>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.1}>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
              Built for <br />
              <span className="text-gradient">Builders</span>
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <p className="text-lg sm:text-xl md:text-2xl text-text-secondary leading-relaxed max-w-3xl mx-auto mb-10">
              Innovation doesn't happen in isolation. We are building the strongest ecosystem of AI engineers, product designers, and founders in Azerbaijan.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#events" className="px-8 py-4 rounded-full bg-brand text-black font-semibold hover:bg-brand-light transition-all duration-300 flex items-center gap-2 glow-brand">
                Attend an Event <ArrowRight className="w-4 h-4" />
              </a>
              <a href="https://discord.com" target="_blank" rel="noreferrer" className="px-8 py-4 rounded-full border border-border bg-[#5865F2]/10 hover:bg-[#5865F2]/20 text-white transition-colors font-medium flex items-center gap-2">
                <MessageSquare className="w-4 h-4" /> Join Discord
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════ PROGRAMS ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 w-full">
        <FadeIn>
          <div className="mb-16">
            <span className="text-brand text-sm font-bold uppercase tracking-widest">Initiatives</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4">How we support the community</h2>
          </div>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: GraduationCap, title: "Student Programs", desc: "Internships, university partnerships, and bootcamps to train the next generation of top-tier engineering talent." },
            { icon: Calendar, title: "Tech Events", desc: "Monthly meetups, quarterly hackathons, and deep-dive workshops hosted at the Cervision HQ." },
            { icon: Users, title: "Mentorship", desc: "1-on-1 guidance from our senior engineers and founders to help you scale your skills or your startup." },
            { icon: HeartHandshake, title: "Open Source", desc: "Contributing to the global ecosystem. We open-source our internal tooling and sponsor OSS maintainers." },
          ].map((item, i) => (
            <StaggerItem key={i}>
              <motion.div whileHover={{ y: -8 }} className="glass-panel p-8 rounded-3xl h-full relative overflow-hidden group border border-white/5 hover:border-brand/30 transition-all duration-500">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 blur-[30px] rounded-full group-hover:bg-brand/15 transition-all duration-500" />
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-inner relative z-10 group-hover:bg-brand/10 group-hover:border-brand/20 transition-colors">
                  <item.icon className="w-8 h-8 text-white group-hover:text-brand transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-3 relative z-10">{item.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed relative z-10">{item.desc}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* ═══════════ UPCOMING EVENTS ═══════════ */}
      <section id="events" className="border-y border-border bg-bg-secondary/30 py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
              <div>
                <span className="text-brand text-sm font-bold uppercase tracking-widest">Calendar</span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4">Upcoming Events</h2>
              </div>
              <Link href="/contact" className="text-brand font-semibold hover:text-white transition-colors flex items-center gap-2">
                Partner on an event <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>

          <StaggerContainer className="grid lg:grid-cols-3 gap-6 sm:gap-8">
            {events.map((event, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -5 }} className="glass-panel rounded-3xl overflow-hidden h-full group cursor-pointer border border-white/5 hover:border-white/20 transition-colors">
                  <div className={`h-48 bg-gradient-to-br ${event.image} p-6 flex flex-col justify-between relative`}>
                    <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
                    <div className="relative z-10 self-start px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-xs font-bold text-white uppercase tracking-wider">
                      {event.type}
                    </div>
                    <div className="relative z-10 flex items-center justify-between text-white">
                      <div className="text-4xl font-bold font-serif opacity-50 group-hover:opacity-100 group-hover:text-brand transition-all">
                        {event.date.split(' ')[1]}
                      </div>
                      <div className="text-lg font-bold tracking-widest uppercase opacity-80">
                        {event.date.split(' ')[0]}
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-6 group-hover:text-brand transition-colors">{event.title}</h3>
                    
                    <div className="space-y-3 mb-8">
                      <div className="flex items-center gap-3 text-sm text-text-secondary font-medium">
                        <Calendar className="w-4 h-4 shrink-0" />
                        {event.date}, {event.time}
                      </div>
                      <div className="flex items-center gap-3 text-sm text-text-secondary font-medium">
                        <MapPin className="w-4 h-4 shrink-0" />
                        {event.location}
                      </div>
                    </div>
                    
                    <div className="flex items-center text-sm font-bold text-white group-hover:text-brand transition-colors">
                      RSVP Now <ExternalLink className="w-4 h-4 ml-2" />
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════════ NEWSLETTER / TALENT NETWORK ═══════════ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <FadeIn>
          <div className="glass-panel p-10 sm:p-16 rounded-[3rem] text-center relative overflow-hidden border border-brand/20">
            <div className="absolute inset-0 bg-gradient-to-br from-brand/10 to-transparent pointer-events-none" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand/20 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Join the Talent Network</h2>
              <p className="text-text-secondary text-lg mb-10 max-w-lg mx-auto">
                Get invited to exclusive events, early access to open roles, and our monthly newsletter on AI and startups.
              </p>
              
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-grow px-6 py-4 rounded-full bg-black/50 border border-white/10 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand text-white placeholder:text-white/30 backdrop-blur-md transition-all"
                  required
                />
                <button type="submit" className="px-8 py-4 rounded-full bg-brand text-black font-bold hover:bg-brand-light transition-all duration-300 shrink-0">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
