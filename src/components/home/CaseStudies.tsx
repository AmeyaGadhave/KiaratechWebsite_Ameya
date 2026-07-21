"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const STUDIES = [
  {
    title: "Global Cloud Migration",
    client: "Fortune 500 Bank",
    image: "https://images.pexels.com/photos/3368816/pexels-photo-3368816.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    title: "AI ATS Implementation",
    client: "Global Tech Enterprise",
    image: "https://images.pexels.com/photos/8386422/pexels-photo-8386422.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    title: "Zero-Trust Architecture",
    client: "Healthcare Provider",
    image: "https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  }
];

export function CaseStudies() {
  return (
    <section className="py-32 bg-secondary/10 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 mb-16">
        <h2 className="text-4xl md:text-6xl font-bold font-heading text-white">Impact Delivered</h2>
      </div>

      <div className="flex overflow-x-auto pb-16 px-4 md:px-8 space-x-8 snap-x snap-mandatory hide-scrollbar">
        {STUDIES.map((study, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            className="snap-center shrink-0 w-[85vw] md:w-[60vw] lg:w-[45vw] group relative h-[500px] rounded-3xl overflow-hidden cursor-pointer"
          >
            <Image 
              src={study.image}
              alt={study.title}
              fill
              className="object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
              <p className="text-primary font-bold tracking-widest uppercase mb-4">{study.client}</p>
              <h3 className="text-3xl md:text-5xl font-bold text-white mb-8">{study.title}</h3>
              <Link href="/case-studies" className="inline-flex items-center text-white font-bold group-hover:text-primary transition-colors">
                Read Case Study <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
