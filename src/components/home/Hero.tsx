"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight, BrainCircuit, Activity } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const HEADLINES = [
  "Building Teams That Build Tomorrow.",
  "Chosen Partner For Ai-First Digital Product Engineering in the UK.",
  "Powering Digital Transformation.",
  "The Future of Workforce Intelligence."
];

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % HEADLINES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* 4K Background Video Placeholder */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-30"
        src="https://cdn.coverr.co/videos/coverr-server-room-2875/1080p.mp4"
      />
      
      {/* Overlays */}
      <div className="absolute inset-0 bg-background/60" />
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      
      {/* Mouse Glow / Ambient Lighting */}
      <div className="absolute top-[20%] left-[20%] w-[40%] h-[40%] bg-primary/20 blur-[150px] rounded-full mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-[20%] right-[20%] w-[30%] h-[30%] bg-accent/20 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />

      {/* Floating Glass Panels (Background Elements) */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} 
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-[10%] hidden lg:flex glass-panel p-4 rounded-xl items-center gap-4 opacity-70"
      >
        <Activity className="text-accent" />
        <div>
          <p className="text-xs text-muted-foreground uppercase">System Status</p>
          <p className="text-sm font-bold">Optimal</p>
        </div>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }} 
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 left-[10%] hidden lg:flex glass-panel p-4 rounded-xl items-center gap-4 opacity-70"
      >
        <BrainCircuit className="text-primary" />
        <div>
          <p className="text-xs text-muted-foreground uppercase">AI Matching</p>
          <p className="text-sm font-bold">99.8% Accuracy</p>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8 px-6 py-2 glass-panel rounded-full border-white/10 flex items-center gap-3"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
          </span>
          <span className="text-sm font-medium tracking-wide uppercase text-white/90">Premium IT Consulting</span>
        </motion.div>

        <div className="h-[140px] md:h-[180px] lg:h-[220px] flex items-center justify-center w-full max-w-6xl">
          <AnimatePresence mode="wait">
            <motion.h1
              key={index}
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={cn(
                "font-bold font-heading tracking-tight leading-[1.1] text-white",
                index === 1
                  ? "text-5xl md:text-6xl lg:text-7xl"
                  : "text-5xl md:text-7xl lg:text-8xl"
              )}
            >
              {HEADLINES[index]}
            </motion.h1>
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="text-lg md:text-xl text-white/70 max-w-2xl mt-6 mb-12 font-light"
        >
          An award-winning digital experience powering enterprise innovation, AI transformation, and elite engineering talent globally.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto"
        >
          <Link href="/client" className={cn(buttonVariants({ size: "lg" }), "h-16 px-8 rounded-full text-lg shadow-[0_0_30px_rgba(var(--primary),0.3)] hover:shadow-[0_0_40px_rgba(var(--primary),0.5)] transition-all bg-primary hover:bg-primary/90 text-white")}>
            Partner With Us <ArrowRight className="ml-2" />
          </Link>
          <Link href="/solutions" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "h-16 px-8 rounded-full text-lg border-white/20 text-white hover:bg-white/10 glass-panel")}>
            Explore Solutions
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-gradient-to-b from-transparent via-white/50 to-transparent"
      />
    </section>
  );
}
