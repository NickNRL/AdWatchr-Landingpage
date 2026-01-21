import { motion } from "framer-motion";
import { Target, Radio, Cpu, Activity, Globe, Users, Monitor, Search, Layers } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const features = [
  {
    icon: Search,
    title: "Ad Surveillance",
    description: "Infiltrate and monitor active ad libraries across Facebook, Instagram, TikTok, and Google.",
    tag: "AD-INT"
  },
  {
    icon: Layers,
    title: "Landing Page Decrypt",
    description: "Automatic capture of competitor landing pages. Track hidden A/B tests and funnel iterations.",
    tag: "FUNNEL"
  },
  {
    icon: Monitor,
    title: "Content Monitoring",
    description: "Strategic tracking of competitor social content, blog posts, and newsletter deployments.",
    tag: "CON-INT"
  },
  {
    icon: Activity,
    title: "Spend Triangulation",
    description: "Advanced algorithms to estimate competitor budget allocation and scaling signals.",
    tag: "ECON"
  },
  {
    icon: Globe,
    title: "Market Intercept",
    description: "Global archive of competitor marketing moves. Decrypt their long-term growth strategy.",
    tag: "GEO"
  },
  {
    icon: Users,
    title: "Operative Workspace",
    description: "Secure collaborative environment for growth teams to share intelligence and field reports.",
    tag: "TEAM"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-32 bg-zinc-950 relative border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-24 border-l-4 border-red-600 pl-8">
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Marketing Intelligence Arsenal</h2>
          <p className="text-xl text-muted-foreground font-light tracking-wide">
            Equip your growth team with full-spectrum surveillance of competitor marketing maneuvers.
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
                
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-transparent group-hover:border-red-500/30 transition-all" />
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
