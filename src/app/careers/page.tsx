"use client";

import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";
import { ArrowRight, MapPin, Clock } from "lucide-react";
import { motion, useScroll } from "framer-motion";
import { ReactLenis } from "lenis/react";
import dynamic from "next/dynamic";

const FutureMomentum = dynamic(
  () => import("@/components/careers/FutureMomentum"),
  { ssr: false }
);

const JOBS = [
  { slug: 'frontend-developer', title: 'Frontend Developer', location: 'Remote', type: 'Full-time' },
  { slug: 'fullstack-developer', title: 'Full Stack Developer', location: 'New York, NY', type: 'Full-time' },
  { slug: 'software-engineer', title: 'Software Engineer', location: 'London, UK', type: 'Full-time' },
  { slug: 'business-analyst', title: 'Business Analyst', location: 'Remote', type: 'Contract' },
  { slug: 'scrum-master', title: 'Scrum Master', location: 'Austin, TX', type: 'Full-time' },
  { slug: 'automation-test-engineer', title: 'Automation Test Engineer', location: 'Remote', type: 'Full-time' },
];

const easing = [0.16, 1, 0.3, 1] as const;

export default function CareersPage() {
  const { scrollYProgress } = useScroll();

  return (
    <ReactLenis root options={{ lerp: 0.05, smoothWheel: true }}>
      <div className="relative min-h-screen pb-48 selection:bg-primary/30">
        
        {/* PREMIUM LAYERED BACKGROUND */}
        <FutureMomentum scrollProgress={scrollYProgress} />

        {/* HERO SECTION */}
        <div className="pt-48 pb-32 container mx-auto px-4 md:px-8">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
            }}
            className="text-center max-w-4xl mx-auto flex flex-col items-center"
          >
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 1, ease: easing } }
              }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-8 h-[1px] bg-primary" />
              <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Careers</span>
              <div className="w-8 h-[1px] bg-primary" />
            </motion.div>

            <motion.h1 
              variants={{
                hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
                visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease: easing } }
              }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold font-heading text-white tracking-tight leading-[1.1] mb-10 drop-shadow-sm"
            >
              Build the Future With Us
            </motion.h1>

            <motion.p 
              variants={{
                hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
                visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease: easing } }
              }}
              className="text-xl md:text-2xl text-white/50 leading-relaxed max-w-[700px] font-light"
            >
              Join KiaraTech Solutions and work alongside elite professionals on transformative enterprise projects.
            </motion.p>
          </motion.div>
        </div>

        {/* JOBS GRID SECTION */}
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {JOBS.map((job) => (
              <motion.div 
                key={job.slug}
                variants={{
                  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
                  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease: easing } }
                }}
                className="group relative p-10 rounded-3xl bg-white/[0.015] border border-white/5 hover:border-white/15 transition-all duration-700 overflow-hidden hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)] flex flex-col justify-between min-h-[300px]"
              >
                {/* Subtle blue bottom border illumination */}
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-primary/0 group-hover:bg-primary/30 transition-colors duration-700" />
                
                {/* Soft blue light underneath */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                <div className="relative z-10">
                  <h3 className="text-3xl font-bold text-white mb-8 leading-tight tracking-tight">{job.title}</h3>
                  <div className="flex flex-col gap-4 text-sm text-white/45 mb-10 font-light">
                    <span className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-primary" /> {job.location}
                    </span>
                    <span className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-primary" /> {job.type}
                    </span>
                  </div>
                </div>

                {/* Premium Button Container */}
                <div className="relative z-10 mt-auto">
                  <Link 
                    href={`/careers/${job.slug}`} 
                    className="group/btn relative w-full inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-primary to-blue-600 px-6 text-sm font-semibold text-white shadow-[0_0_20px_rgba(59,130,246,0.15)] hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-shadow overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                    <span className="relative z-10">View Role</span>
                    <ArrowRight className="relative z-10 ml-2 w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform duration-300" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      <div className="relative z-20">
        <Footer transparent />
      </div>
    </ReactLenis>
  );
}
