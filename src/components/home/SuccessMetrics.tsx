"use client";
import { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

function Counter({ from, to, duration = 2 }: { from: number, to: number, duration?: number }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = from;
      const end = to;
      const totalMilSecDur = duration * 1000;
      const incrementTime = (totalMilSecDur / end) * 2;

      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start >= end) clearInterval(timer);
      }, incrementTime);
      
      return () => clearInterval(timer);
    }
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{count}</span>;
}

export function SuccessMetrics() {
  return (
    <section className="py-32 relative bg-background overflow-hidden border-b border-white/5">
      {/* Mesh Gradient Background */}
      <div className="absolute inset-0 bg-primary/5" />
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-accent/20 blur-[150px] rounded-full -translate-y-1/2 mix-blend-screen pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-primary/20 blur-[150px] rounded-full -translate-y-1/2 mix-blend-screen pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-white/10">
          {[
            { num: 500, suffix: "+", label: "Enterprise Projects" },
            { num: 98, suffix: "%", label: "Retention Rate" },
            { num: 48, suffix: "h", label: "Avg. Placement Time" },
            { num: 12, suffix: "", label: "Global Offices" }
          ].map((metric, i) => (
            <div key={i} className="px-4">
              <div className="text-5xl md:text-7xl font-bold font-heading text-white mb-4 drop-shadow-lg">
                <Counter from={0} to={metric.num} />{metric.suffix}
              </div>
              <div className="text-white/70 font-medium text-lg">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
