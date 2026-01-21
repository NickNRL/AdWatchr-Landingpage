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
import { Loader2, Fingerprint, ShieldCheck, Radar } from "lucide-react";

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
        title: "ACCESS AUTHORIZED",
        description: "Protocol initiated. Welcome to the operative queue.",
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-primary/40 selection:text-white uppercase-headings">
      <Navbar onOpenModal={handleOpenModal} />
      
      <main>
        <Hero onOpenModal={handleOpenModal} />
        
        {/* Assets Intelligence / Social Proof */}
        <section className="py-20 border-y border-white/5 bg-zinc-950">
          <div className="container mx-auto px-6 text-center">
            <p className="text-[10px] font-black text-zinc-700 mb-12 uppercase tracking-[0.6em]">Active Market Surveillance Operations</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-28 opacity-30 grayscale transition-all duration-700 hover:grayscale-0 hover:opacity-100">
               {["META-INT", "AD-SCOUT", "FUNNEL-SIG", "MARKET-TRIO", "OPS-CENTRAL"].map((logo) => (
                 <span key={logo} className="text-sm md:text-xl font-black tracking-[0.3em] text-white italic">{logo}</span>
               ))}
            </div>
          </div>
        </section>

        <Features />

        {/* Tactical Pipeline (How It Works) */}
        <section id="how-it-works" className="py-32 bg-black overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-red-600/5 blur-[120px] -z-10" />
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mb-24 border-l-4 border-red-600 pl-10">
               <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Mission Protocol</h2>
               <p className="text-xl text-zinc-500 font-light tracking-widest uppercase">3 steps to market dominance.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-16 relative">
               {[
                 { step: "TARGET", title: "Target Identification", desc: "Identify competitor ad libraries and market sectors for full-spectrum surveillance." },
                 { step: "SIGNAL", title: "Signal Intercept", desc: "Our tactical extension intercepts creative assets and funnel data streams in real-time." },
                 { step: "INTEL", title: "Actionable Intel", desc: "Decrypt winning hooks and scaling signals to build your counter-strategy." }
               ].map((item, i) => (
                 <div key={i} className="relative group">
                   <div className="text-[120px] font-black text-white/5 absolute -top-16 -left-10 group-hover:text-red-600/10 transition-colors duration-700">
                     0{i+1}
                   </div>
                   <div className="relative z-10">
                     <div className="text-[10px] font-black text-red-600 tracking-[0.5em] mb-6">{item.step}</div>
                     <h3 className="text-2xl font-black mb-6 tracking-widest uppercase italic">{item.title}</h3>
                     <p className="text-zinc-500 font-light text-sm leading-relaxed tracking-wide uppercase">{item.desc}</p>
                   </div>
                 </div>
               ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-32 border-y border-white/5 bg-zinc-950">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-12 text-center">
              {[
                { label: "Network Uptime", val: "99.9%" },
                { label: "Signals Tracked", val: "10k+" },
                { label: "Active Operatives", val: "500+" },
                { label: "Surveillance", val: "24/7" }
              ].map((stat, i) => (
                <div key={i} className="p-10 border border-white/5 bg-black/50 hover:border-red-600/30 transition-all duration-500">
                  <p className="text-4xl font-black text-white italic mb-3">{stat.val}</p>
                  <p className="text-[10px] font-black text-zinc-700 uppercase tracking-[0.3em]">{stat.label}</p>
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

      {/* Access Authentication Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-[450px] bg-black border border-white/10 rounded-none shadow-[0_0_80px_rgba(255,0,0,0.25)] p-12">
          <DialogHeader className="mb-8">
            <DialogTitle className="text-2xl font-black tracking-[0.4em] uppercase italic text-red-600 mb-4">Join Waitlist</DialogTitle>
            <DialogDescription className="text-zinc-500 font-black tracking-widest text-[10px] uppercase">
              Authorization required to join the marketing intelligence unit.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="grid gap-8">
            <div className="grid gap-4">
              <Label htmlFor="email" className="text-[10px] font-black tracking-widest text-zinc-400 uppercase">Secure Work Email</Label>
              <Input id="email" type="email" placeholder="OPERATIVE@COMPANY.COM" required className="bg-zinc-900 border-white/10 rounded-none h-14 text-sm font-black tracking-widest uppercase text-white placeholder:text-zinc-700 focus-visible:ring-red-600" />
            </div>
            <DialogFooter className="mt-4">
              <Button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700 rounded-none h-16 font-black uppercase tracking-[0.4em] text-[10px]">
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Fingerprint className="mr-4 w-6 h-6" />}
                Authorize Access
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
