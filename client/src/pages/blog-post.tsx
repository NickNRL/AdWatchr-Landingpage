import { useRoute } from "wouter";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, User, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const blogContent: Record<string, any> = {
  "meta-ads": {
    title: "How to Spy on Competitor Meta Ads in 2026",
    author: "AGR-01",
    date: "Jan 20, 2026",
    readTime: "5 MIN READ",
    content: `
      <p>In the rapidly evolving digital landscape of 2026, competitor surveillance has moved beyond simple observation. To maintain a <strong>Market Edge</strong>, elite growth teams are now utilizing automated intelligence nodes to track every creative shift in real-time.</p>
      
      <h3>The Evolution of Ad Libraries</h3>
      <p>While the Meta Ad Library remains a foundational resource, the ability to manually track hundreds of competitors is no longer feasible. Automated monitoring is now the baseline for professional marketing operations.</p>
      
      <h3>Key Surveillance Tactics:</h3>
      <ul>
        <li><strong>Creative Intercept:</strong> Identifying winning hooks before they hit peak saturation.</li>
        <li><strong>Funnel Decryption:</strong> Mapping the post-click experience to understand conversion mechanics.</li>
        <li><strong>Budget Benchmarking:</strong> Estimating scaling signals based on ad longevity and frequency.</li>
      </ul>
      
      <p>By leveraging tools like AdWatchr, you can move from reactive adjustments to proactive market dominance.</p>
    `
  },
  "tiktok-ads": {
    title: "Decrypting the TikTok Ad Algorithm",
    author: "AGR-02",
    date: "Jan 15, 2026",
    readTime: "4 MIN READ",
    content: `
      <p>TikTok's algorithm favors high-velocity creative testing. Understanding how your competitors are cycling through assets is critical for maintaining <strong>Campaign Intel</strong>.</p>
      
      <h3>The "Signal" Approach</h3>
      <p>On TikTok, the "hook" is everything. Our latest analysis shows that top-performing brands are testing at least 5 new hooks per week for their winning offers.</p>
      
      <h3>What to Track:</h3>
      <ul>
        <li><strong>Average Watch Time:</strong> Correlating creative styles with estimated retention.</li>
        <li><strong>Sound Trends:</strong> Identifying early-stage audio signals before they become mainstream.</li>
        <li><strong>Creator Partnerships:</strong> Mapping which UGC creators are driving the most consistent ROI for your rivals.</li>
      </ul>
    `
  }
};

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug || "";
  const post = blogContent[slug] || {
    title: "Intelligence Briefing",
    author: "SYSTEM",
    date: "UNKNOWN",
    readTime: "N/A",
    content: "<p>Accessing secure node... Intel not found for this sector.</p>"
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-primary/40 selection:text-white uppercase-headings relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0 tactical-mesh opacity-60" />
      <Navbar onOpenModal={() => {}} />
      
      <main className="relative z-10 pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-12"
          >
            <Button 
              variant="ghost" 
              onClick={() => window.history.back()}
              className="text-zinc-500 hover:text-white mb-8 group p-0"
            >
              <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              BACK TO INTEL
            </Button>
            
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-red-600 px-3 py-1 text-[10px] font-black tracking-[0.3em] uppercase text-white">INTELLIGENCE REPORT</span>
              <div className="h-px w-12 bg-zinc-800" />
              <span className="text-zinc-600 text-[10px] font-black tracking-[0.3em]">ENCRYPTED</span>
            </div>
            
            <h1 className="text-4xl md:text-7xl font-black tracking-tighter uppercase italic mb-8 leading-none">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-8 py-8 border-y border-white/5 text-[10px] font-black tracking-[0.2em] text-zinc-500 uppercase">
              <div className="flex items-center gap-2">
                <User className="w-3 h-3 text-red-600" />
                {post.author}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3 h-3 text-red-600" />
                {post.readTime}
              </div>
              <div>{post.date}</div>
              <div className="ml-auto flex items-center gap-4">
                <Share2 className="w-4 h-4 hover:text-red-600 cursor-pointer transition-colors" />
              </div>
            </div>
          </motion.div>

          <motion.article 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="prose prose-invert prose-red max-w-none"
          >
            <div 
              className="blog-content text-zinc-400 font-light leading-relaxed uppercase-headings"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </motion.article>
          
          <div className="mt-20 pt-12 border-t border-white/5">
             <div className="bg-zinc-950 p-12 border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-red-600" />
                <h3 className="text-xl font-black tracking-widest uppercase italic mb-4 text-white">Secure Your Edge</h3>
                <p className="text-xs text-zinc-500 uppercase tracking-widest mb-8 leading-loose">
                  Stop manual tracking. Join 500+ elite marketers using autonomous intelligence to dominate their market.
                </p>
                <Button className="rounded-none bg-red-600 hover:bg-red-700 h-14 px-8 font-black uppercase tracking-[0.3em] text-[10px]">
                  Join Intelligence Unit
                </Button>
             </div>
          </div>
        </div>
      </main>
      
      <Footer />
      
      <style>{`
        .blog-content h3 {
          font-weight: 900;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          font-style: italic;
          color: white;
          margin-top: 3rem;
          margin-bottom: 1.5rem;
          border-left: 4px solid #dc2626;
          padding-left: 1.5rem;
        }
        .blog-content p {
          margin-bottom: 2rem;
          font-size: 1.125rem;
          line-height: 1.8;
          color: #a1a1aa;
        }
        .blog-content ul {
          list-style: none;
          padding: 0;
          margin-bottom: 2.5rem;
        }
        .blog-content li {
          margin-bottom: 1rem;
          padding-left: 2rem;
          position: relative;
          text-transform: uppercase;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: #d1d1d6;
        }
        .blog-content li::before {
          content: '>';
          position: absolute;
          left: 0;
          color: #dc2626;
          font-weight: 900;
        }
        .blog-content strong {
          color: white;
          font-weight: 900;
        }
      `}</style>
    </div>
  );
}
