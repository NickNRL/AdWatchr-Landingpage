import { useState } from "react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { motion } from "framer-motion";
import { Link } from "wouter";

import stock1 from "@assets/generated_images/state_of_competitor_surveillance_2026.png";
import stock2 from "@assets/generated_images/meta_ads_surveillance_dashboard_ui.png";
import stock3 from "@assets/generated_images/tiktok_ad_algorithm_analysis_ui.png";
import stock4 from "@assets/generated_images/ai_scout_agent_market_research.png";
import stock5 from "@assets/generated_images/dynamic_vs_static_ad_creative_comparison.png";
import stock6 from "@assets/generated_images/scaling_signals_analytics_chart.png";

const posts = [
  {
    title: "How to Spy on Competitor Meta Ads in 2026",
    excerpt: "The landscape of competitor ad tracking is shifting. Learn how to use AI-powered surveillance to stay ahead of the curve with AdWatchr.",
    date: "Jan 20, 2026",
    category: "TACTICAL",
    link: "/blog/meta-ads",
    readTime: "5 MIN READ",
    author: "AGR-01",
    image: stock2
  },
  {
    title: "Decrypting the TikTok Ad Algorithm",
    excerpt: "TikTok is the new frontier for growth. Discover the patterns behind the most successful TikTok ad campaigns this quarter using our specialized tools.",
    date: "Jan 15, 2026",
    category: "SIGNAL",
    link: "/blog/tiktok-ads",
    readTime: "4 MIN READ",
    author: "AGR-02",
    image: stock3
  },
  {
    title: "Scout Agent AI: The Future of Market Research",
    excerpt: "Why manual competitor research is dead. Infiltrate your sector with autonomous intelligence agents and gain an unfair advantage.",
    date: "Jan 10, 2026",
    category: "AI INTEL",
    link: "/blog/scout-ai",
    readTime: "6 MIN READ",
    author: "AGR-01",
    image: stock4
  },
  {
    title: "The Death of Static Creative",
    excerpt: "Dynamic creative is taking over. Analysis of 10,000 top-performing ads shows a 40% increase in motion-based conversion rates.",
    date: "Jan 05, 2026",
    category: "CREATIVE",
    link: "/blog/dynamic-creative",
    readTime: "7 MIN READ",
    author: "AGR-03",
    image: stock5
  },
  {
    title: "Scaling Past $10k/Day: The Signal Problem",
    excerpt: "When you hit scale, data attribution breaks. Learn how to use competitor scaling signals to benchmark your own growth trajectory.",
    date: "Jan 02, 2026",
    category: "SCALING",
    link: "/blog/scaling-signals",
    readTime: "5 MIN READ",
    author: "AGR-01",
    image: stock6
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
            <p className="text-xl text-zinc-500 font-light tracking-widest uppercase">Decrypted marketing intelligence and sector reports.</p>
          </div>

          {/* Featured Post */}
          <Link href="/blog/surveillance-2026">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-24 relative group cursor-pointer"
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center bg-zinc-950/50 border border-white/5 p-8 lg:p-12">
                <div className="aspect-video bg-zinc-900 overflow-hidden relative border border-white/10">
                  <img 
                    src={stock1} 
                    alt="2026 State of Competitor Surveillance" 
                    className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent" />
                  <div className="absolute inset-0 tactical-mesh opacity-20" />
                </div>
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="bg-red-600 px-3 py-1 text-[10px] font-black tracking-[0.3em] uppercase">FEATURED REPORT</span>
                    <span className="text-zinc-600 text-[10px] font-black tracking-[0.3em]">PHASE 1 // LIVE</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase italic mb-6 leading-tight group-hover:text-primary transition-colors">
                    The 2026 State of <br />Competitor Surveillance
                  </h2>
                  <p className="text-zinc-500 font-light leading-relaxed mb-10 uppercase text-sm tracking-wide">
                    Our quarterly briefing on the shift from manual research to autonomous intelligence agents. Discover how the top 1% of brands are using AdWatchr to outpace market saturation.
                  </p>
                  <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-zinc-800 rounded-none border border-red-600/30 flex items-center justify-center text-[10px] font-black">INT</div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest">AGENT AGR-01</p>
                        <p className="text-[8px] text-zinc-600 uppercase tracking-widest">Lead Intelligence Analyst</p>
                      </div>
                    </div>
                    <div className="text-red-600 font-black text-[10px] tracking-widest uppercase flex items-center gap-2 group-hover:gap-4 transition-all">
                      READ DOSSIER <span className="text-xl">→</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </Link>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-32">
            {posts.map((post, index) => (
              <Link key={post.title} href={post.link}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group cursor-pointer flex flex-col h-full"
                >
                  <div className="aspect-[16/9] bg-zinc-900 mb-8 border border-white/5 relative overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute top-4 left-4 bg-red-600 px-3 py-1 text-[8px] font-black tracking-widest uppercase text-white">
                      {post.category}
                    </div>
                    <div className="absolute bottom-4 left-4 text-[10px] font-black tracking-widest text-zinc-500 group-hover:text-white transition-colors uppercase">
                      {post.readTime}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <p className="text-[10px] font-black text-zinc-700 uppercase tracking-[0.3em]">{post.date}</p>
                    <div className="h-px flex-1 bg-white/5" />
                    <p className="text-[10px] font-black text-zinc-700 uppercase tracking-[0.3em]">{post.author}</p>
                  </div>
                  <h2 className="text-2xl font-black tracking-widest uppercase italic mb-4 group-hover:text-primary transition-colors flex-grow leading-tight">{post.title}</h2>
                  <p className="text-zinc-600 font-light leading-relaxed mb-6 uppercase text-[11px] tracking-wide">{post.excerpt}</p>
                  <div className="flex items-center gap-2 text-red-600 font-black text-[10px] tracking-widest uppercase group-hover:gap-4 transition-all">
                    Access Intel <span className="text-lg">→</span>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>

          {/* Newsletter / Intelligence Briefing */}
          <section className="mb-32 bg-red-600 p-12 lg:p-20 relative overflow-hidden">
            <div className="absolute inset-0 tactical-mesh opacity-20 pointer-events-none" />
            <div className="relative z-10 max-w-3xl">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic text-white mb-6 leading-none">Intelligence Briefing.</h2>
              <p className="text-white/80 font-black text-xs tracking-widest uppercase mb-12">Get decrypted market reports delivered to your secure terminal weekly.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="USER@SECURE-NODE.COM" 
                  className="bg-black/20 border border-white/20 rounded-none h-16 px-6 text-sm font-black tracking-widest uppercase text-white placeholder:text-white/40 focus:outline-none focus:bg-black/40 transition-all flex-grow"
                />
                <button className="bg-black text-white px-10 h-16 text-[10px] font-black uppercase tracking-[0.4em] hover:bg-zinc-900 transition-all whitespace-nowrap">
                  AUTHORIZE ACCESS
                </button>
              </div>
            </div>
          </section>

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


          {/* Newsletter / Intelligence Briefing */}
          <section className="mb-32 bg-red-600 p-12 lg:p-20 relative overflow-hidden">
            <div className="absolute inset-0 tactical-mesh opacity-20 pointer-events-none" />
            <div className="relative z-10 max-w-3xl">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic text-white mb-6 leading-none">Intelligence Briefing.</h2>
              <p className="text-white/80 font-black text-xs tracking-widest uppercase mb-12">Get decrypted market reports delivered to your secure terminal weekly.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="USER@SECURE-NODE.COM" 
                  className="bg-black/20 border border-white/20 rounded-none h-16 px-6 text-sm font-black tracking-widest uppercase text-white placeholder:text-white/40 focus:outline-none focus:bg-black/40 transition-all flex-grow"
                />
                <button className="bg-black text-white px-10 h-16 text-[10px] font-black uppercase tracking-[0.4em] hover:bg-zinc-900 transition-all whitespace-nowrap">
                  AUTHORIZE ACCESS
                </button>
              </div>
            </div>
          </section>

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
