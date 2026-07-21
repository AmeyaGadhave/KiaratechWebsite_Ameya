"use client";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function WhyKiaraTech() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 blur-[200px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold font-heading text-white mb-8 leading-tight"
            >
              Why Enterprise Leaders Choose Us
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-white/60 mb-12"
            >
              We don't just fill seats. We architect high-performing engineering squads that drive massive ROI and digital acceleration.
            </motion.p>
            
            <ul className="space-y-6">
              {[
                "Top 1% Global Engineering Talent",
                "Proprietary AI-Driven Matching Engine",
                "Seamless Cultural Integration",
                "Enterprise-Grade Security & Compliance"
              ].map((item, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                  className="flex items-center gap-4 text-lg text-white font-medium"
                >
                  <CheckCircle2 className="text-primary w-6 h-6 shrink-0" /> {item}
                </motion.li>
              ))}
            </ul>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] rounded-3xl overflow-hidden glass-panel border-white/10"
          >
             {/* Using a premium Pexels video for the Why Us visual */}
             <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-60"
                src="https://cdn.coverr.co/videos/coverr-coding-on-multiple-screens-4340/1080p.mp4"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="glass-card p-6 rounded-2xl">
                  <p className="text-white font-bold text-lg mb-2">"KiaraTech transformed our engineering velocity overnight."</p>
                  <p className="text-white/60 text-sm">— CTO, Global Financial Services Client</p>
                </div>
              </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
