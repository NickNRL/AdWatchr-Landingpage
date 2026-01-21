import { useState } from "react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import Features from "@/components/landing/Features";
import { motion } from "framer-motion";
import { ShieldCheck, Radar, Search, Target, Cpu, Monitor, Activity, Users } from "lucide-react";

export default function FeaturesPage() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-primary/40 selection:text-white uppercase-headings relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0 tactical-mesh opacity-60" />
      <Navbar onOpenModal={() => setModalOpen(true)} />
      
      <main className="relative z-10 pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mb-24 border-l-4 border-red-600 pl-10">
            <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tight italic uppercase">Advanced Features</h1>
            <p className="text-xl text-zinc-500 font-light tracking-widest uppercase">The most powerful marketing intelligence arsenal ever built.</p>
          </div>

          <Features />

          <div className="mt-32 grid md:grid-cols-2 gap-16">
            <div className="p-12 border border-white/10 bg-zinc-950/50 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Radar className="w-32 h-32 text-primary" />
              </div>
              <h2 className="text-3xl font-black tracking-widest uppercase italic mb-6">Autonomous Scout Agent</h2>
              <p className="text-zinc-400 font-light leading-relaxed mb-8">
                Our proprietary Scout Agent AI doesn't just track known competitors—it finds new ones. By analyzing market shifts and keyword deployments across the Meta Ad Library, AdWatchr identifies emerging threats to your market share before they scale.
              </p>
              <ul className="space-y-4">
                {["Competitor Discovery AI", "Market Shift Detection", "Keyword Signal Analysis", "Automated Sector Mapping"].map(item => (
                  <li key={item} className="flex items-center gap-3 text-[10px] font-black tracking-widest uppercase text-zinc-500">
                    <ShieldCheck className="w-4 h-4 text-red-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-12 border border-white/10 bg-zinc-950/50 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Monitor className="w-32 h-32 text-primary" />
              </div>
              <h2 className="text-3xl font-black tracking-widest uppercase italic mb-6">Funnel Decryption</h2>
              <p className="text-zinc-400 font-light leading-relaxed mb-8">
                Go beyond the ad creative. AdWatchr automatically captures and archives competitor landing pages, tracking every change, A/B test, and pricing update. Map out their entire customer journey from click to conversion.
              </p>
              <ul className="space-y-4">
                {["Landing Page Archiving", "A/B Test Detection", "Pricing Change Alerts", "Full Funnel Visualization"].map(item => (
                  <li key={item} className="flex items-center gap-3 text-[10px] font-black tracking-widest uppercase text-zinc-500">
                    <ShieldCheck className="w-4 h-4 text-red-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
