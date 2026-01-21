import { motion } from "framer-motion";
import { Target, Radio, Cpu, Activity, Globe, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const features = [
  {
    icon: Target,
    title: "Precision Tracking",
    description: "Laser-focused monitoring of competitor assets across the entire digital spectrum.",
    tag: "SIGINT"
  },
  {
    icon: Radio,
    title: "Intercept Comms",
    description: "Automated interception of new campaign launches before they scale.",
    tag: "ELINT"
  },
  {
    icon: Cpu,
    title: "Neural Analysis",
    description: "Deep-learning decryption of creative hooks and high-conversion signals.",
    tag: "AI/ML"
  },
  {
    icon: Activity,
    title: "Spend Surveillance",
    description: "Advanced triangulation of competitor budget allocation and market weight.",
    tag: "ECON"
  },
  {
    icon: Globe,
    title: "Global Archive",
    description: "Permanent vault of landing page iterations and historical tactical moves.",
    tag: "GEO"
  },
  {
    icon: Users,
    title: "Team Protocol",
    description: "Multi-user secure workspaces for high-level tactical collaboration.",
    tag: "COMM"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-32 bg-zinc-950 relative border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-24 border-l-4 border-red-600 pl-8">
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Arsenal of Intelligence</h2>
          <p className="text-xl text-muted-foreground font-light tracking-wide">
            Equip your growth team with the most advanced surveillance technology in the market.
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
              <Card className="rounded-none border-0 bg-black h-full hover:bg-zinc-900 transition-colors duration-500 group relative overflow-hidden">
                <CardHeader className="pt-12">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-red-950/20 text-red-500 border border-red-500/20 group-hover:bg-red-600 group-hover:text-white transition-all duration-500">
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold tracking-widest text-zinc-700 uppercase group-hover:text-red-500 transition-colors">
                      {feature.tag}
                    </span>
                  </div>
                  <CardTitle className="text-xl font-bold tracking-widest uppercase mb-4">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="pb-12">
                  <CardDescription className="text-sm text-zinc-500 font-light leading-relaxed group-hover:text-zinc-300 transition-colors">
                    {feature.description}
                  </CardDescription>
                </CardContent>
                
                {/* Tactical Corner Decoration */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-transparent group-hover:border-red-500/30 transition-all" />
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
