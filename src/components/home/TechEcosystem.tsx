"use client";
import { motion } from "framer-motion";
import { Database, Cloud, Shield, Bot, Code2, Cpu } from "lucide-react";

const TECH_STACK = [
  { name: "Artificial Intelligence", icon: Bot, desc: "LLMs, RAG, Machine Learning" },
  { name: "Cloud Architecture", icon: Cloud, desc: "AWS, Azure, Kubernetes" },
  { name: "Cybersecurity", icon: Shield, desc: "Zero Trust, Pen Testing" },
  { name: "Data Engineering", icon: Database, desc: "Snowflake, Databricks, pgvector" },
  { name: "Software Engineering", icon: Code2, desc: "Next.js, React, Node, Python" },
  { name: "DevOps & Automation", icon: Cpu, desc: "CI/CD, Terraform, Ansible" },
];

export function TechEcosystem() {
  return (
    <section className="py-32 bg-secondary/20 relative border-y border-white/5">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-6xl font-bold font-heading mb-6 text-white">Technology Ecosystem</h2>
          <p className="text-xl text-white/60">Mastery across the modern enterprise stack.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECH_STACK.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative glass-panel p-8 rounded-2xl border-white/5 hover:border-primary/50 transition-colors cursor-crosshair overflow-hidden"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <tech.icon className="w-12 h-12 text-primary mb-6 relative z-10 group-hover:scale-110 transition-transform duration-500" />
              <h3 className="text-2xl font-bold text-white mb-2 relative z-10">{tech.name}</h3>
              <p className="text-white/50 relative z-10 font-medium">{tech.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
