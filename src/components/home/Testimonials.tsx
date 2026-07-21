"use client";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-32 bg-background relative border-y border-white/5">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl text-center">
        <Quote className="w-16 h-16 text-primary/40 mx-auto mb-12" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold font-heading text-white leading-tight mb-12">
            "KiaraTech didn't just augment our team. They <span className="gradient-text">architected the entire cloud migration strategy</span> and delivered it flawlessly."
          </h2>
          <div className="flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-secondary/50 mb-4 overflow-hidden border-2 border-white/10">
               {/* Placeholder for avatar */}
               <img src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2" alt="Executive" className="w-full h-full object-cover grayscale" />
            </div>
            <p className="text-white font-bold text-xl">Sarah Jenkins</p>
            <p className="text-white/50">Chief Technology Officer, GlobalFin</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
