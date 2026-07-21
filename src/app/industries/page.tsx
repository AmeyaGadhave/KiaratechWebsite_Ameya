"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { ReactLenis } from "lenis/react";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";

const DigitalInfrastructure = dynamic(
  () => import("@/components/industries/DigitalInfrastructure"),
  { ssr: false }
);

// -------------------------------------------------------------
// NARRATIVE CONTENT CONFIGURATION
// Separating content into Highlights and Supporting text
// for a richer editorial reveal without inventing fake metrics.
// -------------------------------------------------------------
const INDUSTRIES = [
  { 
    id: "01",
    name: 'Banking & Finance', 
    highlight: 'Secure financial technology and intelligent operations.',
    supporting: 'Architecting platforms that handle massive transaction volumes with zero-trust security and predictive intelligence.',
    variant: "left",
    image: "/images/industries/banking.png"
  },
  { 
    id: "02",
    name: 'Healthcare', 
    highlight: 'Digital transformation, AI diagnostics & enterprise automation.',
    supporting: 'Enabling next-generation patient care through highly scalable, compliant cloud infrastructure.',
    variant: "right",
    image: "/images/industries/healthcare.png"
  },
  { 
    id: "03",
    name: 'Manufacturing', 
    highlight: 'Industry 4.0 automation and supply chain intelligence.',
    supporting: 'Building digital twins that optimize global logistics and manufacturing output in real-time.',
    variant: "center",
    image: "/images/industries/manufacturing.png"
  },
  { 
    id: "04",
    name: 'Retail', 
    highlight: 'Omnichannel commerce and customer intelligence.',
    supporting: 'Predictive data architectures that anticipate consumer behavior and unify global retail operations.',
    variant: "left",
    image: "/images/industries/retail.png"
  },
  { 
    id: "05",
    name: 'Government', 
    highlight: 'Secure digital infrastructure and citizen-centric platforms.',
    supporting: 'Modernizing legacy public sector systems with highly resilient, accessible, and secure cloud environments.',
    variant: "right",
    image: "/images/industries/government.png"
  },
  { 
    id: "06",
    name: 'Energy', 
    highlight: 'Smart grid analytics and sustainable infrastructure.',
    supporting: 'Processing vast telemetry arrays to optimize energy distribution and reduce operational carbon footprints.',
    variant: "center",
    image: "/images/industries/energy.png"
  },
  { 
    id: "07",
    name: 'Automotive', 
    highlight: 'Connected mobility and automated manufacturing.',
    supporting: 'Powering the software-defined vehicle era with continuous deployment pipelines and edge AI.',
    variant: "left",
    image: "/images/industries/automotive.png"
  },
  { 
    id: "08",
    name: 'Technology', 
    highlight: 'Cloud-native engineering and AI innovation.',
    supporting: 'Pushing the absolute boundaries of what is possible in distributed computing and large-scale model orchestration.',
    variant: "climax",
    image: "/images/industries/technology.png"
  }
];

