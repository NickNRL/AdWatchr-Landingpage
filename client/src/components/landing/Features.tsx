import { motion } from "framer-motion";
import { Target, Radio, Cpu, Activity, Globe, Users, Search, Layers, Monitor, Radar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const features = [
  {
    icon: Radar,
    title: "Ad Library Scout",
    description: "Infiltrate competitor ad libraries across Meta, TikTok, and Google. Capture every variant automatically.",
    tag: "INTERCEPT"
  },
  {
    icon: Layers,
    title: "Funnel Decryption",
    description: "Automatic archival of competitor landing pages. Detect hidden A/B tests and strategy shifts instantly.",
    tag: "DECRYPT"
  },
  {
    icon: Cpu,
    title: "Scout Agent AI",
    description: "Autonomous intelligence agent that discovers new competitors in your sector while you sleep.",
    tag: "SIGINT"
  },
  {
    icon: Activity,
    title: "Spend Surveillance",
    description: "Advanced triangulation to estimate competitor scaling signals and budget allocation benchmarks.",
    tag: "ELINT"
  },
  {
    icon: Monitor,
    title: "Content Intercept",
    description: "Monitor competitor social deployments and content loops to map their growth blueprint.",
    tag: "OPS"
  },
  {
    icon: Users,
    title: "Team Protocol",
    description: "Secure collaborative environment for growth operatives to share intel and tactical field reports.",
    tag: "COMM"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-32 bg-black relative border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-24 border-l-4 border-red-600 pl-10">
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Intelligence Arsenal</h2>
          <p className="text-xl text-zinc-500 font-light tracking-wide uppercase">
            Full-spectrum marketing surveillance technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="rounded-none border-0 bg-black h-full hover:bg-zinc-950 transition-colors duration-500 group relative overflow-hidden">
                <CardHeader className="pt-16 px-10">
                  <div className="flex justify-between items-start mb-8">
                    <div className="p-4 bg-red-950/20 text-red-500 border border-red-500/20 group-hover:bg-red-600 group-hover:text-white transition-all duration-500">
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-black tracking-[0.4em] text-zinc-700 uppercase group-hover:text-red-500 transition-colors">
                      {feature.tag}
                    </span>
                  </div>
                  <CardTitle className="text-xl font-black tracking-widest uppercase mb-4">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="pb-16 px-10">
                  <CardDescription className="text-sm text-zinc-500 font-light leading-relaxed group-hover:text-zinc-300 transition-colors tracking-wide">
                    {feature.description}
                  </CardDescription>
                </CardContent>
                
                {/* Tactical Corner Decoration */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-transparent group-hover:border-red-500/40 transition-all" />
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
