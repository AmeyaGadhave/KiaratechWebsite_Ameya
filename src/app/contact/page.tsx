"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 container mx-auto px-4 md:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-6xl mx-auto">
        <div>
          <h1 className="text-5xl font-heading font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-muted-foreground mb-12">
            Ready to transform your enterprise? Get in touch with our consulting team to discuss your technology and workforce needs.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-2">Global Headquarters</h3>
              <p className="text-muted-foreground">100 Enterprise Way, Suite 500<br/>New York, NY 10001</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Contact Info</h3>
              <p className="text-muted-foreground">contact@kiaratechsolutions.com<br/>+1 (800) 555-0199</p>
            </div>
          </div>
        </div>

        <div className="bg-secondary/30 p-8 rounded-2xl border border-border">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="first-name">First name</Label>
                <Input id="first-name" placeholder="John" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="last-name">Last name</Label>
                <Input id="last-name" placeholder="Doe" />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Work Email</Label>
              <Input id="email" type="email" placeholder="john@enterprise.com" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input id="company" placeholder="Acme Corp" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">How can we help?</Label>
              <Textarea id="message" placeholder="Tell us about your project or hiring needs..." className="min-h-[120px]" />
            </div>

            <Button size="lg" className="w-full h-12">Submit Inquiry</Button>
          </form>
        </div>
      </div>
    </div>
  );
}
