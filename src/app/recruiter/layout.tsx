import { Button } from "@/components/ui/button";

export default function RecruiterPortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background flex flex-col pt-24">
      <div className="bg-secondary border-b border-border py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <h1 className="text-xl font-bold font-heading">Recruiter ATS Dashboard</h1>
          <nav className="flex space-x-4">
            <Button variant="ghost">Candidates</Button>
            <Button variant="ghost">Jobs</Button>
            <Button variant="ghost">AI Matches</Button>
            <Button variant="outline">Sign Out</Button>
          </nav>
        </div>
      </div>
      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
