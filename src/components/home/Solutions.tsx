"use client";
import { motion } from "framer-motion";
import { ArrowRight, Code, Shield, Network } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const SERVICES = [
  {
    title: "Software Engineering",
    desc: "Elite full-stack teams building scalable enterprise platforms and cloud-native applications.",
    icon: Code,
    image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" // Modern devs coding
  },
  {
    title: "AI & Data Solutions",
    desc: "Transforming enterprise data into actionable intelligence with custom LLMs and RAG architectures.",
    icon: Network,
    image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" // Server/AI visualization
  },
  {
    title: "Cybersecurity",
    desc: "Securing mission-critical infrastructure with zero-trust architecture and proactive threat hunting.",
    icon: Shield,
    image: "https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" // Cyber dashboard
  }
];

export function Solutions() {
  return (
    <section className="py-32 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold font-heading text-white mb-4">Enterprise Solutions</h2>
            <p className="text-xl text-white/60 max-w-2xl">We provide highly skilled professionals that integrate seamlessly into your business to deliver measurable outcomes.</p>
          </div>
          <Link href="/solutions" className="text-white hover:text-primary transition-colors flex items-center font-bold tracking-widest uppercase text-sm">
            View All Capabilities <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SERVICES.map((srv, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="group relative overflow-hidden rounded-2xl bg-card border border-white/10"
            >
              {/* Image Reveal */}
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-background/40 z-10 group-hover:bg-transparent transition-colors duration-500" />
                <Image 
                  src={srv.image}
                  alt={srv.title}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                />
                <srv.icon className="absolute bottom-6 left-6 w-10 h-10 text-white z-20 group-hover:text-primary transition-colors duration-500" />
              </div>
              
              {/* Content */}
              <div className="p-8 relative z-20 bg-card">
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">{srv.title}</h3>
                <p className="text-white/60 mb-8 h-16">{srv.desc}</p>
                
                {/* Hover Reveal CTA */}
                <div className="flex items-center text-primary font-bold overflow-hidden">
                  <span className="translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 flex items-center">
                    Read More <ArrowRight className="ml-2 w-4 h-4" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
