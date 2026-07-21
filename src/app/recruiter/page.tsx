"use client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Brain, Filter } from "lucide-react";

export default function RecruiterDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold font-heading">AI Talent Search</h2>
          <p className="text-muted-foreground">Search across all parsed resumes using semantic AI.</p>
        </div>
        <Button className="gap-2"><Brain size={16} /> Parse New Resume (PDF)</Button>
      </div>

      <Card className="p-6 bg-secondary/20">
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 text-muted-foreground" size={18} />
            <Input className="pl-10 h-12" placeholder="e.g. Need a senior React developer with AWS experience in healthcare..." />
          </div>
          <Button size="lg" variant="outline" className="h-12"><Filter className="mr-2" size={18} /> Filters</Button>
          <Button size="lg" className="h-12">Search (RAG)</Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <h3 className="text-xl font-bold mb-4">Top AI Matches</h3>
          {/* Mock Candidate Result */}
          <Card className="p-6 border-primary/30 bg-primary/5">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-lg font-bold">John Doe</h4>
                <p className="text-muted-foreground text-sm">Senior Frontend Engineer</p>
              </div>
              <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold flex items-center gap-2">
                <Brain size={14} /> 94% Match
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="bg-secondary px-2 py-1 rounded text-xs">React</span>
              <span className="bg-secondary px-2 py-1 rounded text-xs">TypeScript</span>
              <span className="bg-secondary px-2 py-1 rounded text-xs">AWS Serverless</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Extracted from resume: "Led migration of legacy systems to Next.js App Router. Deep expertise in healthcare compliance (HIPAA)..."
            </p>
            <div className="flex gap-2">
              <Button size="sm">View Full Profile</Button>
              <Button size="sm" variant="outline">Schedule Interview</Button>
            </div>
          </Card>
        </div>

        <div>
           <Card className="p-6">
            <h3 className="font-bold mb-4">Active Hiring Pipelines</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-border pb-2">
                <span className="text-sm">Senior React Dev</span>
                <span className="bg-primary/20 text-primary px-2 py-0.5 rounded text-xs">4 Active</span>
              </div>
              <div className="flex justify-between items-center border-b border-border pb-2">
                <span className="text-sm">Cybersecurity Analyst</span>
                <span className="bg-primary/20 text-primary px-2 py-0.5 rounded text-xs">2 Active</span>
              </div>
            </div>
           </Card>
        </div>
      </div>
    </div>
  );
}
