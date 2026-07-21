"use client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "lucide-react";

export default function DemoBookingPage() {
  return (
    <div className="pt-32 pb-24 container mx-auto px-4 md:px-8 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Book a Strategy Session</h1>
        <p className="text-xl text-muted-foreground">Schedule a 30-minute discovery call with our enterprise consulting team.</p>
      </div>

      <Card className="p-8 border-border/50 shadow-xl max-w-2xl mx-auto">
        <div className="flex items-center justify-center w-full h-64 bg-secondary/50 rounded-xl mb-8 border border-border">
          <div className="text-center flex flex-col items-center">
             <Calendar className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
             <p className="text-muted-foreground">Interactive Calendar UI Placeholder</p>
             <p className="text-xs text-muted-foreground mt-2">(Google Calendar / Cal.com Integration goes here)</p>
          </div>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>First Name</Label>
              <Input placeholder="John" />
            </div>
            <div className="space-y-2">
              <Label>Last Name</Label>
              <Input placeholder="Doe" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Work Email</Label>
            <Input type="email" placeholder="john@enterprise.com" />
          </div>
          <Button size="lg" className="w-full h-12">Confirm Booking</Button>
        </form>
      </Card>
    </div>
  );
}
