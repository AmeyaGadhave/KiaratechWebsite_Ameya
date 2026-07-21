import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileText, Search, PlusCircle, Users } from "lucide-react";

export default function ClientDashboard() {
  return (
    <div className="pt-32 pb-24 container mx-auto px-4 md:px-8 max-w-7xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading">Enterprise Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, ACME Corp. Here is your hiring overview.</p>
        </div>
        <Button className="gap-2"><PlusCircle size={16} /> New Job Requisition</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="p-6 bg-secondary/30">
          <p className="text-sm text-muted-foreground mb-1">Active Roles</p>
          <p className="text-3xl font-bold font-heading">4</p>
        </Card>
        <Card className="p-6 bg-secondary/30">
          <p className="text-sm text-muted-foreground mb-1">Candidates in Pipeline</p>
          <p className="text-3xl font-bold font-heading">12</p>
        </Card>
        <Card className="p-6 bg-secondary/30">
          <p className="text-sm text-muted-foreground mb-1">Interviews This Week</p>
          <p className="text-3xl font-bold font-heading">3</p>
        </Card>
        <Card className="p-6 bg-primary text-primary-foreground">
          <p className="text-sm text-primary-foreground/80 mb-1">Accepted Offers</p>
          <p className="text-3xl font-bold font-heading">2</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Active Requisitions</h3>
              <div className="relative w-64">
                <Search className="absolute left-2.5 top-2.5 text-muted-foreground" size={16} />
                <Input className="pl-8 h-9 text-sm" placeholder="Search roles..." />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <h4 className="font-bold">Senior Cloud Architect</h4>
                  <p className="text-sm text-muted-foreground">AWS, Terraform, Kubernetes</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-bold">5 Candidates</p>
                    <p className="text-xs text-muted-foreground">2 in Final Stage</p>
                  </div>
                  <Button variant="outline" size="sm">Review</Button>
                </div>
              </div>
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <h4 className="font-bold">Lead Cybersecurity Analyst</h4>
                  <p className="text-sm text-muted-foreground">CISSP, Penetration Testing</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-bold">3 Candidates</p>
                    <p className="text-xs text-muted-foreground">New resumes available</p>
                  </div>
                  <Button variant="outline" size="sm">Review</Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
        
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-bold mb-4">Recent Invoices</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center p-3 bg-secondary/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText size={16} className="text-muted-foreground" />
                  <span>INV-2024-089</span>
                </div>
                <span className="font-medium">$12,500</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-secondary/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText size={16} className="text-muted-foreground" />
                  <span>INV-2024-075</span>
                </div>
                <span className="font-medium">$8,200</span>
              </div>
            </div>
            <Button variant="link" className="w-full mt-2">View All Billing</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
