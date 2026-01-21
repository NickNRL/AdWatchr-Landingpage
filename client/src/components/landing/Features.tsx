import { motion } from "framer-motion";
import { Eye, Bell, Zap, BarChart3, Globe, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const features = [
  {
    icon: Eye,
    title: "Ad Library Tracking",
    description: "Monitor active ads across Facebook, Instagram, TikTok, and Google in one unified feed.",
    color: "bg-blue-100 text-blue-600"
  },
  {
    icon: Bell,
    title: "Alerts & Notifications",
    description: "Get notified instantly when competitors launch new campaigns or scale their budget.",
    color: "bg-amber-100 text-amber-600"
  },
  {
    icon: Zap,
    title: "Creative Insights",
    description: "AI-powered analysis of ad copy, visuals, and hooks that are driving performance.",
    color: "bg-purple-100 text-purple-600"
  },
  {
    icon: BarChart3,
    title: "Spend Signals",
    description: "Estimate competitor ad spend and impression share with our proprietary algorithm.",
    color: "bg-green-100 text-green-600"
  },
  {
    icon: Globe,
    title: "Landing Page Capture",
    description: "Automatically archive landing pages and track A/B tests over time.",
    color: "bg-cyan-100 text-cyan-600"
  },
  {
    icon: Users,
    title: "Team Workspaces",
    description: "Collaborate with your team, share collections, and export reports seamlessly.",
    color: "bg-rose-100 text-rose-600"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to dominate.</h2>
          <p className="text-lg text-muted-foreground">
            Stop guessing what works. Get the intelligence you need to build higher-converting campaigns.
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
              <Card className="h-full border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground">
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
