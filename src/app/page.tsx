import { Hero } from "@/components/home/Hero";
import { TrustedBy } from "@/components/home/TrustedBy";
import { WhoWeAre } from "@/components/home/WhoWeAre";
import { TechEcosystem } from "@/components/home/TechEcosystem";
import { Solutions } from "@/components/home/Solutions";
import { Industries } from "@/components/home/Industries";
import { OurProcess } from "@/components/home/OurProcess";
import { WhyKiaraTech } from "@/components/home/WhyKiaraTech";
import { CaseStudies } from "@/components/home/CaseStudies";
import { Testimonials } from "@/components/home/Testimonials";
import { SuccessMetrics } from "@/components/home/SuccessMetrics";
import { CTA } from "@/components/home/CTA";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden bg-background">
      <Hero />
      <TrustedBy />
      <WhoWeAre />
      <TechEcosystem />
      <Solutions />
      <Industries />
      <OurProcess />
      <WhyKiaraTech />
      <CaseStudies />
      <Testimonials />
      <SuccessMetrics />
      <CTA />
    </div>
  );
}
