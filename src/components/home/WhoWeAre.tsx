"use client";
import { motion } from "framer-motion";

export function WhoWeAre() {
  return (
    <section className="py-32 bg-background relative">
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-sm font-bold tracking-[0.2em] uppercase text-accent mb-12"
        >
          Who We Are
        </motion.p>

        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-4xl md:text-5xl lg:text-7xl font-bold font-heading leading-[1.2] text-white"
        >
          We don't just supply talent. <br className="hidden md:block" />
          <span className="text-white/40">We engineer the elite teams that build the future of your enterprise.</span>
        </motion.h2>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-white/10 pt-16">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Precision Engineering</h3>
            <p className="text-white/60 leading-relaxed text-lg">
              Our approach is rooted in technical excellence. We embed deeply into your architecture to understand not just what you are building, but why.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Global Delivery</h3>
            <p className="text-white/60 leading-relaxed text-lg">
              Seamlessly deploy pre-vetted, high-performing squads across time zones, ensuring continuous innovation and zero downtime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
