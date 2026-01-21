import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Shield, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Navbar({ onOpenModal }: { onOpenModal: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/90 backdrop-blur-md border-b border-white/10 py-3 shadow-xl"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <div className="w-10 h-10 bg-gradient-to-br from-[#FF0000] via-[#00FF00] to-[#8B00FF] flex items-center justify-center text-white rotate-45 group-hover:rotate-0 transition-transform duration-500 rounded-lg">
            <Heart className="-rotate-45 group-hover:rotate-0 transition-transform duration-500 w-5 h-5 fill-white" />
          </div>
          <span className="text-2xl font-black tracking-widest text-white uppercase italic">
            AdWatchr
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {["Features", "How it Works", "Pricing", "FAQ"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase().replace(/\s+/g, "-"))}
              className="text-xs font-bold tracking-widest uppercase text-muted-foreground hover:text-primary transition-all duration-300"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-6">
          <Button 
            variant="ghost" 
            className="text-muted-foreground hover:text-white uppercase tracking-widest text-xs font-bold"
            onClick={() => window.location.href = '#'}
          >
            Access Denied
          </Button>
          <Button onClick={onOpenModal} className="rounded-full bg-primary hover:bg-primary/80 text-white font-bold uppercase tracking-widest px-8 h-11 shadow-lg shadow-primary/20 transition-all">
            Initiate
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-background border-b border-white/10 shadow-2xl p-6 flex flex-col gap-4 md:hidden animate-in slide-in-from-top-5">
          {["Features", "How it Works", "Pricing", "FAQ"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase().replace(/\s+/g, "-"))}
              className="text-left text-sm font-bold tracking-widest uppercase text-white py-3 border-b border-white/5"
            >
              {item}
            </button>
          ))}
          <Button onClick={onOpenModal} className="w-full mt-4 rounded-full bg-primary font-bold tracking-widest">
            Initiate
          </Button>
        </div>
      )}
    </nav>
  );
}
