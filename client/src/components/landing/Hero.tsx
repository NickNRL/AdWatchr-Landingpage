import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, PlayCircle } from "lucide-react";
import dashboardMock from "@assets/generated_images/adwatchr_dashboard_ui_mockup.png";

export default function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl opacity-50" />
        <div className="absolute top-40 left-10 w-[300px] h-[300px] bg-secondary/10 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Now in Private Beta
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1] mb-6">
              See Every Ad Your <br />
              <span className="text-gradient">Competitors Launch.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              Uncover creative strategies, spend signals, and landing pages in real-time. The intelligence tool for modern growth teams.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={onOpenModal} className="text-base px-8 h-12 rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all">
                Get Early Access <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8 h-12 rounded-full border-2 hover:bg-muted/50">
                <PlayCircle className="mr-2 w-4 h-4" /> See Demo
              </Button>
            </div>
            
            <div className="mt-8 flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-gray-200 flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                  </div>
                ))}
              </div>
              <p>Trusted by 400+ marketers</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-xl overflow-hidden shadow-2xl border border-white/20 glass-panel md:translate-x-6 hover:translate-y-[-5px] transition-transform duration-500">
               <img 
                 src={dashboardMock} 
                 alt="AdWatchr Dashboard" 
                 className="w-full h-auto object-cover"
               />
               {/* Floating Badge */}
               <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur shadow-lg rounded-lg p-3 border border-gray-100 animate-bounce duration-[3000ms]">
                 <div className="flex items-center gap-3">
                   <div className="bg-green-100 text-green-600 p-2 rounded-md">
                     <ArrowRight className="w-4 h-4 rotate-[-45deg]" />
                   </div>
                   <div>
                     <p className="text-xs text-muted-foreground">Competitor Spend</p>
                     <p className="font-bold text-sm text-foreground">+24% this week</p>
                   </div>
                 </div>
               </div>
            </div>
            {/* Background blob behind image */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-xl blur-2xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
