import { useState } from "react";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import Pricing from "@/components/landing/Pricing";
import FAQ from "@/components/landing/FAQ";
import FooterCTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Fingerprint } from "lucide-react";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleOpenModal = () => setModalOpen(true);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setModalOpen(false);
      toast({
        title: "IDENTITY VERIFIED",
        description: "Protocol initiated. Check your encrypted comms soon.",
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-primary/40 selection:text-white uppercase-headings">
      <Navbar onOpenModal={handleOpenModal} />
      
      <main>
        <Hero onOpenModal={handleOpenModal} />
        
        {/* Assets Intelligence / Social Proof */}
        <section className="py-16 border-y border-white/5 bg-zinc-950">
          <div className="container mx-auto px-6 text-center">
            <p className="text-[10px] font-black text-zinc-600 mb-10 uppercase tracking-[0.5em]">Active Intelligence Operations</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale transition-all duration-700 hover:grayscale-0 hover:opacity-100">
               {["MI6 ANALYTICS", "QUANTUM GROUP", "NEBULA INTEL", "TRIO SYSTEMS", "FOX RUN OPS"].map((logo) => (
                 <span key={logo} className="text-sm md:text-lg font-black tracking-widest text-zinc-400">{logo}</span>
               ))}
            </div>
          </div>
        </section>

        <Features />

        {/* Tactical Pipeline (How It Works) */}
        <section id="how-it-works" className="py-32 bg-black overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-red-600/5 blur-[120px] -z-10" />
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mb-24">
               <div className="w-12 h-1 bg-red-600 mb-6" />
               <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Mission Protocol</h2>
               <p className="text-xl text-muted-foreground font-light tracking-wide">Deployment execution in three tactical phases.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-16 relative">
               {[
                 { step: "INTEL", title: "Target Selection", desc: "Define competitor assets and market sectors for deep surveillance." },
                 { step: "SCAN", title: "Signal Intercept", desc: "Automated extraction of creative assets and spending data streams." },
                 { step: "EXEC", title: "Tactical Response", desc: "Deploy counter-strategies based on high-fidelity market intelligence." }
               ].map((item, i) => (
                 <div key={i} className="relative group">
                   <div className="text-[80px] font-black text-white/5 absolute -top-10 -left-6 group-hover:text-red-600/10 transition-colors duration-500">
                     0{i+1}
                   </div>
                   <div className="relative z-10">
                     <div className="text-[10px] font-black text-red-600 tracking-[0.4em] mb-4">{item.step}</div>
                     <h3 className="text-2xl font-black mb-4 tracking-widest uppercase italic">{item.title}</h3>
                     <p className="text-zinc-500 font-light text-sm leading-relaxed tracking-wide">{item.desc}</p>
                   </div>
                 </div>
               ))}
            </div>
          </div>
        </section>

        <Pricing onOpenModal={handleOpenModal} />
        
        {/* Field Reports (Testimonials) */}
        <section className="py-32 bg-zinc-950 border-t border-white/5">
          <div className="container mx-auto px-6">
             <div className="flex flex-col items-center mb-20">
               <h2 className="text-3xl font-black tracking-[0.2em] text-center uppercase italic mb-4">Field Reports</h2>
               <div className="w-20 h-0.5 bg-red-600" />
             </div>
             
             <div className="grid md:grid-cols-3 gap-10">
               {[
                 { q: "RECONNAISSANCE TIME REDUCED BY 70%. TACTICAL ADVANTAGE SECURED.", author: "AGENT SARAH J.", role: "INTEL DIR @ TECHFLOW" },
                 { q: "SPEND TRIANGULATION ACCURACY WITHIN 5%. MISSION CRITICAL TOOL.", author: "OPERATIVE MIKE R.", role: "CMO @ STARTUPX" },
                 { q: "ASSET EXTRACTION IS FLAWLESS. TikTok SECTOR FULLY NEUTRALIZED.", author: "RECON SPECIALIST JESS L.", role: "OPS LEAD @ ADSCALE" }
               ].map((t, i) => (
                 <div key={i} className="bg-black p-10 border-l-2 border-red-600 relative overflow-hidden group">
                   <div className="absolute top-0 right-0 p-4 opacity-5 text-white">
                     <ShieldCheck className="w-12 h-12" />
                   </div>
                   <p className="text-lg font-bold tracking-widest text-white mb-8 italic">"{t.q}"</p>
                   <div>
                     <p className="text-xs font-black text-red-600 tracking-widest">{t.author}</p>
                     <p className="text-[10px] text-zinc-600 font-bold tracking-[0.2em] uppercase mt-1">{t.role}</p>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        </section>

        <FAQ />
        <FooterCTA onOpenModal={handleOpenModal} />
      </main>
      
      <Footer />

      {/* Access Authentication Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-[425px] bg-black border border-white/10 rounded-none shadow-[0_0_50px_rgba(255,0,0,0.2)]">
          <DialogHeader>
            <DialogTitle className="text-xl font-black tracking-[0.3em] uppercase italic text-red-600">Authentication Required</DialogTitle>
            <DialogDescription className="text-zinc-500 font-bold tracking-widest text-[10px] uppercase pt-2">
              Verify your identity to initiate intelligence protocols.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="grid gap-6 py-6">
            <div className="grid gap-3">
              <Label htmlFor="name" className="text-[10px] font-black tracking-widest text-zinc-400 uppercase">Operative Name</Label>
              <Input id="name" placeholder="FULL NAME" required className="bg-zinc-900 border-white/10 rounded-none h-12 text-sm font-bold tracking-widest uppercase text-white placeholder:text-zinc-700 focus-visible:ring-red-600" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="email" className="text-[10px] font-black tracking-widest text-zinc-400 uppercase">Secure Email</Label>
              <Input id="email" type="email" placeholder="ENCRYPTED EMAIL" required className="bg-zinc-900 border-white/10 rounded-none h-12 text-sm font-bold tracking-widest uppercase text-white placeholder:text-zinc-700 focus-visible:ring-red-600" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="company" className="text-[10px] font-black tracking-widest text-zinc-400 uppercase">Organization</Label>
              <Input id="company" placeholder="AGENCY / UNIT" required className="bg-zinc-900 border-white/10 rounded-none h-12 text-sm font-bold tracking-widest uppercase text-white placeholder:text-zinc-700 focus-visible:ring-red-600" />
            </div>
            <DialogFooter className="mt-6">
              <Button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700 rounded-none h-14 font-black uppercase tracking-[0.3em] text-xs">
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Fingerprint className="mr-3 w-5 h-5" />}
                Authorize Access
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Minimalist imports for icons used in local components
import { ShieldCheck } from "lucide-react";
