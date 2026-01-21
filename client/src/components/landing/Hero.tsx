import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Crosshair, Lock, ShieldAlert } from "lucide-react";
import dashboardMock from "@assets/generated_images/james_bond_style_intelligence_dashboard_mockup.png";

export default function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-black">
      {/* Tactical Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-20" />
      
      {/* Scanner Effect */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent animate-scan z-20 opacity-50" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-red-900/20 border border-red-500/30 text-red-500 text-[10px] font-bold tracking-[0.2em] uppercase mb-8">
              <ShieldAlert className="w-3 h-3 animate-pulse" />
              Classified Intelligence Access
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white leading-[0.9] mb-8 uppercase italic">
              Targeted <br />
              <span className="text-primary not-italic">Intelligence.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed font-light tracking-wide border-l-2 border-red-500 pl-6">
              Infiltrate competitor strategies. Decrypt spending signals. Neutralize the unknown. The ultimate weapon for tactical market dominance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={onOpenModal} className="text-sm font-bold tracking-widest uppercase rounded-none bg-primary hover:bg-red-700 h-14 px-10 border-b-4 border-red-900 transition-all">
                Join Operation <Crosshair className="ml-3 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="text-sm font-bold tracking-widest uppercase rounded-none border-2 border-white/20 hover:bg-white/10 h-14 px-10">
                <Lock className="mr-3 w-4 h-4" /> Surveillance Demo
              </Button>
            </div>
            
            <div className="mt-12 flex items-center gap-6 text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-zinc-900 grayscale hover:grayscale-0 transition-all">
                    <img src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="Operative" className="opacity-70" />
                  </div>
                ))}
              </div>
              <p>400+ Active Operatives</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 p-1 bg-white/5 border border-white/10 shadow-[0_0_50px_rgba(255,0,0,0.1)]">
               <img 
                 src={dashboardMock} 
                 alt="AdWatchr Tactical Dashboard" 
                 className="w-full h-auto object-cover opacity-90"
               />
               
               {/* Tactical Overlays */}
               <div className="absolute inset-0 pointer-events-none border-[20px] border-black/10 mix-blend-overlay" />
               <div className="absolute top-4 right-4 bg-red-600 px-2 py-1 text-[8px] font-bold text-white tracking-widest animate-pulse">
                 LIVE SURVEILLANCE
               </div>
            </div>
            
            {/* Corner Accents */}
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-red-500" />
            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-red-500" />
          </motion.div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          0% { transform: translateY(0); }
          100% { transform: translateY(100vh); }
        }
        .animate-scan {
          animation: scan 10s linear infinite;
        }
      `}} />
    </section>
  );
}
