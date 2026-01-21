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
  },
  "scout-ai": {
    title: "Scout Agent AI: The Future of Market Research",
    author: "AGR-01",
    date: "Jan 10, 2026",
    readTime: "6 MIN READ",
    content: `
      <p>The era of manual market research is coming to a close. With the introduction of autonomous intelligence agents, the depth of competitor data available has increased exponentially.</p>
      
      <h3>Beyond Manual Searching</h3>
      <p>Scout Agent AI doesn't just look for names; it identifies patterns in creative deployment and market entry. By analyzing hundreds of data points, it can predict a competitor's next move before they even launch their next campaign.</p>
      
      <h3>AI-Driven Advantages:</h3>
      <ul>
        <li><strong>Automated Discovery:</strong> Identify new market entrants instantly.</li>
        <li><strong>Pattern Recognition:</strong> Spot creative trends across entire industries.</li>
        <li><strong>Predictive Analytics:</strong> Anticipate scaling phases based on early-stage ad frequency.</li>
      </ul>
    `
  },
  "dynamic-creative": {
    title: "The Death of Static Creative",
    author: "AGR-03",
    date: "Jan 05, 2026",
    readTime: "7 MIN READ",
    content: `
      <p>The numbers are in, and they are conclusive: static creative is no longer enough to maintain a competitive advantage in high-saturation markets.</p>
      
      <h3>The Rise of Dynamic Motion</h3>
      <p>Our analysis of over 10,000 top-performing ads in the last quarter shows a significant shift toward dynamic, motion-based assets. Brands using motion-heavy creative seen a 40% increase in average conversion rates compared to those relying on static images.</p>
      
      <h3>Why Motion Wins:</h3>
      <ul>
        <li><strong>Pattern Interrupt:</strong> Standing out in a crowded social feed.</li>
        <li><strong>Information Density:</strong> Conveying more brand value in less time.</li>
        <li><strong>Algorithmic Preference:</strong> Most social platforms now prioritize video-based content in their delivery engines.</li>
      </ul>
    `
  },
  "scaling-signals": {
    title: "Scaling Past $10k/Day: The Signal Problem",
    author: "AGR-01",
    date: "Jan 02, 2026",
    readTime: "5 MIN READ",
    content: `
      <p>Scaling a brand past the $10k/day mark introduces a unique set of challenges, primarily centered around data attribution and market saturation.</p>
      
      <h3>Identifying Scaling Signals</h3>
      <p>When competitors hit significant scale, they leave "footprints" in the ad ecosystem. Learning to identify these signals allows you to benchmark your own growth and identify potential pitfalls before they impact your ROI.</p>
      
      <h3>Scaling Indicators:</h3>
      <ul>
        <li><strong>Ad Frequency Spikes:</strong> Rapid increases in ad delivery usually precede a major scaling phase.</li>
        <li><strong>Creative Diversification:</strong> A sudden influx of new creative styles often signals a shift into new audience segments.</li>
        <li><strong>Landing Page Iteration:</strong> Frequent updates to pre-purchase funnels indicate aggressive conversion optimization at scale.</li>
      </ul>
    `
  },
  "surveillance-2026": {
    title: "The 2026 State of Competitor Surveillance",
    author: "AGR-01",
    date: "Jan 01, 2026",
    readTime: "10 MIN READ",
    content: `
      <p>This is the definitive guide to market intelligence in 2026. As we enter a new phase of digital commerce, the tools and tactics used to monitor competitors have fundamentally changed.</p>
      
      <h3>The New Intelligence Paradigm</h3>
      <p>Market dominance is no longer about who has the biggest budget, but who has the most actionable intelligence. We are moving from a state of passive observation to active, real-time surveillance.</p>
      
      <h3>Key Trends for 2026:</h3>
      <ul>
        <li><strong>Autonomous Agents:</strong> AI-driven tools that work 24/7 to identify market shifts.</li>
        <li><strong>Cross-Platform Intelligence:</strong> Seamlessly tracking ads across Meta, TikTok, Google, and beyond.</li>
        <li><strong>Predictive Strategic Mapping:</strong> Anticipating competitor growth roadmaps months in advance.</li>
      </ul>
      
      <p>AdWatchr is at the forefront of this revolution, providing the elite tools needed for the modern marketer.</p>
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
