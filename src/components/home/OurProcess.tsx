"use client";
import { motion } from "framer-motion";

export function OurProcess() {
  const steps = [
    { num: "01", title: "Discovery & Architecture", desc: "We analyze your enterprise requirements and architect a scalable technology solution." },
    { num: "02", title: "Talent Curation", desc: "Our AI-driven ATS identifies and vets the top 1% of specialized engineering talent globally." },
    { num: "03", title: "Integration & Delivery", desc: "Engineers embed into your workflows, delivering high-quality code and digital transformation." },
    { num: "04", title: "Scale & Optimize", desc: "Continuous performance monitoring, scaling teams up or down based on project demands." }
  ];

  return (
    <section className="py-32 bg-secondary/30 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <h2 className="text-4xl md:text-6xl font-bold font-heading text-white mb-20 text-center">Our Methodology</h2>
        
        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active`}
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-lg shadow-primary/40 relative z-10">
                <span className="text-xs font-bold">{step.num}</span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl glass-card hover:border-primary/50 transition-colors">
                <h3 className="font-bold text-2xl text-white mb-2">{step.title}</h3>
                <p className="text-white/60">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
