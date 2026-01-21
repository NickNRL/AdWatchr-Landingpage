import { motion } from "framer-motion";
import { Search, Monitor, Layers, Activity, Bell, Database, Cpu, Eye, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const features = [
  {
    icon: Cpu,
    title: "Scout Agent AI",
    description: "Autonomously discover new competitors. Set up missions and let our AI find the advertisers eating your market share.",
    tag: "AI POWERED"
  },
  {
    icon: Eye,
    title: "Real-Time Tracking",
    description: "Our Chrome extension monitors the Meta Ad Library 24/7. Get instant alerts when a new creative goes live.",
    tag: "AUTOMATED"
  },
  {
    icon: Target,
    title: "Change Detection",
    description: "Instantly spot headline tweaks, copy updates, and new image variants. Never miss a strategy shift again.",
    tag: "PRECISION"
  },
  {
    icon: Layers,
    title: "Swipe File Vault",
    description: "Organize competitor ads into high-converting collections. Build your own library of winning inspiration.",
    tag: "COLLECTIONS"
  },
  {
    icon: Activity,
    title: "Trend Analytics",
    description: "Visualize competitor activity over time. Identify patterns in their most successful and longest-running campaigns.",
    tag: "DATA INSIGHTS"
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description: "Custom notifications via email or push. Only get alerted for the competitors and keywords that matter most.",
    tag: "NOTIFICATIONS"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-32 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white">Everything You Need to Dominate</h2>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            The unfair advantage for growth teams. Automated intelligence that works while you sleep.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="rounded-2xl border-white/5 bg-white/[0.03] h-full hover:bg-white/[0.06] transition-all duration-300 group">
                <CardHeader className="pt-10">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold tracking-widest text-primary/60 uppercase">
                      {feature.tag}
                    </span>
                  </div>
                  <CardTitle className="text-xl font-bold text-white mb-4">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="pb-10">
                  <CardDescription className="text-sm text-muted-foreground font-light leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
