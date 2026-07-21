export function TrustedBy() {
  const logos = [
    "ACME Corp", "GlobalTech", "Nexus Data", "FinServe", "HealthAI", "CyberCore"
  ];

  return (
    <section className="py-20 border-b border-white/5 bg-background overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 pointer-events-none" />
      <div className="container mx-auto px-4 text-center relative z-10">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground mb-12">
          Trusted by forward-thinking enterprises
        </p>
        
        {/* Horizontal Marquee Effect */}
        <div className="flex overflow-hidden group">
          <div className="flex space-x-16 md:space-x-32 animate-marquee whitespace-nowrap min-w-full justify-around items-center opacity-50 hover:opacity-100 transition-opacity duration-500">
            {logos.map((logo, i) => (
              <span key={i} className="text-2xl md:text-3xl font-heading font-black text-white/80 hover:text-white transition-colors cursor-default">
                {logo}
              </span>
            ))}
             {/* Duplicate for seamless looping */}
             {logos.map((logo, i) => (
              <span key={`dup-${i}`} className="text-2xl md:text-3xl font-heading font-black text-white/80 hover:text-white transition-colors cursor-default">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
