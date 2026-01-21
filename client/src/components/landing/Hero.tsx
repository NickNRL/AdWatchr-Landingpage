import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Crosshair, Lock, ShieldAlert, Zap, Globe, Heart } from "lucide-react";
import dashboardMock from "@assets/generated_images/james_bond_style_intelligence_dashboard_mockup.png";

export default function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-background">
      {/* Pride Gradient Background Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,#FF0000,#FF7F00,#FFFF00,#00FF00,#0000FF,#8B00FF)] mix-blend-overlay pointer-events-none" />
      
      {/* Tactical Grid with Color */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-20" />
      
      {/* Rainbow Scanner Effect */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FF0000] via-[#FFFF00] to-[#8B00FF] animate-scan z-20 opacity-50" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/5 border border-primary/30 text-primary text-[10px] font-bold tracking-[0.2em] uppercase mb-8 rounded-full">
              <Heart className="w-3 h-3 animate-pulse fill-primary" />
              Inclusive Intelligence Operations
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white leading-[0.9] mb-8 uppercase">
              Pride <br />
              <span className="text-gradient-pride">Intelligence.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed font-light tracking-wide border-l-4 border-gradient-to-b from-red-500 to-purple-500 pl-6 border-primary">
              Full-spectrum surveillance for the inclusive growth era. Track competitor moves with high-fidelity pride. Decrypt every signal in the rainbow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={onOpenModal} className="text-sm font-bold tracking-widest uppercase rounded-full bg-primary hover:bg-primary/80 h-14 px-10 shadow-lg shadow-primary/20 transition-all">
                Join Operation <Crosshair className="ml-3 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="text-sm font-bold tracking-widest uppercase rounded-full border-2 border-white/20 hover:bg-white/10 h-14 px-10">
                <Lock className="mr-3 w-4 h-4" /> Secure Demo
              </Button>
            </div>
            
            <div className="mt-12 flex items-center gap-8 text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
               <div className="flex items-center gap-2">
                 <Zap className="w-4 h-4 text-[#FFFF00]" />
                 <span>400+ Rainbow Operatives</span>
               </div>
               <div className="flex items-center gap-2">
                 <Globe className="w-4 h-4 text-[#00FF00]" />
                 <span>Universal Sector Coverage</span>
               </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 p-1 bg-white/5 border border-white/10 rounded-2xl overflow-hidden rainbow-shadow">
               <img 
                 src={dashboardMock} 
                 alt="Marketing Intelligence Dashboard" 
                 className="w-full h-auto object-cover opacity-90"
               />
               
               <div className="absolute inset-0 pointer-events-none border-[20px] border-black/10 mix-blend-overlay" />
               <div className="absolute top-4 right-4 bg-gradient-to-r from-red-500 to-purple-500 px-3 py-1 text-[8px] font-bold text-white tracking-widest animate-pulse rounded-full">
                 INCLUSIVE SURVEILLANCE
               </div>
            </div>
            
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-[#FF0000]" />
            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-[#8B00FF]" />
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
