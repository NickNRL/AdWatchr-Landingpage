import { motion } from "framer-motion";
import { Search, Monitor, Layers, Activity, Bell, Database, Cpu } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const features = [
  {
    icon: Cpu,
    title: "Scout Agent AI",
    description: "Our AI autonomously discovers new competitors in your industry. Set up missions and let Scout find advertisers you never knew existed.",
    tag: "NEW"
  },
  {
    icon: Monitor,
    title: "Real-Time Monitoring",
    description: "Track competitor ads 24/7 with our Chrome extension. Get instant alerts when new ads launch or existing ones change.",
    tag: "SIGINT"
  },
  {
    icon: Search,
    title: "Change Detection",
    description: "Never miss a creative update. We detect headline changes, copy updates, new images, and removed campaigns automatically.",
    tag: "DELTA"
  },
  {
    icon: Database,
    title: "Ad Library & Collections",
    description: "Save and organize competitor ads into collections. Build your swipe file of winning creatives for inspiration.",
    tag: "VAULT"
  },
  {
    icon: Activity,
    title: "Analytics Dashboard",
    description: "See which competitors are most active, track ad trends over time, and identify patterns in successful campaigns.",
    tag: "ELINT"
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    description: "Get alerts via email, push, or in-app. Customize what you want to be notified about and when.",
    tag: "ALERTS"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-32 bg-zinc-950 relative border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-24 border-l-4 border-red-600 pl-8">
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Everything You Need to Dominate</h2>
          <p className="text-xl text-muted-foreground font-light tracking-wide">
            From automated monitoring to AI-powered competitor discovery, AdWatchr gives you the unfair advantage.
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
