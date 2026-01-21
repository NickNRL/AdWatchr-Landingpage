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
import { Loader2, Fingerprint, ShieldCheck, Heart } from "lucide-react";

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
        title: "PRIDE VERIFIED",
        description: "Inclusive protocol initiated. Welcome to the team.",
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background text-white font-sans selection:bg-primary/40 selection:text-white uppercase-headings">
      <Navbar onOpenModal={handleOpenModal} />
      
      <main>
        <Hero onOpenModal={handleOpenModal} />
        
        <section className="py-16 border-y border-white/5 bg-white/5 backdrop-blur-sm">
          <div className="container mx-auto px-6 text-center">
            <p className="text-[10px] font-black text-zinc-500 mb-10 uppercase tracking-[0.5em]">Global Pride Growth Networks</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale transition-all duration-700 hover:grayscale-0 hover:opacity-100">
               {["AD-PRIDE", "FUNNEL INCLUSION", "RAINBOW INTEL", "TRIO GROWTH", "PRIDE OPS"].map((logo) => (
                 <span key={logo} className="text-sm md:text-lg font-black tracking-widest text-zinc-300 hover:text-primary transition-colors cursor-default">{logo}</span>
               ))}
            </div>
          </div>
        </section>

        <Features />

        {/* Tactical Pipeline (How It Works) */}
        <section id="how-it-works" className="py-32 bg-background overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[120px] -z-10" />
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mb-24">
               <div className="w-12 h-1 bg-gradient-to-r from-red-500 to-purple-500 mb-6" />
               <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Mission Protocol</h2>
               <p className="text-xl text-muted-foreground font-light tracking-wide">Inclusive tactical phases for full-spectrum market intelligence.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-16 relative">
               {[
                 { step: "TARGET", title: "Global Inclusion", desc: "Define target sectors with an inclusive lens for maximum market coverage." },
                 { step: "INTERCEPT", title: "Signal Intercept", desc: "Automated extraction of creative assets and spending data streams in full color." },
                 { step: "DECRYPT", title: "Strategy Decryption", desc: "Apply AI-driven analysis to identify winning hooks and tactical pride patterns." }
               ].map((item, i) => (
                 <div key={i} className="relative group">
                   <div className="text-[80px] font-black text-white/5 absolute -top-10 -left-6 group-hover:text-primary/10 transition-colors duration-500">
                     0{i+1}
                   </div>
                   <div className="relative z-10">
                     <div className="text-[10px] font-black text-primary tracking-[0.4em] mb-4">{item.step}</div>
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
        <section className="py-32 bg-white/5 border-t border-white/5">
          <div className="container mx-auto px-6">
             <div className="flex flex-col items-center mb-20">
               <h2 className="text-3xl font-black tracking-[0.2em] text-center uppercase italic mb-4">Pride Field Reports</h2>
               <div className="w-20 h-1 bg-gradient-to-r from-red-500 via-green-500 to-purple-500 rounded-full" />
             </div>
             
             <div className="grid md:grid-cols-3 gap-10">
               {[
                 { q: "INCLUSIVE RECONNAISSANCE SECURED. OUR GROWTH IS NOW FULL-SPECTRUM.", author: "AGENT SARAH J.", role: "GROWTH DIR @ TECHFLOW" },
                 { q: "FUNNEL DECRYPTION WITH PRIDE IS A GAME CHANGER. UNMATCHED ACCURACY.", author: "OPERATIVE MIKE R.", role: "CMO @ STARTUPX" },
                 { q: "AD ASSET EXTRACTION IS VIBRANT AND FLAWLESS. SECTOR NEUTRALIZED.", author: "MARKETING SPECIALIST JESS L.", role: "OPS LEAD @ ADSCALE" }
               ].map((t, i) => (
                 <div key={i} className="bg-background p-10 border-l-4 border-primary relative overflow-hidden group rounded-2xl shadow-xl shadow-black/20">
                   <div className="absolute top-0 right-0 p-4 opacity-5 text-white">
                     <ShieldCheck className="w-12 h-12" />
                   </div>
                   <p className="text-lg font-bold tracking-widest text-white mb-8 italic">"{t.q}"</p>
                   <div>
                     <p className="text-xs font-black text-primary tracking-widest">{t.author}</p>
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

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-[425px] bg-background border border-white/10 rounded-3xl shadow-[0_0_50px_rgba(255,0,255,0.2)]">
          <DialogHeader>
            <DialogTitle className="text-xl font-black tracking-[0.3em] uppercase italic text-primary">Inclusion Authentication</DialogTitle>
            <DialogDescription className="text-zinc-500 font-bold tracking-widest text-[10px] uppercase pt-2">
              Verify your identity to initiate global pride intelligence protocols.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="grid gap-6 py-6">
            <div className="grid gap-3">
              <Label htmlFor="name" className="text-[10px] font-black tracking-widest text-zinc-400 uppercase">Operative Name</Label>
              <Input id="name" placeholder="FULL NAME" required className="bg-white/5 border-white/10 rounded-full h-12 text-sm font-bold tracking-widest uppercase text-white placeholder:text-zinc-700 focus-visible:ring-primary" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="email" className="text-[10px] font-black tracking-widest text-zinc-400 uppercase">Secure Email</Label>
              <Input id="email" type="email" placeholder="ENCRYPTED EMAIL" required className="bg-white/5 border-white/10 rounded-full h-12 text-sm font-bold tracking-widest uppercase text-white placeholder:text-zinc-700 focus-visible:ring-primary" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="company" className="text-[10px] font-black tracking-widest text-zinc-400 uppercase">Organization</Label>
              <Input id="company" placeholder="GROWTH UNIT / AGENCY" required className="bg-white/5 border-white/10 rounded-full h-12 text-sm font-bold tracking-widest uppercase text-white placeholder:text-zinc-700 focus-visible:ring-primary" />
            </div>
            <DialogFooter className="mt-6">
              <Button type="submit" disabled={loading} className="w-full bg-primary hover:bg-primary/80 rounded-full h-14 font-black uppercase tracking-[0.3em] text-xs shadow-lg shadow-primary/20">
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Heart className="mr-3 w-5 h-5 fill-white" />}
                Authorize Inclusion
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
