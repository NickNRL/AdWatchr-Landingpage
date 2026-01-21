import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Crosshair, Lock, ShieldAlert, Zap, Globe, Radar, Play } from "lucide-react";
import dashboardMock from "@assets/generated_images/adwatchr_premium_marketing_intelligence_dashboard_ui_mockup.png";

export default function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const headlines = ["Market Edge", "Ad ROI", "Campaign Intel"];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % headlines.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
      <div className="scanner-line opacity-30" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-red-950/30 border border-red-500/40 text-red-500 text-[10px] font-black tracking-[0.3em] uppercase mb-10">
              <Radar className="w-3 h-3 animate-pulse" />
              Intelligence Access: Initializing
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter text-white leading-[0.85] mb-8 uppercase italic">
              Scale Your <br />
              <div className="h-[1.1em] overflow-hidden relative">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={headlines[headlineIndex]}
                    initial={{ y: 20, opacity: 0, filter: "blur(10px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: -20, opacity: 0, filter: "blur(10px)" }}
                    transition={{ 
                      duration: 0.4, 
                      ease: [0.23, 1, 0.32, 1]
                    }}
                    className="text-primary not-italic absolute left-0"
                  >
                    {headlines[headlineIndex]}.
                  </motion.span>
                </AnimatePresence>
              </div>
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-lg leading-relaxed font-light tracking-wide mx-auto lg:mx-0 border-l-4 border-red-600 pl-6">
              Gain a clear competitive advantage with real-time ad tracking and strategic insights. Start with full-spectrum ad monitoring, and unlock landing page and content analytics as we expand.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={onOpenModal} className="text-xs font-black tracking-[0.3em] uppercase rounded-none bg-primary hover:bg-red-700 h-16 px-12 border-b-4 border-red-900 transition-all">
                Get Early Access <Crosshair className="ml-3 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-xs font-black tracking-[0.3em] uppercase rounded-none border-2 border-white/20 hover:bg-white/10 h-16 px-12">
                <Play className="mr-3 w-4 h-4 fill-white" /> Platform Overview
              </Button>
            </div>
            
            <div className="mt-12 flex items-center gap-10 text-[10px] font-black tracking-[0.4em] uppercase text-zinc-600">
               <div className="flex items-center gap-2">
                 <Zap className="w-4 h-4 text-primary" />
                 <span>500+ Early Access Users</span>
               </div>
               <div className="flex items-center gap-2">
                 <Globe className="w-4 h-4 text-primary" />
                 <span>Global Analytics</span>
               </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative perspective-1000"
          >
            <div className="relative z-10 p-1 bg-white/5 border border-white/10 shadow-[0_0_60px_rgba(255,0,0,0.15)] rounded-sm group overflow-hidden max-w-xl mx-auto lg:mx-0">
               <div className="relative overflow-hidden cursor-pointer group-hover:scale-[1.01] transition-transform duration-700">
                  <img 
                    src={dashboardMock} 
                    alt="AdWatchr Marketing Intelligence Dashboard - Competitor Ad Library Tracking" 
                    className="w-full h-auto object-cover opacity-90 transition-all duration-700"
                  />
                  <div className="absolute top-[30%] left-[20%] w-4 h-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-primary/80 border border-white/20"></span>
                  </div>
                  <div className="absolute top-[60%] left-[45%] w-4 h-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 delay-300"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-primary/80 border border-white/20"></span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="bg-primary px-4 py-2 text-[10px] font-black tracking-widest text-white uppercase">Initialize Ad Scout</div>
                  </div>
               </div>
               <div className="absolute top-6 right-6 bg-red-600 px-3 py-1.5 text-[9px] font-black text-white tracking-widest animate-pulse z-30">
                 PHASE 1: LIVE SURVEILLANCE
               </div>
            </div>
            <div className="absolute -top-6 -left-6 w-16 h-16 border-t-2 border-l-2 border-red-600 opacity-50" />
            <div className="absolute -bottom-6 -right-6 w-16 h-16 border-b-2 border-r-2 border-red-600 opacity-50" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
