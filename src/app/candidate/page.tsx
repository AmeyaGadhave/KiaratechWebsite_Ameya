import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, FileText, Upload } from "lucide-react";

export default function CandidatePortal() {
  return (
    <div className="pt-32 pb-24 container mx-auto px-4 md:px-8 max-w-6xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading">Candidate Dashboard</h1>
          <p className="text-muted-foreground">Manage your applications and interviews.</p>
        </div>
        <Button className="gap-2"><Upload size={16} /> Update Resume</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card className="p-6">
            <h3 className="text-xl font-bold mb-4">Active Applications</h3>
            <div className="space-y-4">
              <div className="border border-border rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h4 className="font-bold text-lg">Senior React Developer</h4>
                  <p className="text-sm text-muted-foreground">GlobalTech Solutions • Remote</p>
                </div>
                <div className="flex items-center gap-2 text-primary bg-primary/10 px-3 py-1 rounded-full text-sm font-medium">
                  <Clock size={14} /> Interviewing
                </div>
              </div>
              <div className="border border-border rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h4 className="font-bold text-lg">Full Stack Engineer</h4>
                  <p className="text-sm text-muted-foreground">Acme Corp • New York</p>
                </div>
                <div className="flex items-center gap-2 text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full text-sm font-medium">
                  <FileText size={14} /> Under Review
                </div>
              </div>
            </div>
          </Card>
        </div>
        
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-bold mb-4">Profile Strength</h3>
            <div className="w-full bg-secondary h-2 rounded-full mb-2 overflow-hidden">
              <div className="bg-primary w-[85%] h-full rounded-full" />
            </div>
            <p className="text-sm text-muted-foreground mb-4">Your profile is 85% complete. Add your GitHub link to stand out.</p>
            <Button variant="outline" className="w-full">Edit Profile</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
