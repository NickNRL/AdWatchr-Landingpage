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
import { Loader2, Fingerprint, ShieldCheck, Radar, Search, CheckCircle2, XCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://acgplrciphidshndqxdp.supabase.co";
const supabaseAnonKey = "sb_publishable_ANc4RiBBCqwL-5dljACELw_AiiYjaNK";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

import dashboardMock from "@assets/image_1769007885700.png";
import scoutMock from "@assets/image_1769007879379.png";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleOpenModal = () => setModalOpen(true);
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name")?.toString();
    const email = formData.get("email")?.toString();

    console.log("Submitting to waitlist:", { name, email });

    if (!name || !email) {
      toast({
        variant: "destructive",
        title: "VALIDATION ERROR",
        description: "Please ensure all fields are filled correctly.",
      });
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from("waitlist")
        .insert({ 
          name: name, 
          email: email 
        })
        .select();

      if (error) {
        console.error("Supabase Error Details:", error);
        throw error;
      }

      console.log("Submission successful:", data);

      setModalOpen(false);
      toast({
        title: "ACCESS AUTHORIZED",
        description: "Protocol initiated. Welcome to the waitlist.",
      });
    } catch (error: any) {
      console.error("Catch Error:", error);
      toast({
        variant: "destructive",
        title: "AUTHORIZATION FAILED",
        description: error.message || "Failed to connect to the intelligence network.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-primary/40 selection:text-white uppercase-headings relative overflow-x-hidden">
      {/* Background Layering */}
      <div className="fixed inset-0 pointer-events-none z-0 tactical-mesh opacity-60" />
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_20%_30%,rgba(220,38,38,0.1)_0%,transparent_50%)]" />
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_80%_70%,rgba(220,38,38,0.08)_0%,transparent_50%)]" />
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.05)_0%,transparent_70%)]" />

      {/* Floating Tactical Particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            opacity: [0.1, 0.2, 0.1] 
          }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-[20%] left-[15%] w-1 h-20 bg-primary/20 blur-sm"
        />
        <motion.div 
          animate={{ 
            y: [0, 20, 0],
            opacity: [0.05, 0.15, 0.05] 
          }}
          transition={{ duration: 7, repeat: Infinity, delay: 1 }}
          className="absolute top-[60%] right-[10%] w-1 h-32 bg-primary/10 blur-sm"
        />
      </div>

      <Navbar onOpenModal={handleOpenModal} />
      
      <main className="relative z-10">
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

        {/* Interactive Scout Mission Simulator */}
        <section className="py-32 bg-black relative border-b border-white/5">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
              <div className="border-l-4 border-red-600 pl-10">
                <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Interactive Scout Agent</h2>
                <p className="text-xl text-zinc-500 font-light tracking-widest uppercase italic">Simulate a competitor infiltration mission below.</p>
              </div>
              <div className="relative group">
                <div className="absolute inset-0 bg-red-600/10 blur-2xl group-hover:bg-red-600/20 transition-all duration-700" />
                <img 
                  src={scoutMock} 
                  alt="Scout Agent AI Infiltration Interface" 
                  className="relative z-10 w-full rounded-sm border border-white/10 shadow-2xl"
                />
              </div>
            </div>

            <ScoutMissionSimulator />
          </div>
        </section>

        <Features />

        {/* Tactical Pipeline (How It Works) */}
        <section id="how-it-works" className="py-32 bg-black overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-red-600/5 blur-[120px] -z-10" />
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mb-24 border-l-4 border-red-600 pl-10">
               <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Mission Protocol</h2>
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
                     <h3 className="text-2xl font-black mb-4 tracking-widest uppercase italic group-hover:text-primary transition-colors">{item.title}</h3>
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
                { label: "Active Users", val: "500+" },
                { label: "Surveillance", val: "24/7" }
              ].map((stat, i) => (
                <div key={i} className="p-10 border border-white/5 bg-black/50 hover:border-red-600/30 transition-all duration-500 group">
                  <p className="text-4xl font-black text-white italic mb-3 group-hover:scale-110 transition-transform">{stat.val}</p>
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
              <Label htmlFor="name-input" className="text-[10px] font-black tracking-widest text-zinc-400 uppercase">Full Name</Label>
              <Input id="name-input" name="name" type="text" placeholder="YOUR NAME" required className="bg-zinc-900 border-white/10 rounded-none h-14 text-sm font-black tracking-widest uppercase text-white placeholder:text-zinc-700 focus-visible:ring-red-600" />
            </div>
            <div className="grid gap-4">
              <Label htmlFor="email-input" className="text-[10px] font-black tracking-widest text-zinc-400 uppercase">Secure Work Email</Label>
              <Input id="email-input" name="email" type="email" placeholder="USER@COMPANY.COM" required className="bg-zinc-900 border-white/10 rounded-none h-14 text-sm font-black tracking-widest uppercase text-white placeholder:text-zinc-700 focus-visible:ring-red-600" />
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

function ScoutMissionSimulator() {
  const [missionState, setMissionState] = useState<'idle' | 'scanning' | 'results'>('idle');
  const [foundCompetitors, setFoundCompetitors] = useState<any[]>([]);

  const startMission = () => {
    setMissionState('scanning');
    setTimeout(() => {
      setFoundCompetitors([
        { name: 'bigcommerce', ads: '46 ads', status: 'pending', relevance: '85%' },
        { name: 'squarespace', ads: '48 ads', status: 'pending', relevance: '72%' },
        { name: 'shopify', ads: '124 ads', status: 'approved', relevance: '98%' }
      ]);
      setMissionState('results');
    }, 3000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-zinc-950 border border-white/10 p-8 shadow-2xl relative overflow-hidden group">
      {/* Simulation HUD Decor */}
      <div className="absolute top-0 left-0 w-full h-1 bg-primary/20" />
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-3">
          <Radar className={cn("w-5 h-5", missionState === 'scanning' ? "text-primary animate-spin" : "text-zinc-600")} />
          <span className="text-[10px] font-black tracking-[0.3em] uppercase text-white">Scout Agent v4.2</span>
        </div>
        <div className="flex items-center gap-2">
          <div className={cn("w-2 h-2 rounded-full", missionState === 'idle' ? "bg-zinc-700" : missionState === 'scanning' ? "bg-amber-500 animate-pulse" : "bg-green-500")} />
          <span className="text-[8px] font-black tracking-widest uppercase text-zinc-500">
            {missionState === 'idle' ? 'Ready' : missionState === 'scanning' ? 'Infiltrating' : 'Intel Secured'}
          </span>
        </div>
      </div>

      <div className="min-h-[300px] flex flex-col justify-center items-center gap-8 relative">
        <AnimatePresence mode="wait">
          {missionState === 'idle' && (
            <motion.div 
              key="idle"
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="text-center space-y-8"
            >
              <h3 className="text-2xl font-black tracking-[0.2em] uppercase italic text-zinc-400">Initialize New Mission</h3>
              <p className="text-[10px] text-zinc-600 uppercase tracking-widest max-w-md mx-auto">Configure your industry sector and deployment keywords to begin autonomous reconnaissance.</p>
              <Button 
                onClick={startMission}
                className="rounded-none bg-primary hover:bg-red-700 h-16 px-12 font-black uppercase tracking-[0.3em] text-[10px]"
              >
                Launch Scout Agent
              </Button>
            </motion.div>
          )}

          {missionState === 'scanning' && (
            <motion.div 
              key="scanning"
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="w-full max-w-md space-y-6"
            >
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-black tracking-widest text-zinc-500 uppercase">
                  <span>Infiltrating Meta Ad Library...</span>
                  <span>74%</span>
                </div>
                <div className="w-full h-1 bg-zinc-900 overflow-hidden">
                  <motion.div 
                    initial={{ x: '-100%' }}
                    animate={{ x: '0%' }}
                    transition={{ duration: 3 }}
                    className="h-full bg-primary"
                  />
                </div>
              </div>
              <div className="flex items-center gap-4 py-4 border-y border-white/5 opacity-50">
                <Search className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 italic">Scanning: E-commerce & Retail Competitors...</span>
              </div>
            </motion.div>
          )}

          {missionState === 'results' && (
            <motion.div 
              key="results"
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="w-full space-y-4"
            >
              <div className="flex justify-between items-end mb-8 border-b border-white/10 pb-4">
                <div>
                   <h4 className="text-xl font-black tracking-widest uppercase italic">E-commerce Competitors</h4>
                   <p className="text-[8px] text-zinc-500 font-bold tracking-[0.2em] uppercase mt-1">3 keywords • 8 discovered • 0 tracked</p>
                </div>
                <Button variant="ghost" className="text-[10px] font-black tracking-widest uppercase text-zinc-500" onClick={() => setMissionState('idle')}>Reset Mission</Button>
              </div>
              
              <div className="grid gap-4">
                {foundCompetitors.map((comp, i) => (
                  <motion.div 
                    key={comp.name}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center justify-between p-6 bg-white/5 border border-white/5 hover:border-red-600/30 transition-all group/item"
                  >
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 bg-zinc-900 flex items-center justify-center text-xs font-black text-zinc-500 uppercase">
                        {comp.relevance.replace('%', '')}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-black uppercase tracking-widest text-white">{comp.name}</span>
                          <span className="text-[8px] text-zinc-600 font-bold uppercase tracking-widest italic">{comp.ads} • {comp.status}</span>
                        </div>
                        <p className="text-[9px] text-zinc-500 mt-1 uppercase tracking-wider font-light italic">Found via keyword search with {comp.relevance} relevance.</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 border border-white/10 hover:bg-primary hover:border-primary transition-colors">
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 border border-white/10 hover:bg-zinc-800 transition-colors">
                        <XCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Decorative Tech Grid */}
      <div className="absolute bottom-4 right-4 text-[6px] font-black text-zinc-800 tracking-[1em] uppercase pointer-events-none">
        00-A // TACTICAL OVERLAY // PRIVA-BETA
      </div>
    </div>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
