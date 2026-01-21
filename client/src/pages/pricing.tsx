import { useState } from "react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import Pricing from "@/components/landing/Pricing";

export default function PricingPage() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-primary/40 selection:text-white uppercase-headings relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0 tactical-mesh opacity-60" />
      <Navbar onOpenModal={() => setModalOpen(true)} />
      
      <main className="relative z-10 pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mb-24 border-l-4 border-red-600 pl-10">
            <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tight italic uppercase">Authorization</h1>
            <p className="text-xl text-zinc-500 font-light tracking-widest uppercase">Simple, transparent deployment tiers. No hidden fees.</p>
          </div>

          <Pricing onOpenModal={() => setModalOpen(true)} />

          <div className="mt-32 max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-black tracking-widest uppercase italic mb-8">Enterprise Operations</h2>
            <p className="text-zinc-400 font-light leading-relaxed mb-10">
              Need custom intelligence deployments, API access, or white-labeled field reports for your entire agency? Our Command Center tier is designed for large-scale growth units requiring maximum surveillance capacity.
            </p>
            <div className="inline-block border-2 border-white/10 p-10 bg-zinc-950/50">
              <p className="text-[10px] font-black tracking-[0.4em] uppercase text-zinc-500 mb-4">Contact Command</p>
              <a href="mailto:ops@adwatchr.app" className="text-2xl font-black text-white hover:text-primary transition-colors italic uppercase">ops@adwatchr.app</a>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
