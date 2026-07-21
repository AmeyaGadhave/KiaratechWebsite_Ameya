"use client";
import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function CTA() {
  return (
    <section className="py-40 relative bg-background overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />
      <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-[80vw] h-[50vw] bg-primary/20 blur-[200px] rounded-[100%] pointer-events-none" />
      
      <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-bold font-heading text-white mb-8"
        >
          Ready to scale your <span className="gradient-text">engineering?</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-2xl text-white/60 mb-16"
        >
          Partner with KiaraTech to build the elite, high-performing teams your enterprise needs to dominate the future.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <Link href="/client" className={cn(buttonVariants({ size: "lg" }), "h-20 px-12 rounded-full text-xl shadow-[0_0_50px_rgba(var(--primary),0.4)] hover:shadow-[0_0_80px_rgba(var(--primary),0.6)] transition-all bg-primary hover:bg-primary/90 text-white font-bold")}>
            Book a Strategy Session <ArrowRight className="ml-3 w-6 h-6" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
