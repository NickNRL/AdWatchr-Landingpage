import { Twitter, Linkedin, Github, Shield } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 pt-24 pb-12 relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-1">
            <Link href="/">
              <div className="flex items-center gap-3 mb-6 cursor-pointer">
                <div className="w-8 h-8 bg-primary flex items-center justify-center text-white rotate-45">
                  <Shield className="-rotate-45 w-4 h-4" />
                </div>
                <span className="text-xl font-black tracking-widest text-white uppercase italic">
                  AdWatchr
                </span>
              </div>
            </Link>
            <p className="text-xs font-bold tracking-widest uppercase text-zinc-600 leading-relaxed mb-6">
              Marketing intelligence platform for strategic competitor analysis and brand monitoring.
            </p>
            <div className="flex items-center gap-4">
               <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
               <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">System Status: Optimal</span>
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] font-black tracking-[0.4em] uppercase text-white mb-8">Intelligence</h4>
            <ul className="space-y-4 text-[10px] font-bold tracking-widest uppercase text-zinc-500">
              <li><Link href="/features"><a className="hover:text-primary transition-colors">Ad Tracking</a></Link></li>
              <li><Link href="/features"><a className="hover:text-primary transition-colors">Insight Engine AI</a></Link></li>
              <li><Link href="/pricing"><a className="hover:text-primary transition-colors">Access Tiers</a></Link></li>
              <li><Link href="/blog"><a className="hover:text-primary transition-colors">Market Insights</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black tracking-[0.4em] uppercase text-white mb-8">Resources</h4>
            <ul className="space-y-4 text-[10px] font-bold tracking-widest uppercase text-zinc-500">
              <li><Link href="/blog"><a className="hover:text-primary transition-colors">Marketing Blog</a></Link></li>
              <li><Link href="/blog"><a className="hover:text-primary transition-colors">Intelligence Reports</a></Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="mailto:ops@adwatchr.app" className="hover:text-primary transition-colors">Contact Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black tracking-[0.4em] uppercase text-white mb-8">Protocols</h4>
            <ul className="space-y-4 text-[10px] font-bold tracking-widest uppercase text-zinc-500">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Shield</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Security Audit</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[9px] font-bold tracking-[0.3em] uppercase text-zinc-700">
            © 2024 AdWatchr Tactical Intelligence. Verified Secure.
          </p>
          <div className="flex items-center gap-8">
            <a href="#" className="text-zinc-600 hover:text-white transition-colors"><Twitter className="w-4 h-4" /></a>
            <a href="#" className="text-zinc-600 hover:text-white transition-colors"><Linkedin className="w-4 h-4" /></a>
            <a href="#" className="text-zinc-600 hover:text-white transition-colors"><Github className="w-4 h-4" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
