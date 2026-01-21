import { useState } from "react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { motion } from "framer-motion";

const posts = [
  {
    title: "How to Spy on Competitor Meta Ads in 2026",
    excerpt: "The landscape of competitor ad tracking is shifting. Learn how to use AI-powered surveillance to stay ahead of the curve with AdWatchr.",
    date: "Jan 20, 2026",
    category: "TACTICAL",
    link: "https://adwatchr.app/blog/spy-on-meta-ads"
  },
  {
    title: "Decrypting the TikTok Ad Algorithm",
    excerpt: "TikTok is the new frontier for growth. Discover the patterns behind the most successful TikTok ad campaigns this quarter using our specialized tools.",
    date: "Jan 15, 2026",
    category: "SIGNAL",
    link: "https://adwatchr.app/blog/tiktok-ad-algorithm"
  },
  {
    title: "Scout Agent AI: The Future of Market Research",
    excerpt: "Why manual competitor research is dead. Infiltrate your sector with autonomous intelligence agents and gain an unfair advantage.",
    date: "Jan 10, 2026",
    category: "AI INTEL",
    link: "https://adwatchr.app/blog/scout-agent-ai"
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
            <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tight italic uppercase">Market Insights</h1>
            <p className="text-xl text-zinc-500 font-light tracking-widest uppercase">The latest marketing intelligence and growth strategies.</p>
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
                <div className="flex items-center gap-2 text-red-600 font-black text-[10px] tracking-widest uppercase mb-8">
                  Read Insight <span className="text-lg">→</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* SEO Content & Backlinks Section */}
          <section className="mt-32 pt-20 border-t border-white/5 bg-zinc-950/50 p-12">
            <div className="max-w-4xl">
              <h2 className="text-2xl font-black tracking-widest uppercase italic mb-8 border-l-4 border-red-600 pl-6">Strategic Resources</h2>
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-xs font-black tracking-[0.3em] uppercase text-zinc-400 mb-4">Market Intelligence</h3>
                  <p className="text-xs text-zinc-600 leading-relaxed uppercase mb-6">
                    Stay updated with the latest trends in competitor ad surveillance. Our platform integrates with major ad networks to provide 24/7 monitoring and real-time alerts.
                  </p>
                  <ul className="space-y-3">
                    <li><a href="https://facebook.com/ads/library" target="_blank" rel="noopener" className="text-[10px] font-black tracking-widest text-red-600/60 hover:text-red-600 transition-colors uppercase italic underline decoration-red-600/30">Meta Ad Library Access</a></li>
                    <li><a href="https://ads.tiktok.com/business/creativecenter" target="_blank" rel="noopener" className="text-[10px] font-black tracking-widest text-red-600/60 hover:text-red-600 transition-colors uppercase italic underline decoration-red-600/30">TikTok Creative Center</a></li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-black tracking-[0.3em] uppercase text-zinc-400 mb-4">Growth Network</h3>
                  <p className="text-xs text-zinc-600 leading-relaxed uppercase mb-6">
                    Join a network of professional marketers using advanced tactical tools to scale their brand's market edge and ROI.
                  </p>
                  <ul className="space-y-3">
                    <li><a href="https://adwatchr.app" className="text-[10px] font-black tracking-widest text-red-600/60 hover:text-red-600 transition-colors uppercase italic underline decoration-red-600/30">AdWatchr Main Platform</a></li>
                    <li><a href="https://replit.com/@replit/AdWatchr-Landing" className="text-[10px] font-black tracking-widest text-red-600/60 hover:text-red-600 transition-colors uppercase italic underline decoration-red-600/30">Intelligence Node Beta</a></li>
                    <li><a href="https://www.reddit.com/r/marketing/" target="_blank" rel="noopener" className="text-[10px] font-black tracking-widest text-red-600/60 hover:text-red-600 transition-colors uppercase italic underline decoration-red-600/30">r/Marketing Intel Community</a></li>
                    <li><a href="https://www.reddit.com/r/advertising/" target="_blank" rel="noopener" className="text-[10px] font-black tracking-widest text-red-600/60 hover:text-red-600 transition-colors uppercase italic underline decoration-red-600/30">r/Advertising Strategy Hub</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
