"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Industries() {
  const industries = [
    { name: "Financial Services", bg: "https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2" },
    { name: "Healthcare & Life Sciences", bg: "https://images.pexels.com/photos/3825586/pexels-photo-3825586.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2" },
    { name: "Manufacturing & Supply Chain", bg: "https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2" }
  ];

  return (
    <section className="bg-background">
      {industries.map((ind, i) => (
        <div key={i} className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden group sticky top-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 group-hover:scale-105 opacity-40 grayscale group-hover:grayscale-0"
            style={{ backgroundImage: `url(${ind.bg})` }}
          />
          <div className="absolute inset-0 bg-background/80 group-hover:bg-background/40 transition-colors duration-700" />
          
          <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-bold font-heading text-white mb-8 drop-shadow-2xl"
            >
              {ind.name}
            </motion.h2>
            <Link href="/industries" className="opacity-0 translate-y-10 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 glass-panel px-8 py-4 rounded-full text-white font-bold flex items-center">
              Explore Industry Solutions <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      ))}
    </section>
  );
}
