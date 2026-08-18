"use client";

import { motion } from "framer-motion";

export function AIAura() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-20 bg-bg-primary">
      {/* Dynamic Grid */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      
      {/* Floating Morphing AI Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          rotate: [0, 90, 0],
          borderRadius: ["40%", "50%", "40%"]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-brand/20 blur-[120px] rounded-full mix-blend-screen"
      />
      <motion.div
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.2, 0.4, 0.2],
          rotate: [360, 180, 360],
          borderRadius: ["50%", "30%", "50%"]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-purple-500/20 blur-[140px] rounded-full mix-blend-screen"
      />
      
      {/* Neural Lines (Simulated with thin animated divs) */}
      <div className="absolute inset-0 opacity-20">
        <motion.div 
          animate={{ y: [0, 1000], opacity: [0, 1, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute left-[20%] top-0 w-[1px] h-32 bg-gradient-to-b from-transparent via-brand to-transparent" 
        />
        <motion.div 
          animate={{ y: [0, 800], opacity: [0, 1, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear", delay: 2 }}
          className="absolute left-[60%] top-0 w-[1px] h-48 bg-gradient-to-b from-transparent via-purple-500 to-transparent" 
        />
        <motion.div 
          animate={{ x: [0, 1000], opacity: [0, 1, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear", delay: 1 }}
          className="absolute top-[40%] left-0 h-[1px] w-64 bg-gradient-to-r from-transparent via-brand to-transparent" 
        />
      </div>
    </div>
  );
}
