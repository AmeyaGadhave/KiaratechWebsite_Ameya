"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Footer } from "@/components/layout/Footer";
import { ChevronDown } from "lucide-react";

const FAQS = [
  { question: "What services does KiaraTech Solutions provide?", answer: "We specialize in elite technology staffing, AI implementation, cloud architecture, and cybersecurity consulting for enterprise clients." },
  { question: "Which industries do you serve?", answer: "Our primary focus spans Financial Services, Healthcare & Life Sciences, Manufacturing, and large-scale Retail enterprises." },
  { question: "Do you provide contract and full-time hiring?", answer: "Yes. We offer flexible models including dedicated agile squads, contract-to-hire, and direct full-time placements." },
  { question: "What technologies do your consultants specialize in?", answer: "Our talent pool deeply specializes in Next.js/React, Python, AWS/Azure architectures, Databricks, Snowflake, and LLM orchestration." },
  { question: "How quickly can you provide resources?", answer: "Thanks to our proprietary AI-assisted matching engine, we typically present fully vetted elite candidates within 48 to 72 hours." },
  { question: "Do you provide global staffing services?", answer: "Yes. We operate across 12 global offices to ensure true follow-the-sun delivery and seamless integration across time zones." },
  { question: "How does your recruitment process work?", answer: "We conduct rigorous, multi-stage technical and architectural interviews before any candidate is ever introduced to a client." },
  { question: "How can I schedule a consultation?", answer: "You can book a strategy session instantly via our Contact page or by selecting 'Partner With Us' in our main navigation." },
  { question: "Can candidates apply directly through the website?", answer: "Absolutely. Our Careers portal features an integrated ATS where candidates can review full JDs and upload their resumes." },
  { question: "How can enterprises partner with KiaraTech?", answer: "We begin with a thorough architecture and talent discovery call to understand your exact engineering deficits and goals." },
];

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Background Video Crossfade logic
  // V1 is the base layer, always on.
  // V2 fades in between 25% and 40% scroll.
  const opacityV2 = useTransform(scrollYProgress, [0.25, 0.4], [0, 1]);
  // V3 fades in between 65% and 80% scroll.
  const opacityV3 = useTransform(scrollYProgress, [0.65, 0.8], [0, 1]);

  // Subtle parallax/zoom on the base background to make it feel alive
  const scaleBg = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <div ref={containerRef} className="relative w-full bg-background">
      
      {/* -------------------------------------------------------------
          FIXED CINEMATIC BACKGROUND
      ------------------------------------------------------------- */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
        
        {/* V1: Base Tech / Infra Room */}
        <motion.div style={{ scale: scaleBg }} className="absolute inset-0 w-full h-full">
          <img
            className="w-full h-full object-cover"
            src="https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2"
            alt="Office 1"
          />
        </motion.div>

        {/* V2: Developers / Engineering Collaboration */}
        <motion.div style={{ opacity: opacityV2, scale: scaleBg }} className="absolute inset-0 w-full h-full">
          <img
            className="w-full h-full object-cover"
            src="https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2"
            alt="Office 2"
          />
        </motion.div>

        {/* V3: Enterprise / Glass Office */}
        <motion.div style={{ opacity: opacityV3, scale: scaleBg }} className="absolute inset-0 w-full h-full">
          <img
            className="w-full h-full object-cover"
            src="https://images.pexels.com/photos/3825586/pexels-photo-3825586.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2"
            alt="Office 3"
          />
        </motion.div>

        {/* Permanent Dark & Blur Overlays to ensure text priority */}
        <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px]" />
        
        {/* Soft Ambient Glows */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-accent/10 blur-[150px] rounded-full mix-blend-screen" />
      </div>

      {/* -------------------------------------------------------------
          SCROLLING CONTENT (Foreground)
      ------------------------------------------------------------- */}
      <div className="relative z-10 w-full">
        
        {/* Section 1: Hero */}
        <section className="min-h-screen flex items-center justify-center pt-20">
          <div className="container mx-auto px-4 md:px-8 text-center max-w-5xl">
            <motion.h1 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold font-heading text-white tracking-tight mb-8"
            >
              Engineering the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-white">Enterprise</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 1 }}
              className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto font-light leading-relaxed"
            >
              We are a modern technology consulting and workforce solutions company building high-performing teams across technology, AI, and cybersecurity.
            </motion.p>
          </div>
        </section>

        {/* Section 2: Who We Are (Typography focused) */}
        <section className="min-h-screen flex items-center">
          <div className="container mx-auto px-4 md:px-8">
            <div className="max-w-4xl">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-8"
              >
                Who We Are
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="text-4xl md:text-5xl lg:text-7xl font-bold font-heading text-white leading-tight mb-12"
              >
                We bridge the gap between profound ambition and execution.
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-xl md:text-2xl text-white/60 leading-relaxed font-light"
              >
                Our foundation is built on the belief that technology alone does not solve problems—elite engineering teams do. By deeply embedding into your architecture and culture, we curate and deploy the exact specialized talent needed to accelerate digital transformation.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Section 3: Mission & Vision (Glass Panels) */}
        <section className="min-h-screen flex flex-col justify-center py-32">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="glass-panel p-10 md:p-16 rounded-3xl"
              >
                <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-6">Our Mission</h3>
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-snug">
                  To empower global enterprises by seamlessly integrating exceptional talent and transformative technologies.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="glass-panel p-10 md:p-16 rounded-3xl mt-0 md:mt-24"
              >
                <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-accent mb-6">Our Vision</h3>
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-snug">
                  To be the world's most trusted partner in workforce strategy, setting the gold standard for engineering excellence.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section 4: Core Values (Glass Panels) */}
        <section className="min-h-[120vh] flex flex-col justify-center py-32">
          <div className="container mx-auto px-4 md:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-4xl md:text-6xl font-bold font-heading text-white mb-20 text-center"
            >
              Our Core Values
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Enterprise Quality", desc: "We deliver uncompromising excellence and rigorous quality assurance in every placement, architecture, and project." },
                { title: "Speed to Market", desc: "Our proprietary AI-assisted recruiting systems ensure rapid turnaround times without ever sacrificing engineering quality." },
                { title: "Strategic Partnership", desc: "We don't transact; we transform. We build decade-long relationships driven by alignment with your core business outcomes." }
              ].map((value, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.2, duration: 0.6 }}
                  className="glass-card p-10 rounded-2xl group hover:border-primary/50 transition-colors"
                >
                  <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-primary transition-colors">{value.title}</h3>
                  <p className="text-white/60 leading-relaxed text-lg">{value.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Why Clients Choose Us (Typography focused) */}
        <section className="min-h-screen flex items-center py-32">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="text-4xl md:text-6xl font-bold font-heading text-white mb-8"
                >
                  Why Global Leaders Choose KiaraTech
                </motion.h2>
              </div>
              <div className="space-y-12">
                {[
                  { title: "Deep Domain Expertise", desc: "Our leadership consists of former enterprise CTOs and architects. We speak the language of scale." },
                  { title: "The Top 1% of Talent", desc: "We aggressively filter candidates through multi-stage technical architecture interviews and behavioral assessments." },
                  { title: "Security & Compliance First", desc: "Every solution we deliver respects the stringent regulatory and zero-trust security demands of Fortune 500 environments." }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                  >
                    <h4 className="text-2xl font-bold text-white mb-3">{item.title}</h4>
                    <p className="text-xl text-white/60 font-light">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Future Vision */}
        <section className="min-h-screen flex flex-col justify-center text-center py-32">
          <div className="container mx-auto px-4 md:px-8 max-w-4xl">
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="text-5xl md:text-7xl font-bold font-heading text-white mb-10"
            >
              Building the <span className="gradient-text">Future</span> Together
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2, duration: 1 }}
              className="text-2xl text-white/60 font-light leading-relaxed"
            >
              Technology is merely the tool. The true catalyst for innovation is the brilliant human minds writing the code, designing the architecture, and securing the data. We are here to bring those minds to you.
            </motion.p>
          </div>
        </section>

        {/* Section 7: FAQ */}
        <section className="min-h-screen py-32 flex flex-col justify-center relative z-20 bg-background/40 backdrop-blur-sm border-t border-white/5">
          <div className="container mx-auto px-4 md:px-8 max-w-4xl">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-4xl md:text-6xl font-bold font-heading text-white mb-16 text-center drop-shadow-xl"
            >
              Frequently Asked Questions
            </motion.h2>

            <div className="space-y-4">
              {FAQS.map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-panel border border-white/10 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                    className="w-full px-8 py-6 flex items-center justify-between text-left focus:outline-none hover:bg-white/5 transition-colors"
                  >
                    <span className="text-xl font-bold text-white pr-8">{faq.question}</span>
                    <motion.div
                      animate={{ rotate: activeFaq === i ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="text-primary w-6 h-6 shrink-0" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {activeFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-8 pb-6 pt-0 text-white/60 text-lg leading-relaxed border-t border-white/5 mt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 8: Footer */}
        <div className="relative z-20 bg-background">
          <Footer />
        </div>

      </div>
    </div>
  );
}
