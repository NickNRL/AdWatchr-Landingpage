import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap, Globe, Search, Layers, Monitor, Activity } from "lucide-react";
import dashboardMock from "@assets/generated_images/adwatchr_dashboard_ui_mockup.png";

export default function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-background">
      {/* Background Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-8 rounded-full">
              <Sparkles className="w-3 h-3" />
              AI-Powered Marketing Intelligence
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1] mb-8">
              See Every Ad Your <br />
              <span className="text-gradient">Competitors Launch.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed font-light">
              Automated surveillance for the modern growth team. Track Facebook & Instagram ads in real-time and discover competitors you never knew existed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={onOpenModal} className="text-base font-semibold rounded-full bg-primary hover:bg-primary/90 h-14 px-10 shadow-lg shadow-primary/20 transition-all">
                Join the Waitlist <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="text-base font-semibold rounded-full border-white/10 hover:bg-white/5 h-14 px-10 backdrop-blur-sm">
                Watch Demo Video
              </Button>
            </div>
            
            <div className="mt-12 flex items-center gap-4 text-sm text-muted-foreground">
               <div className="flex -space-x-2">
                 {[1, 2, 3, 4].map((i) => (
                   <img key={i} src={`https://i.pravatar.cc/100?img=${i + 10}`} className="w-8 h-8 rounded-full border-2 border-background" alt="User" />
                 ))}
               </div>
               <p><span className="text-white font-bold">500+</span> marketers already in line</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 p-2 glass-panel rounded-2xl overflow-hidden marketing-glow">
               <img 
                 src={dashboardMock} 
                 alt="AdWatchr Marketing Dashboard" 
                 className="w-full h-auto object-cover rounded-xl"
               />
               
               {/* Floating Stats */}
               <div className="absolute top-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl hidden md:block animate-bounce duration-[4000ms]">
                 <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <p className="text-xs font-bold text-white uppercase tracking-wider">New Ad Detected</p>
                 </div>
               </div>
            </div>
            
            {/* Background Decor */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl blur-2xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
