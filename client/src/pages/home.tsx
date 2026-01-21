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
import { Loader2 } from "lucide-react";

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
        title: "Access Requested!",
        description: "We've added you to the priority waitlist. Check your email soon.",
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20 selection:text-primary">
      <Navbar onOpenModal={handleOpenModal} />
      
      <main>
        <Hero onOpenModal={handleOpenModal} />
        
        {/* Logos / Social Proof */}
        <section className="py-12 border-y border-gray-100 bg-slate-50/50">
          <div className="container mx-auto px-6 text-center">
            <p className="text-sm font-semibold text-muted-foreground mb-8 uppercase tracking-wider">Trusted by growth teams at</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
               {/* Using text placeholders for logos as per standard, styled to look like logos */}
               {["Acme Corp", "GlobalBank", "Nebula", "Trio", "FoxRun"].map((logo) => (
                 <span key={logo} className="text-xl md:text-2xl font-bold font-heading text-slate-400">{logo}</span>
               ))}
            </div>
          </div>
        </section>

        <Features />

        {/* How It Works */}
        <section id="how-it-works" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
               <h2 className="text-3xl md:text-4xl font-bold mb-4">How it works</h2>
               <p className="text-lg text-muted-foreground">Three simple steps to better ad insights.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 relative">
               {/* Connecting Line (Desktop) */}
               <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gray-100 -z-10" />

               {[
                 { step: "01", title: "Connect", desc: "Select the competitors or categories you want to track." },
                 { step: "02", title: "Track", desc: "Our bots crawl social platforms 24/7 to capture new ads." },
                 { step: "03", title: "Act", desc: "Get alerts and analyze the winning creatives to inform your strategy." }
               ].map((item, i) => (
                 <div key={i} className="text-center bg-white p-4">
                   <div className="w-24 h-24 mx-auto bg-white border-4 border-slate-50 rounded-full flex items-center justify-center text-2xl font-bold text-primary shadow-sm mb-6 relative z-10">
                     {item.step}
                   </div>
                   <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                   <p className="text-muted-foreground">{item.desc}</p>
                 </div>
               ))}
            </div>
          </div>
        </section>

        <Pricing onOpenModal={handleOpenModal} />
        
        {/* Testimonials */}
        <section className="py-24 bg-white border-t border-gray-50">
          <div className="container mx-auto px-6">
             <h2 className="text-3xl font-bold text-center mb-12">Loved by performance marketers</h2>
             <div className="grid md:grid-cols-3 gap-8">
               {[
                 { q: "AdWatchr completely changed how we do creative research. We ship ads 3x faster now.", author: "Sarah Jenkins", role: "Head of Growth @ TechFlow" },
                 { q: "The spend estimates are surprisingly accurate. It helps us budget our campaigns effectively.", author: "Mike Ross", role: "CMO @ StartupX" },
                 { q: "Finally, a tool that actually tracks TikTok ads reliably. A game changer for our agency.", author: "Jessica Lee", role: "Media Buyer @ AdScale" }
               ].map((t, i) => (
                 <div key={i} className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                   <div className="flex gap-1 mb-4">
                     {[1,2,3,4,5].map(s => <span key={s} className="text-yellow-400">★</span>)}
                   </div>
                   <p className="text-lg text-foreground mb-6 font-medium">"{t.q}"</p>
                   <div>
                     <p className="font-bold">{t.author}</p>
                     <p className="text-sm text-muted-foreground">{t.role}</p>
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

      {/* Early Access Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Get Early Access</DialogTitle>
            <DialogDescription>
              Join the waitlist for AdWatchr. We're opening up spots every week.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="John Doe" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Work Email</Label>
              <Input id="email" type="email" placeholder="john@company.com" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="company">Company Name</Label>
              <Input id="company" placeholder="Acme Inc." required />
            </div>
            <DialogFooter className="mt-4">
              <Button type="submit" disabled={loading} className="w-full">
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Join Waitlist
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
