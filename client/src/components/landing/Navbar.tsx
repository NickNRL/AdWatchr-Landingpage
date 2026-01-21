import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Navbar({ onOpenModal }: { onOpenModal: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (location !== "/") {
      window.location.href = `/#${id}`;
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: "Features", href: "/features", id: "features" },
    { name: "Pricing", href: "/pricing", id: "pricing" },
    { name: "How it Works", href: "/#how-it-works", id: "how-it-works" },
    { name: "Blog", href: "/blog", id: "blog" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-black/95 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl"
          : "bg-transparent py-8"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-4 cursor-pointer group">
            <div className="w-10 h-10 bg-indigo-600 flex items-center justify-center text-white rounded-lg shadow-lg shadow-indigo-500/20 transition-transform duration-500">
              <Shield className="w-5 h-5" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-white">
              AdWatchr
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((item) => (
            <Link key={item.name} href={item.href}>
              <a className="text-sm font-semibold text-zinc-400 hover:text-white transition-all duration-300">
                {item.name}
              </a>
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-8">
          <Button onClick={onOpenModal} className="rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold h-11 px-8 transition-all shadow-md shadow-indigo-500/10">
            Get Started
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
        <div className="absolute top-full left-0 right-0 bg-slate-950 border-b border-white/10 shadow-2xl p-8 flex flex-col gap-6 md:hidden animate-in slide-in-from-top-10">
          {navLinks.map((item) => (
            <Link key={item.name} href={item.href}>
              <a className="text-left text-sm font-semibold text-white py-4 border-b border-white/5">
                {item.name}
              </a>
            </Link>
          ))}
          <Button onClick={onOpenModal} className="w-full mt-6 rounded-lg bg-indigo-600 font-bold h-14 transition-all">
            Get Started
          </Button>
        </div>
      )}
    </nav>
  );
}
