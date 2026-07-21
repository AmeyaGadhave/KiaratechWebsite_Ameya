"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border py-4 shadow-sm"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-heading text-2xl font-bold text-foreground">
            Kiara<span className="text-primary">Tech</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">About Us</Link>
          <Link href="/solutions" className="text-sm font-medium hover:text-primary transition-colors">Solutions</Link>
          <Link href="/industries" className="text-sm font-medium hover:text-primary transition-colors">Industries</Link>
          <Link href="/careers" className="text-sm font-medium hover:text-primary transition-colors">Careers</Link>
          <Link href="/case-studies" className="text-sm font-medium hover:text-primary transition-colors">Case Studies</Link>
        </nav>

        <div className="hidden lg:flex items-center space-x-4">
          <Link href="/contact" className={buttonVariants({ variant: "ghost" })}>Contact</Link>
          <Link href="/client" className={cn(buttonVariants(), "rounded-full")}>Book Demo</Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-background border-b border-border py-4 px-4 flex flex-col space-y-4 shadow-xl">
          <Link href="/about" className="text-base font-medium py-2">About Us</Link>
          <Link href="/solutions" className="text-base font-medium py-2">Solutions</Link>
          <Link href="/industries" className="text-base font-medium py-2">Industries</Link>
          <Link href="/careers" className="text-base font-medium py-2">Careers</Link>
          <Link href="/client" className={cn(buttonVariants(), "w-full mt-4")}>Book Demo</Link>
        </div>
      )}
    </header>
  );
}
