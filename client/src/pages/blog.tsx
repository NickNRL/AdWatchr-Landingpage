import { useState } from "react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { motion } from "framer-motion";

const posts = [
  {
    title: "How to Spy on Competitor Meta Ads in 2026",
    excerpt: "The landscape of competitor ad tracking is shifting. Learn how to use AI-powered surveillance to stay ahead of the curve.",
    date: "Jan 20, 2026",
    category: "TACTICAL"
  },
  {
    title: "Decrypting the TikTok Ad Algorithm",
    excerpt: "TikTok is the new frontier for growth. Discover the patterns behind the most successful TikTok ad campaigns this quarter.",
    date: "Jan 15, 2026",
    category: "SIGNAL"
  },
  {
    title: "Scout Agent AI: The Future of Market Research",
    excerpt: "Why manual competitor research is dead. Infiltrate your sector with autonomous intelligence agents.",
    date: "Jan 10, 2026",
    category: "AI INTEL"
  }
];

export default function BlogPage() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-primary/40 selection:text-white uppercase-headings relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0 tactical-mesh opacity-60" />
      <Navbar onOpenModal={() => setModalOpen(true)} />
      
      <main className="relative z-10 pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mb-24 border-l-4 border-red-600 pl-10">
            <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tight italic uppercase">Field Reports</h1>
            <p className="text-xl text-zinc-500 font-light tracking-widest uppercase">The latest marketing intelligence and tactical growth strategies.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {posts.map((post, index) => (
              <motion.div 
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[16/9] bg-zinc-900 mb-8 border border-white/5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-4 left-4 bg-red-600 px-3 py-1 text-[8px] font-black tracking-widest uppercase text-white">
                    {post.category}
                  </div>
                </div>
                <p className="text-[10px] font-black text-zinc-600 mb-4 uppercase tracking-[0.3em]">{post.date}</p>
                <h2 className="text-2xl font-black tracking-widest uppercase italic mb-4 group-hover:text-primary transition-colors">{post.title}</h2>
                <p className="text-zinc-500 font-light leading-relaxed mb-6 uppercase text-xs">{post.excerpt}</p>
                <div className="flex items-center gap-2 text-red-600 font-black text-[10px] tracking-widest uppercase">
                  Read Report <span className="text-lg">→</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
