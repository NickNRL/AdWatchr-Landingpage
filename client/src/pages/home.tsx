import { useState, useEffect } from "react";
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
import { Loader2, Fingerprint, Radar, Search, CheckCircle2, XCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://acgplrciphidshndqxdp.supabase.co";
const supabaseAnonKey = "sb_publishable_ANc4RiBBCqwL-5dljACELw_AiiYjaNK";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

import dashboardMock from "@assets/image_1769007885700.png";
import scoutMock from "@assets/image_1769007879379.png";

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}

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
      const { error } = await supabase
        .from("waitlist")
        .insert({ name, email });

      if (error) throw error;

      setModalOpen(false);
      toast({
        title: "ACCESS AUTHORIZED",
        description: "Protocol initiated. Welcome to the waitlist.",
      });
    } catch (error: any) {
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
      <div className="fixed inset-0 pointer-events-none z-0 tactical-mesh opacity-60" />
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_20%_30%,rgba(220,38,38,0.1)_0%,transparent_50%)]" />
      
      <Navbar onOpenModal={handleOpenModal} />
      
      <main className="relative z-10">
        <Hero onOpenModal={handleOpenModal} />
        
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

        <section className="py-32 bg-black relative border-b border-white/5">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
              <div className="border-l-4 border-red-600 pl-10">
                <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight uppercase italic">Interactive Scout Agent</h2>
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

            <ScoutMissionSimulator setModalOpen={setModalOpen} />
          </div>
        </section>

        <Features />

        <section id="how-it-works" className="py-32 bg-black overflow-hidden relative">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mb-24 border-l-4 border-red-600 pl-10">
               <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight uppercase italic">Mission Protocol</h2>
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

