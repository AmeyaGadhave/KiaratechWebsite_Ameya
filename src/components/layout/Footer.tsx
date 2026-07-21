import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Globe, Mail, Hash, ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

interface FooterProps {
  transparent?: boolean;
}

export function Footer({ transparent = false }: FooterProps) {
  return (
    <footer className={cn(
      "pt-20 pb-10 border-t",
      transparent 
        ? "bg-transparent backdrop-blur-md border-white/10" 
        : "bg-secondary border-border"
    )}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <span className="font-heading text-2xl font-bold text-foreground">
                Kiara<span className="text-primary">Tech</span>
              </span>
            </Link>
            <p className="text-muted-foreground mb-8 max-w-sm">
              Building Teams That Build The Future. We are a premium technology consulting firm trusted by enterprises globally.
            </p>
            <div className="flex items-center space-x-4">
              <Link href="/contact" className="w-10 h-10 rounded-full bg-background flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Globe size={18} />
              </Link>
              <Link href="/contact" className="w-10 h-10 rounded-full bg-background flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Hash size={18} />
              </Link>
              <Link href="/contact" className="w-10 h-10 rounded-full bg-background flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Mail size={18} />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Solutions</h4>
            <ul className="space-y-4">
              <li><Link href="/solutions" className="text-muted-foreground hover:text-primary transition-colors">Technology Talent</Link></li>
              <li><Link href="/solutions" className="text-muted-foreground hover:text-primary transition-colors">Cybersecurity</Link></li>
              <li><Link href="/solutions" className="text-muted-foreground hover:text-primary transition-colors">Data & AI</Link></li>
              <li><Link href="/solutions" className="text-muted-foreground hover:text-primary transition-colors">Cloud Engineering</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Industries</h4>
            <ul className="space-y-4">
              <li><Link href="/industries" className="text-muted-foreground hover:text-primary transition-colors">Banking & Finance</Link></li>
              <li><Link href="/industries" className="text-muted-foreground hover:text-primary transition-colors">Healthcare</Link></li>
              <li><Link href="/industries" className="text-muted-foreground hover:text-primary transition-colors">Manufacturing</Link></li>
              <li><Link href="/industries" className="text-muted-foreground hover:text-primary transition-colors">Retail</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/careers" className="text-muted-foreground hover:text-primary transition-colors">Careers</Link></li>
              <li><Link href="/case-studies" className="text-muted-foreground hover:text-primary transition-colors">Case Studies</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} KiaraTech Solutions. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
