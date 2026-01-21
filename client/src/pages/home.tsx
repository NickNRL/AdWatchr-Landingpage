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
import { Loader2, Sparkles, ShieldCheck } from "lucide-react";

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
        description: "Welcome to the elite marketing circle.",
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20 selection:text-primary">
      <Navbar onOpenModal={handleOpenModal} />
      
      <main>
        <Hero onOpenModal={handleOpenModal} />
        
        {/* Social Proof */}
        <section className="py-20 border-y border-white/5 bg-white/[0.02]">
          <div className="container mx-auto px-6 text-center">
            <p className="text-xs font-semibold text-muted-foreground mb-12 uppercase tracking-[0.2em]">Helping 500+ marketers dominate</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale transition-all duration-700 hover:grayscale-0 hover:opacity-100">
               {["META-INT", "AD-SCOUT", "FUNNEL-MAX", "GROWTH-OPS", "MARKET-TRIO"].map((logo) => (
                 <span key={logo} className="text-sm md:text-xl font-bold tracking-widest text-white">{logo}</span>
               ))}
            </div>
          </div>
        </section>

        <Features />

        {/* Mission Pipeline */}
        <section id="how-it-works" className="py-32 bg-background relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-primary/5 rounded-full blur-[120px] -z-10" />
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mb-24">
               <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white">How AdWatchr Works</h2>
               <p className="text-xl text-muted-foreground font-light leading-relaxed">Start monitoring in minutes with our streamlined process.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-12">
               {[
                 { step: "01", title: "Add Competitors", desc: "Paste Facebook Ad Library URLs or let Scout Agent discovery your industry automatically." },
                 { step: "02", title: "Live Tracking", desc: "Our Chrome extension monitors ads in the background while you browse. No manual checks." },
                 { step: "03", title: "Get Insights", desc: "Receive real-time alerts, analyze trends, and build your swipe file of winning creatives." }
               ].map((item, i) => (
                 <div key={i} className="relative p-8 rounded-3xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.05] transition-all duration-300">
                   <div className="text-5xl font-bold text-primary/20 mb-6">{item.step}</div>
                   <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                   <p className="text-muted-foreground font-light leading-relaxed">{item.desc}</p>
                 </div>
               ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-32 border-y border-white/5 bg-white/[0.01]">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-12 text-center">
              {[
                { label: "Uptime", val: "99.9%" },
                { label: "Ads Tracked", val: "10k+" },
                { label: "Active Users", val: "500+" },
                { label: "Monitoring", val: "24/7" }
              ].map((stat, i) => (
                <div key={i}>
                  <p className="text-5xl font-bold text-white mb-2">{stat.val}</p>
                  <p className="text-xs font-semibold text-primary/60 uppercase tracking-[0.2em]">{stat.label}</p>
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
        <DialogContent className="sm:max-w-[400px] bg-card border-white/10 rounded-3xl shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-white">Join the Waitlist</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Be the first to know when we launch the next phase of intelligence.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="grid gap-6 py-6">
            <div className="grid gap-3">
              <Label htmlFor="email" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Work Email</Label>
              <Input id="email" type="email" placeholder="john@company.com" required className="bg-white/5 border-white/10 rounded-xl h-12 text-white placeholder:text-zinc-600 focus:ring-primary" />
            </div>
            <DialogFooter>
              <Button type="submit" disabled={loading} className="w-full bg-primary hover:bg-primary/90 rounded-xl h-12 font-bold shadow-lg shadow-primary/20">
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 w-4 h-4" />}
                Join Now
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