function ScoutMissionSimulator({ setModalOpen }: { setModalOpen: (open: boolean) => void }) {
  const [missionState, setMissionState] = useState<'idle' | 'scanning' | 'results'>('idle');
  const [foundCompetitors, setFoundCompetitors] = useState<any[]>([]);
  const [progress, setProgress] = useState(0);
  const [activeKeyword, setActiveKeyword] = useState("E-commerce");

  const keywords = ["Direct-to-Consumer", "SaaS Solutions", "Subscription Box", "Health & Wellness"];

  const startMission = () => {
    setMissionState('scanning');
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    const keywordInterval = setInterval(() => {
      setActiveKeyword(keywords[Math.floor(Math.random() * keywords.length)]);
    }, 600);

    setTimeout(() => {
      clearInterval(keywordInterval);
      setFoundCompetitors([
        { name: 'bigcommerce', ads: '46 ads', relevance: '85%', platform: 'Meta' },
        { name: 'squarespace', ads: '48 ads', relevance: '72%', platform: 'TikTok' },
        { name: 'shopify', ads: '124 ads', relevance: '98%', platform: 'Meta' },
        { name: 'klaviyo', ads: '32 ads', relevance: '91%', platform: 'Google' }
      ]);
      setMissionState('results');
    }, 3000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-zinc-950 border border-white/10 p-8 shadow-2xl relative overflow-hidden group">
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

      <div className="min-h-[400px] flex flex-col justify-center items-center gap-8 relative">
        <AnimatePresence mode="wait">
          {missionState === 'idle' && (
            <motion.div 
              key="idle"
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 1.05 }}
              className="text-center space-y-8"
            >
              <div className="w-24 h-24 bg-red-600/10 border border-red-600/20 mx-auto flex items-center justify-center rounded-full mb-8">
                <Radar className="w-10 h-10 text-red-600" />
              </div>
              <h3 className="text-3xl font-black tracking-[0.2em] uppercase italic text-white">Initialize Recon Mission</h3>
              <p className="text-[11px] text-zinc-500 uppercase tracking-widest max-w-md mx-auto leading-relaxed font-light">
                Configure your industry sector and deployment keywords to begin autonomous reconnaissance across Meta, TikTok, and Google libraries.
              </p>
              <div className="flex flex-wrap justify-center gap-3 max-w-sm mx-auto">
                {["E-COMMERCE", "SAAS", "DTC", "RETAIL"].map(tag => (
                  <span key={tag} className="text-[8px] font-black px-3 py-1 bg-zinc-900 border border-white/5 text-zinc-600 tracking-widest">{tag}</span>
                ))}
              </div>
              <Button 
                onClick={startMission}
                className="rounded-none bg-primary hover:bg-red-700 h-20 px-16 font-black uppercase tracking-[0.4em] text-[10px] border-b-4 border-red-900 active:translate-y-1 active:border-b-0 transition-all mt-8"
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
              className="w-full max-w-md space-y-10"
            >
              <div className="space-y-4">
                <div className="flex justify-between text-[10px] font-black tracking-widest text-zinc-400 uppercase">
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-3 h-3 animate-spin text-primary" />
                    Bypassing Ad Library Security...
                  </span>
                  <span className="text-primary">{progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-900 overflow-hidden relative">
                  <motion.div 
                    className="h-full bg-primary"
                    animate={{ width: `${progress}%` }}
                    transition={{ ease: "linear" }}
                  />
                  <div className="absolute inset-0 tactical-mesh opacity-50" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-zinc-900/50 border border-white/5">
                  <p className="text-[8px] text-zinc-600 uppercase font-black tracking-widest mb-2">Active Node</p>
                  <p className="text-[10px] text-white font-black tracking-widest uppercase italic">{activeKeyword}</p>
                </div>
                <div className="p-4 bg-zinc-900/50 border border-white/5">
                  <p className="text-[8px] text-zinc-600 uppercase font-black tracking-widest mb-2">Protocol</p>
                  <p className="text-[10px] text-white font-black tracking-widest uppercase italic">{activeKeyword}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 py-6 border-y border-white/10">
                <div className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 italic">Intercepting encrypted data streams...</span>
              </div>
            </motion.div>
          )}

          {missionState === 'results' && (
            <motion.div 
              key="results"
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }}
              className="w-full space-y-6"
            >
              <div className="flex justify-between items-end mb-8 border-b border-white/10 pb-6">
                <div>
                   <h4 className="text-2xl font-black tracking-widest uppercase italic text-white">Intel Briefing Secured</h4>
                   <p className="text-[9px] text-primary font-bold tracking-[0.2em] uppercase mt-2">4 SECTORS ANALYZED • 12 SIGNALS INTERCEPTED • 100% SUCCESS</p>
                </div>
                <Button variant="outline" className="rounded-none border-white/10 text-[10px] font-black tracking-widest uppercase text-zinc-500 hover:text-white" onClick={() => setMissionState('idle')}>New Mission</Button>
              </div>
              <div className="grid gap-4">
                {foundCompetitors.map((comp, i) => (
                  <motion.div 
                    key={comp.name}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.15 }}
                    className="flex items-center justify-between p-5 bg-zinc-900/50 border border-white/5 hover:border-red-600/30 hover:bg-zinc-900 transition-all group/item relative overflow-hidden"
                  >
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 bg-black border border-white/5 flex flex-col items-center justify-center text-center">
                        <span className="text-[8px] font-black text-zinc-600 uppercase">Match</span>
                        <span className="text-xs font-black text-primary italic">{comp.relevance}</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-black uppercase tracking-[0.2em] text-white text-sm">{comp.name}</span>
                          <span className="text-[9px] bg-red-950/50 text-red-500 px-2 py-0.5 border border-red-900/50 font-black uppercase tracking-widest">{comp.platform}</span>
                        </div>
                        <div className="flex items-center gap-3 mt-2">
                           <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest">{comp.ads} ACTIVE</span>
                           <span className="w-1 h-1 bg-zinc-800 rounded-full" />
                           <span className="text-[9px] text-zinc-600 font-bold uppercase tracking-widest italic">Signal: SCALE</span>
                        </div>
                      </div>
                    </div>
                    <Button size="sm" className="bg-red-600 hover:bg-red-700 rounded-none h-10 px-4 text-[9px] font-black uppercase tracking-widest" onClick={() => setModalOpen(true)}>
                      Decrypt Intel
                    </Button>
                  </motion.div>
                ))}
              </div>
              <div className="pt-6 text-center">
                <Button onClick={() => setModalOpen(true)} className="rounded-none bg-primary hover:bg-red-700 h-16 px-12 font-black uppercase tracking-[0.3em] text-[10px]">
                  Unlock Full Dashboard Access
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="absolute bottom-4 left-4 text-[6px] font-black text-zinc-800 tracking-[1em] uppercase pointer-events-none">00-A // TACTICAL OVERLAY // V4.2.0-STABLE</div>
    </div>
  );
}
