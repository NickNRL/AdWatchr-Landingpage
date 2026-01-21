import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Scan, Terminal } from "lucide-react";
import { motion } from "framer-motion";

export default function FooterCTA({ onOpenModal }: { onOpenModal: () => void }) {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.email && formData.name) {
      setSubmitted(true);
      setTimeout(() => {
        onOpenModal();
      }, 1000);
    }
  };

  return (
    <section className="py-32 bg-red-600 text-white relative overflow-hidden">
      {/* Tactical Texture */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_black_100%)] opacity-50" />
        <div className="w-full h-full bg-[size:20px_20px] bg-[radial-gradient(circle,_rgba(255,255,255,0.2)_1px,_transparent_1px)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-10">
            <div className="w-16 h-1 bg-white mb-2" />
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter uppercase italic">
            Early Access <br />Is Now Active.
          </h2>
          <p className="text-xl font-light tracking-widest text-white/80 mb-12 max-w-2xl mx-auto uppercase">
            Join the elite circle of marketing intelligence. Priority membership phase is currently active.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0 justify-center max-w-2xl mx-auto border-4 border-black/20 p-2 bg-black/10 backdrop-blur-sm">
              <Input 
                type="text" 
                placeholder="FULL NAME" 
                className="bg-transparent border-0 text-white placeholder:text-white/50 h-14 rounded-none px-6 focus-visible:ring-0 text-sm font-bold tracking-widest uppercase border-r border-white/10"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              <Input 
                type="email" 
                placeholder="BUSINESS EMAIL" 
                className="bg-transparent border-0 text-white placeholder:text-white/50 h-14 rounded-none px-6 focus-visible:ring-0 text-sm font-bold tracking-widest uppercase"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
              <Button type="submit" size="lg" className="h-14 px-10 rounded-none text-xs font-black uppercase tracking-[0.3em] bg-black hover:bg-zinc-900 text-white border-0 shrink-0">
                Request Access <Terminal className="ml-3 w-4 h-4" />
              </Button>
            </form>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-3 text-black font-black text-xl uppercase tracking-[0.2em]"
            >
              <Scan className="w-8 h-8 animate-pulse" />
              <span>Identity Verified. Connecting...</span>
            </motion.div>
          )}
          
          <p className="mt-10 text-[10px] font-black tracking-[0.4em] uppercase text-white/60">
            Secure Infrastructure. Verified Intelligence.
          </p>
        </div>
      </div>
    </section>
  );
}
