"use client";

import { Mail, MapPin, MessageSquare, ArrowRight, Phone, Send } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <div className="flex flex-col overflow-hidden pb-32">
      <section className="relative min-h-screen flex items-center pt-24 pb-12 px-4 sm:px-6 lg:px-8 border-b border-border">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay pointer-events-none" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand/5 blur-[150px] rounded-[100%] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 blur-[150px] rounded-[100%] pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full relative z-10 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* ═══════════ LEFT: INFO ═══════════ */}
          <div>
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8 backdrop-blur-md">
                <MessageSquare className="w-4 h-4 text-brand" />
                <span className="text-sm font-bold text-brand uppercase tracking-wider">Contact Us</span>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.1}>
              <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
                Let's Build <br />
                <span className="text-gradient">The Future</span>
              </h1>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <p className="text-lg sm:text-xl text-text-secondary leading-relaxed mb-12 max-w-lg">
                Whether you need a cutting-edge AI product, a digital transformation strategy, or want to join our venture ecosystem, we're ready.
              </p>
            </FadeIn>

            <StaggerContainer className="space-y-8">
              <StaggerItem>
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-brand/10 group-hover:border-brand/30 transition-colors">
                    <Mail className="w-6 h-6 text-white group-hover:text-brand transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-1">Email Us</h3>
                    <a href="mailto:hello@cervision.az" className="text-xl font-medium text-white hover:text-brand transition-colors">hello@cervision.az</a>
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-brand/10 group-hover:border-brand/30 transition-colors">
                    <MapPin className="w-6 h-6 text-white group-hover:text-brand transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-1">Global HQ</h3>
                    <p className="text-lg font-medium text-white leading-relaxed">Baku, Azerbaijan<br /><span className="text-text-secondary text-base font-normal">Port Baku South Tower</span></p>
                  </div>
                </div>
              </StaggerItem>
              
              <StaggerItem>
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-blue-500/10 group-hover:border-blue-500/30 transition-colors">
                    <MapPin className="w-6 h-6 text-white group-hover:text-blue-400 transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-1">EU Office</h3>
                    <p className="text-lg font-medium text-white leading-relaxed">Amsterdam, Netherlands<br /><span className="text-text-secondary text-base font-normal">Zuidas Business District</span></p>
                  </div>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>

          {/* ═══════════ RIGHT: FORM ═══════════ */}
          <FadeIn delay={0.4} direction="left">
            <div className="glass-panel p-8 sm:p-12 rounded-[2.5rem] relative overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand/10 blur-[80px] rounded-full pointer-events-none" />
              
              <h2 className="text-2xl font-bold mb-8 relative z-10">Send a message</h2>
              
              <form className="relative z-10 flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-text-muted uppercase tracking-wider">First Name</label>
                    <input 
                      type="text" 
                      className="bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all placeholder:text-white/20" 
                      placeholder="John" 
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Last Name</label>
                    <input 
                      type="text" 
                      className="bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all placeholder:text-white/20" 
                      placeholder="Doe" 
                      required
                    />
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Email Address</label>
                  <input 
                    type="email" 
                    className="bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all placeholder:text-white/20" 
                    placeholder="john@company.com" 
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">How can we help?</label>
                  <div className="relative">
                    <select className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all appearance-none cursor-pointer">
                      <option value="product" className="bg-bg-primary text-white">AI Product Development</option>
                      <option value="design" className="bg-bg-primary text-white">UI/UX & Branding</option>
                      <option value="partnership" className="bg-bg-primary text-white">Ecosystem Partnership</option>
                      <option value="careers" className="bg-bg-primary text-white">Careers / Join the Team</option>
                      <option value="other" className="bg-bg-primary text-white">Other Inquiry</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Project Details</label>
                  <textarea 
                    rows={4} 
                    className="bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all resize-none placeholder:text-white/20" 
                    placeholder="Tell us about your goals, timeline, and budget..."
                    required
                  ></textarea>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit" 
                  className="w-full py-4 rounded-xl bg-brand text-black font-bold text-lg hover:bg-brand-light transition-all mt-4 flex items-center justify-center gap-2 glow-brand"
                >
                  <Send className="w-5 h-5" /> Send Message
                </motion.button>
              </form>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
