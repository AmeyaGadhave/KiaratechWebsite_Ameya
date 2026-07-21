export default function CaseStudiesPage() {
  return (
    <div className="pt-32 pb-24 container mx-auto px-4 md:px-8 min-h-[70vh]">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Case Studies</h1>
        <p className="text-xl text-muted-foreground mb-12">
          Discover how we've transformed leading enterprises globally.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="group overflow-hidden rounded-xl border border-border bg-card cursor-pointer">
            <div className="h-48 bg-secondary/50 group-hover:bg-primary/10 transition-colors flex items-center justify-center">
              <span className="text-muted-foreground font-medium">Enterprise Project {item}</span>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-3">Digital Transformation for Fortune 500</h3>
              <p className="text-muted-foreground mb-4">Reduced time-to-market by 40% through agile team integration.</p>
              <span className="text-primary font-bold group-hover:underline">Read full study &rarr;</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
