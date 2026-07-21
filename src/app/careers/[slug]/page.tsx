"use client";
import { useParams } from "next/navigation";
import { buttonVariants, Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Download, MapPin, Clock, Briefcase, FileCheck, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const JOB_DETAILS: Record<string, any> = {
  'frontend-developer': { title: 'Frontend Developer', location: 'Remote', type: 'Full-time', exp: '3+ Years', pdf: 'frontend-developer.pdf' },
  'fullstack-developer': { title: 'Full Stack Developer', location: 'New York, NY', type: 'Full-time', exp: '5+ Years', pdf: 'fullstack-developer.pdf' },
  'software-engineer': { title: 'Software Engineer', location: 'London, UK', type: 'Full-time', exp: '4+ Years', pdf: 'software-engineer.pdf' },
  'business-analyst': { title: 'Business Analyst', location: 'Remote', type: 'Contract', exp: '3+ Years', pdf: 'business-analyst.pdf' },
  'scrum-master': { title: 'Scrum Master', location: 'Austin, TX', type: 'Full-time', exp: '5+ Years', pdf: 'scrum-master.pdf' },
  'automation-test-engineer': { title: 'Automation Test Engineer', location: 'Remote', type: 'Full-time', exp: '3+ Years', pdf: 'automation-test-engineer.pdf' },
};

export default function JobDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const job = JOB_DETAILS[slug];

  if (!job) {
    return (
      <div className="pt-40 text-center min-h-[70vh]">
        <h1 className="text-4xl font-bold mb-4">Job Not Found</h1>
        <Link href="/careers" className={buttonVariants()}>Return to Careers</Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24">
      {/* Hero Section with Parallax Effect */}
      <div className="relative bg-secondary py-20 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent pointer-events-none" />
        <div className="container mx-auto max-w-5xl relative z-10">
          <Link href="/careers" className="inline-flex items-center text-sm font-medium hover:text-primary transition-colors mb-8">
            <ArrowLeft className="mr-2 w-4 h-4" /> Back to all roles
          </Link>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold font-heading mb-6"
          >
            {job.title}
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-4 text-muted-foreground font-medium"
          >
            <span className="flex items-center gap-2 bg-background/50 px-4 py-2 rounded-full"><MapPin size={16} /> {job.location}</span>
            <span className="flex items-center gap-2 bg-background/50 px-4 py-2 rounded-full"><Clock size={16} /> {job.type}</span>
            <span className="flex items-center gap-2 bg-background/50 px-4 py-2 rounded-full"><Briefcase size={16} /> {job.exp}</span>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 max-w-5xl mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="text-2xl font-bold mb-4">Job Overview</h2>
            <p className="text-muted-foreground leading-relaxed">
              As a {job.title} at KiaraTech, you will be embedded into elite enterprise teams to drive digital transformation. You will collaborate with cross-functional stakeholders, engineer scalable solutions, and uphold the highest standards of code quality and performance.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Key Responsibilities</h2>
            <ul className="space-y-3">
              {['Architect and develop scalable enterprise solutions.', 'Collaborate seamlessly with cross-functional teams.', 'Implement best practices in code quality, security, and performance.', 'Mentor junior engineers and lead technical discussions.'].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-muted-foreground">
                  <FileCheck className="text-primary shrink-0 mt-1" size={18} /> <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Required Qualifications</h2>
            <ul className="space-y-3">
              {[`${job.exp} of professional experience.`, 'Strong understanding of modern enterprise architectures.', 'Excellent communication skills for client-facing engagements.', 'Degree in Computer Science or related field (or equivalent experience).'].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-muted-foreground">
                  <FileCheck className="text-primary shrink-0 mt-1" size={18} /> <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-8">
          <Card className="p-6 sticky top-32 border-primary/20 bg-primary/5">
            <h3 className="text-xl font-bold mb-4">Ready to build the future?</h3>
            <p className="text-sm text-muted-foreground mb-6">Apply now to join our elite consulting team.</p>
            <Button size="lg" className="w-full mb-4" onClick={() => document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth' })}>
              Apply Now
            </Button>
            <a href={`/jds/${job.pdf}`} download className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full")}>
              <Download className="mr-2" size={18} /> Download Full JD
            </a>
          </Card>
        </div>
      </div>

      {/* Application Form */}
      <div id="apply-form" className="container mx-auto px-4 md:px-8 max-w-3xl mt-24">
        <Card className="p-8 md:p-12 border-border shadow-2xl shadow-primary/5">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold font-heading mb-3">Submit Your Application</h2>
            <p className="text-muted-foreground">Apply for the {job.title} role.</p>
          </div>
          
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Application submitted successfully!"); }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name <span className="text-destructive">*</span></Label>
                <Input id="fullName" required placeholder="Jane Doe" className="h-12 bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address <span className="text-destructive">*</span></Label>
                <Input id="email" type="email" required placeholder="jane@example.com" className="h-12 bg-background" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number <span className="text-destructive">*</span></Label>
                <Input id="phone" type="tel" required placeholder="+1 (555) 000-0000" className="h-12 bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="linkedin">LinkedIn Profile URL</Label>
                <Input id="linkedin" type="url" placeholder="https://linkedin.com/in/janedoe" className="h-12 bg-background" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="resume">Resume (PDF, DOCX) <span className="text-destructive">*</span></Label>
              <Input id="resume" type="file" required accept=".pdf,.doc,.docx" className="h-12 bg-background file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 cursor-pointer" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="coverLetter">Cover Letter / Note</Label>
              <Textarea id="coverLetter" placeholder="Tell us why you're a great fit for KiaraTech..." className="min-h-[150px] bg-background" />
            </div>

            <Button type="submit" size="lg" className="w-full h-14 text-lg mt-8">Submit Application</Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
