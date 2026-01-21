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
import { Loader2, Fingerprint, ShieldCheck } from "lucide-react";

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
        title: "WAITLIST SECURED",
        description: "You've been added to the operative queue.",
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-primary/40 selection:text-white uppercase-headings">
      <Navbar onOpenModal={handleOpenModal} />
      
      <main>
        <Hero onOpenModal={handleOpenModal} />
        
        <section className="py-16 border-y border-white/5 bg-zinc-950">
          <div className="container mx-auto px-6 text-center">
            <p className="text-[10px] font-black text-zinc-600 mb-10 uppercase tracking-[0.5em]">Active Intelligence Operations</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale transition-all duration-700 hover:grayscale-0 hover:opacity-100">
               {["META-INT", "AD-SCOUT", "FUNNEL-SURV", "MARKET-TRIO", "GROWTH-OPS"].map((logo) => (
                 <span key={logo} className="text-sm md:text-lg font-black tracking-widest text-zinc-400">{logo}</span>
               ))}
            </div>
          </div>
        </section>

        <Features />

        <section id="how-it-works" className="py-32 bg-black overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-red-600/5 blur-[120px] -z-10" />
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mb-24">
               <div className="w-12 h-1 bg-red-600 mb-6" />
               <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Mission Protocol</h2>
               <p className="text-xl text-muted-foreground font-light tracking-wide">3 steps to market dominance.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-16 relative">
               {[
                 { step: "ADD", title: "Add Competitors", desc: "Paste Facebook Ad Library URLs or let Scout Agent discover competitors in your industry automatically." },
                 { step: "WATCH", title: "Install Extension", desc: "Our Chrome extension monitors ads in the background while you browse. No manual checking required." },
                 { step: "INTEL", title: "Get Insights", desc: "Receive real-time alerts, analyze trends, and build your swipe file of winning ad creatives." }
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

        <section className="py-32 border-y border-white/5 bg-zinc-950">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              {[
                { label: "Uptime", val: "99.9%" },
                { label: "Ads Tracked", val: "10k+" },
                { label: "Active Users", val: "500+" },
                { label: "Monitoring", val: "24/7" }
              ].map((stat, i) => (
                <div key={i} className="p-8 border border-white/5 hover:border-red-500/30 transition-colors">
                  <p className="text-3xl font-black text-white italic mb-2">{stat.val}</p>
                  <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Pricing onOpenModal={handleOpenModal} />
        
        <FAQ />
        <FooterCTA onOpenModal={handleOpenModal} />
      </main>
      
      <Footer />

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-[425px] bg-black border border-white/10 rounded-none shadow-[0_0_50px_rgba(255,0,0,0.2)]">
          <DialogHeader>
            <DialogTitle className="text-xl font-black tracking-[0.3em] uppercase italic text-red-600">Join the Waitlist</DialogTitle>
            <DialogDescription className="text-zinc-500 font-bold tracking-widest text-[10px] uppercase pt-2">
              Be the first to know when we launch the next phase.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="grid gap-6 py-6">
            <div className="grid gap-3">
              <Label htmlFor="email" className="text-[10px] font-black tracking-widest text-zinc-400 uppercase">Work Email</Label>
              <Input id="email" type="email" placeholder="OPERATIVE EMAIL" required className="bg-zinc-900 border-white/10 rounded-none h-12 text-sm font-bold tracking-widest uppercase text-white placeholder:text-zinc-700 focus-visible:ring-red-600" />
            </div>
            <DialogFooter className="mt-6">
              <Button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700 rounded-none h-14 font-black uppercase tracking-[0.3em] text-xs">
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Fingerprint className="mr-3 w-5 h-5" />}
                Join Waitlist
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
