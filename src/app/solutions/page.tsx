"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import dynamic from "next/dynamic";
import { Footer } from "@/components/layout/Footer";
import { 
  Network, Shield, Cloud, Brain, Users, Activity, ArrowRight, ChevronDown 
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

// Dynamically import the WebGL ecosystem to keep it out of the initial bundle
const DigitalEcosystem = dynamic(
  () => import("@/components/solutions/DigitalEcosystem"),
  { ssr: false } // Disable SSR for Three.js
);

// -------------------------------------------------------------
// EDITORIAL CONTENT CONFIGURATION
// -------------------------------------------------------------
const SOLUTIONS = [
  {
    id: "talent",
    title: "Technology Talent",
    subtitle: "Engineering teams that build tomorrow.",
    description: "We orchestrate elite, highly specialized engineering squads precisely matched to your architectural demands. Our proprietary vetting engine ensures you only meet the top 1% of global technical talent.",
    capabilities: ["Dedicated Agile Squads", "Contract-to-Hire Models", "Global Follow-the-Sun Delivery", "Technical Architecture Leadership"],
    icon: Network,
    variant: "left",
    stats: "Top 1% Global Talent"
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    subtitle: "Absolute protection in a compromised world.",
    description: "Enterprise-grade defensive architectures designed to withstand advanced persistent threats. We build Zero Trust environments that protect your most critical assets without bottlenecking performance.",
    capabilities: ["Zero Trust Architecture", "Cloud Security Posture", "Penetration Testing & Red Teaming", "Compliance & Threat Intelligence"],
    icon: Shield,
    variant: "center",
    stats: "24/7 Threat Monitoring"
  },
  {
    id: "cloud",
    title: "Cloud Engineering",
    subtitle: "Limitless scale. Zero friction.",
    description: "Cloud-native architectures engineered for absolute resilience. From massive data migrations to serverless microservices, we build infrastructure that scales effortlessly while optimizing continuous expenditure.",
    capabilities: ["AWS, Azure & GCP Migrations", "Serverless Architectures", "Kubernetes Orchestration", "FinOps & Cost Optimization"],
    icon: Cloud,
    variant: "split",
    stats: "99.99% Guaranteed Uptime"
  },
  {
    id: "ai",
    title: "Data & AI",
    subtitle: "Intelligence woven into your core.",
    description: "Transform raw data into a predictive engine. We deploy proprietary machine learning models and enterprise LLM orchestrations that fundamentally alter how your organization makes automated decisions.",
    capabilities: ["Enterprise LLM Deployments", "Predictive Analytics Models", "Data Lakehouse Architectures", "Real-time Processing Pipelines"],
    icon: Brain,
    variant: "right",
    stats: "300% ROI on AI Integrations"
  },
  {
    id: "workforce",
    title: "Workforce Strategy",
    subtitle: "Aligning human capital with digital ambition.",
    description: "Beyond staffing, we analyze and restructure your entire engineering topology. We identify skill deficits, optimize team structures, and implement continuous upskilling frameworks for sustainable innovation.",
    capabilities: ["Engineering Topology Audits", "Upskilling & Training Academies", "Resource Forecasting", "Agile Transformation Coaching"],
    icon: Users,
    variant: "diagonal",
    stats: "40% Faster Delivery Cycles"
  },
  {
    id: "transformation",
    title: "Business Transformation",
    subtitle: "The digital climax of your enterprise.",
    description: "A complete orchestration of technology, talent, and process. We guide legacy enterprises through massive digital transformations, ensuring technical supremacy in an increasingly aggressive market.",
    capabilities: ["Legacy Modernization", "Digital Twin Operations", "Automated Workflows", "Executive Technology Advisory"],
    icon: Activity,
    variant: "climax",
    stats: "Enterprise-Wide Agility"
  }
];

// -------------------------------------------------------------
// REUSABLE EDITORIAL SECTION COMPONENT
// -------------------------------------------------------------
function EditorialSolutionSection({ data, index }: { data: typeof SOLUTIONS[0], index: number }) {
  const sectionRef = useRef<HTMLElement>(null);
  const Icon = data.icon;
  
  // Track scroll position of this specific section for subtle background depth
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // A very subtle scale effect on the entire section container
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.97, 1, 0.97]);
  // A subtle opacity fade in/out so it gracefully enters and exits
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  // Framer Motion variants for professional staggered typography animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.15, delayChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8 } }
  };

  return (
    <motion.section 
      ref={sectionRef}
      style={{ opacity, scale }}
      // Replaced the negative margin overlapping with proper vertical padding and min-height 
      // so content never clashes, ensuring a highly systematic and readable layout.
      className="relative min-h-screen py-32 md:py-48 flex items-center justify-center z-10 overflow-hidden"
    >
      <div 
        className={cn(
          "container mx-auto px-4 md:px-12 max-w-7xl w-full flex flex-col gap-16 md:gap-24",
          // Layout Variants mapped clearly without forcing unnatural overlapping
          data.variant === "left" && "md:flex-row items-center",
          data.variant === "right" && "md:flex-row-reverse items-center",
          data.variant === "center" && "items-center text-center max-w-5xl",
          data.variant === "split" && "md:flex-row items-start justify-between",
          data.variant === "diagonal" && "items-end text-right",
          data.variant === "climax" && "items-center text-center"
        )}
      >
        
        {/* Content Block with Staggered Animation */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className={cn("flex-1 space-y-10", (data.variant === "center" || data.variant === "climax") ? "mx-auto" : "max-w-2xl")}
        >
          <div className="space-y-6">
            <motion.h2 
              variants={itemVariants}
              className={cn(
                "text-5xl sm:text-6xl md:text-8xl font-bold font-heading tracking-tight leading-[1.1]",
                data.variant === "climax" ? "text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 drop-shadow-[0_0_40px_rgba(255,255,255,0.3)]" : "text-white"
              )}
            >
              {data.title}
            </motion.h2>
            <motion.h3 
              variants={itemVariants}
              className="text-2xl md:text-4xl font-light text-primary tracking-wide"
            >
              {data.subtitle}
            </motion.h3>
          </div>
          
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-2xl text-white/70 leading-relaxed font-light"
          >
            {data.description}
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className={cn("pt-6 flex flex-wrap gap-4", (data.variant === "center" || data.variant === "climax") ? "justify-center" : (data.variant === "diagonal" ? "justify-end" : "justify-start"))}
          >
            {data.capabilities.map((cap, i) => (
              <span key={i} className="px-5 py-2.5 rounded-full border border-white/15 bg-white/[0.03] text-sm md:text-base text-white/80 backdrop-blur-md shadow-[0_0_20px_rgba(0,0,0,0.2)]">
                {cap}
              </span>
            ))}
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className={cn("pt-10", (data.variant === "center" || data.variant === "climax") ? "flex justify-center" : "")}
          >
            <Link href="/contact" className="group inline-flex items-center space-x-3 text-primary hover:text-white transition-colors">
              <span className="font-semibold tracking-[0.15em] uppercase text-sm md:text-base">Explore Capabilities</span>
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Visual Anchor Block (Glass Panel) */}
        {data.variant !== "climax" && (
          <div className="flex-1 w-full md:w-auto flex justify-center mt-16 md:mt-0 relative">
            {/* Subtle animated mini-transition line connecting visually to the background ecosystem */}
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              whileInView={{ height: 150, opacity: 1 }}
              viewport={{ once: false, margin: "-10%" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className={cn(
                "absolute -top-48 w-[1px] bg-gradient-to-b from-transparent via-primary/50 to-transparent",
                data.variant === "diagonal" ? "right-1/4" : "left-1/2"
              )}
            />

            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-2xl p-10 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col sm:flex-row items-center sm:items-start gap-8 group"
            >
              <div className="w-20 h-20 shrink-0 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-500">
                <Icon className="w-10 h-10 text-primary group-hover:text-white transition-colors duration-500" />
              </div>
              <div className="flex flex-col text-center sm:text-left justify-center">
                <span className="text-sm font-semibold tracking-[0.2em] text-white/40 uppercase mb-2">KiaraTech Edge</span>
                <span className="text-2xl md:text-3xl font-bold text-white leading-tight">{data.stats}</span>
              </div>
              {/* Internal subtle glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            </motion.div>
          </div>
        )}

      </div>
    </motion.section>
  );
}

// -------------------------------------------------------------
// MAIN PAGE EXPORT
// -------------------------------------------------------------
export default function SolutionsPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Global scroll tracker mapped to the WebGL camera orbit
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothScroll = useSpring(scrollYProgress, { damping: 20, stiffness: 40 });

  return (
    <div ref={containerRef} className="relative w-full bg-[#020617] selection:bg-primary/30">
      
      {/* Background WebGL Ecosystem */}
      <DigitalEcosystem scrollProgress={smoothScroll} />

      {/* Intro Header */}
      <div className="relative z-10 pt-48 pb-10 container mx-auto px-4 md:px-8 min-h-screen flex flex-col justify-center items-center">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
          }}
          className="text-center max-w-5xl mx-auto"
        >
          <motion.h1 
            variants={{
              hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
              visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1 } }
            }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold font-heading mb-10 text-white tracking-tight leading-[1.1]"
          >
            Digital Ecosystem
          </motion.h1>
          <motion.p 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } }
            }}
            className="text-2xl md:text-4xl text-white/60 font-light leading-relaxed max-w-4xl mx-auto"
          >
            We architect, engineer, and orchestrate enterprise technology solutions that scale across the globe.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
            className="mt-32 flex flex-col items-center justify-center space-y-6"
          >
            <span className="text-sm font-semibold tracking-[0.3em] text-white/40 uppercase">Scroll to Explore</span>
            <motion.div animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
              <ChevronDown className="text-primary/60 w-8 h-8" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* The 6 Editorial Solutions with strict spacing to prevent overlapping text */}
      <div className="relative z-10">
        {SOLUTIONS.map((sol, index) => (
          <EditorialSolutionSection key={sol.id} data={sol} index={index} />
        ))}
      </div>

      {/* Climax Final Vision & CTA */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-20%" }}
        className="relative z-20 min-h-[80vh] flex flex-col justify-center items-center border-t border-white/5 bg-gradient-to-b from-transparent to-[#020617]/90"
      >
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-10 tracking-tight leading-[1.1]">Let's Build the Future Together</h2>
          <p className="text-2xl text-white/50 mb-16 font-light leading-relaxed">
            Ready to integrate your enterprise into the KiaraTech digital ecosystem? Schedule an architectural discovery call today.
          </p>
          <Link href="/contact" className="inline-flex h-16 items-center justify-center rounded-full bg-primary px-12 text-xl font-bold text-white hover:bg-primary/90 transition-all shadow-[0_0_40px_rgba(14,165,233,0.3)] hover:shadow-[0_0_60px_rgba(14,165,233,0.5)] hover:-translate-y-2">
            Initiate Partnership
          </Link>
        </div>
      </motion.section>

      {/* Transparent Glassmorphism Footer integrated into the ecosystem */}
      <div className="relative z-20">
        <Footer transparent />
      </div>

    </div>
  );
}