// -------------------------------------------------------------
// EDITORIAL SCENE COMPONENT
// -------------------------------------------------------------
function EditorialScene({ data }: { data: typeof INDUSTRIES[0] }) {
  const sectionRef = useRef<HTMLElement>(null);
  
  // Track scroll position of this specific scene
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // A graceful, cinematic crossfade. The opacity peaks exactly in the center of the screen.
  const opacity = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0, 1, 1, 0]);
  const yOffset = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2, delayChildren: 0.1 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, filter: "blur(10px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.2 } }
  };

  return (
    <motion.section 
      ref={sectionRef}
      style={{ opacity }}
      className="relative min-h-[120vh] flex items-center justify-center z-10 pointer-events-none"
    >
      {/* The WebGL background provides the visual volume. 
          This container only holds the elegant typography. */}
      <motion.div 
        style={{ y: yOffset }}
        className={cn(
          "container mx-auto px-4 md:px-16 max-w-7xl w-full pointer-events-auto flex flex-col-reverse md:flex-row gap-12 lg:gap-24 items-center",
          data.variant === "left" && "md:flex-row", // Text Left, Image Right
          data.variant === "right" && "md:flex-row-reverse text-right", // Text Right, Image Left
          data.variant === "center" && "md:flex-row justify-center", // Side by Side
          data.variant === "climax" && "md:flex-row-reverse justify-center" // Side by Side
        )}
      >
        {/* TEXT CONTENT */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-20%" }} 
          className={cn(
            "flex flex-col gap-6 flex-1",
            data.variant === "right" ? "items-end" : "items-start"
          )}
        >
          {/* Subtle Scene Numbering */}
          <motion.div variants={itemVariants} className="flex items-center gap-4 opacity-50">
            {data.variant !== "right" && <div className="w-12 h-[1px] bg-white/30" />}
            <span className="text-sm font-mono tracking-widest text-primary">{data.id} / 08</span>
            {data.variant === "right" && <div className="w-12 h-[1px] bg-white/30" />}
          </motion.div>
          
          {/* Refined Typography Scale - Increased slightly */}
          <motion.h2 
            variants={itemVariants}
            className={cn(
              "text-5xl md:text-6xl lg:text-7xl font-light font-heading tracking-wide text-white leading-tight",
              data.variant === "climax" && "font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 drop-shadow-[0_0_40px_rgba(255,255,255,0.3)]"
            )}
          >
            {data.name}
          </motion.h2>
          
          {/* Primary Highlight */}
          <motion.p 
            variants={itemVariants}
            className="text-2xl md:text-3xl text-white/90 leading-relaxed font-light tracking-wide mt-4"
          >
            {data.highlight}
          </motion.p>

          {/* Secondary Supporting Reveal */}
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-white/50 leading-relaxed font-light max-w-lg mt-2"
          >
            {data.supporting}
          </motion.p>
        </motion.div>

        {/* AI IMAGE */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.3 }}
          viewport={{ once: false, margin: "-20%" }}
          className="flex-1 w-full relative h-[250px] md:h-[350px] lg:h-[400px] rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/5"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#020406] via-transparent to-[#020406]/30 z-10 opacity-80" />
          <Image 
            src={data.image} 
            alt={`${data.name} AI Visualization`} 
            fill 
            className="object-cover opacity-70 mix-blend-screen scale-105" 
          />
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

// -------------------------------------------------------------
// MAIN PAGE EXPORT
// -------------------------------------------------------------
export default function IndustriesPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Global scroll tracker mapped to the WebGL choreography
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothScroll = useSpring(scrollYProgress, { damping: 20, stiffness: 40 });

  return (
    <ReactLenis root options={{ lerp: 0.05, smoothWheel: true }}>
      <div ref={containerRef} className="relative w-full bg-[#020406] selection:bg-primary/30">
        
        {/* PREMIUM WEBGL ECOSYSTEM (The Hero) */}
        <DigitalInfrastructure scrollProgress={smoothScroll} />

        {/* EXHIBITION ENTRANCE */}
        <div className="relative z-10 pt-48 pb-10 container mx-auto px-4 md:px-12 min-h-screen flex flex-col justify-center items-start">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
            }}
            className="max-w-4xl"
          >
            <motion.div 
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0, transition: { duration: 1.2 } }
              }}
              className="flex items-center gap-4 mb-12"
            >
              <span className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">Digital Infrastructure</span>
              <div className="w-16 h-[1px] bg-primary/50" />
            </motion.div>

            <motion.h1 
              variants={{
                hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
                visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.5 } }
              }}
              className="text-6xl md:text-8xl font-light font-heading mb-10 text-white tracking-tight leading-[1.05]"
            >
              Industries <br />
              <span className="font-bold">We Serve.</span>
            </motion.h1>

            <motion.p 
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 1.5 } }
              }}
              className="text-xl md:text-2xl text-white/50 font-light leading-relaxed max-w-2xl"
            >
              We engineer the invisible architecture operating beneath global enterprise sectors. Explore the ecosystem.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5, duration: 1 }}
              className="mt-32 flex items-center space-x-6"
            >
              <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}>
                <ChevronDown className="text-primary/60 w-6 h-6" />
              </motion.div>
              <span className="text-xs font-medium tracking-[0.2em] text-white/30 uppercase">Enter Exhibition</span>
            </motion.div>
          </motion.div>
        </div>
        
        {/* EDITORIAL NARRATIVE FLOW */}
        <div className="relative z-10">
          {INDUSTRIES.map((ind) => (
            <EditorialScene key={ind.id} data={ind} />
          ))}
        </div>

        {/* TRANSPARENT FOOTER */}
        <div className="relative z-20">
          <Footer transparent />
        </div>

      </div>
    </ReactLenis>
  );
}
