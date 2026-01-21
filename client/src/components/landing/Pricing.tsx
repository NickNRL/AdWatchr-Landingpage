import { motion } from "framer-motion";
import { Check, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

const plans = [
  {
    name: "Free",
    price: "0",
    description: "Basic competitor monitoring.",
    features: [
      "3 Competitors",
      "Basic Change Detection",
      "7-Day Ad History",
      "Email Notifications",
      "Ad Library & Collections"
    ],
    highlight: false,
    cta: "Get Started Free"
  },
  {
    name: "Pro",
    price: "29",
    description: "Scale your monitoring.",
    features: [
      "Unlimited Competitors",
      "Advanced Change Detection",
      "Unlimited Ad History",
      "Real-Time Notifications",
      "Scout Agent AI Discovery",
      "Weekly Analytics Reports"
    ],
    highlight: true,
    cta: "Start Pro Trial"
  },
  {
    name: "Lifetime",
    price: "199",
    description: "One-time payment.",
    features: [
      "Everything in Pro",
      "Lifetime Updates",
      "Custom Scout Missions",
      "API Access",
      "White-label Exports",
      "Dedicated Support"
    ],
    highlight: false,
    cta: "Get Lifetime Access",
    isOneTime: true
  }
];

export default function Pricing({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section id="pricing" className="py-32 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <div className="inline-block bg-red-600 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-[0.3em] mb-6">
            Deployment Tiers
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Simple Pricing</h2>
          <p className="text-xl text-muted-foreground font-light tracking-wide">
            Start free, upgrade when you need more.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-white/10 border border-white/10 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <Card className={`h-full flex flex-col rounded-none border-0 bg-zinc-950 hover:bg-black transition-all duration-500 ${plan.highlight ? 'ring-2 ring-primary z-10 shadow-[0_0_50px_rgba(255,0,0,0.1)]' : ''}`}>
                <CardHeader className="text-center pt-12 pb-8">
                  <h3 className="text-xs font-bold tracking-[0.4em] uppercase text-zinc-500 mb-4">{plan.name}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-black text-white italic">${plan.price}</span>
                    <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">{plan.isOneTime ? 'once' : '/mo'}</span>
                  </div>
                  <p className="text-[10px] font-bold text-primary mt-4 tracking-widest uppercase">{plan.description}</p>
                </CardHeader>
                <CardContent className="flex-1 px-10">
                  <ul className="space-y-6 mt-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-4 text-[11px] font-bold tracking-widest uppercase text-zinc-400">
                        <Check className="w-3 h-3 text-red-600 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="p-10">
                  <Button 
                    onClick={onOpenModal}
                    className={`w-full rounded-none h-14 font-black uppercase tracking-[0.2em] text-xs ${plan.highlight ? 'bg-primary hover:bg-red-700 text-white' : 'bg-zinc-900 hover:bg-zinc-800 text-white border border-white/10'}`}
                  >
                    {plan.highlight ? <span className="flex items-center gap-2"><Zap className="w-4 h-4" /> {plan.cta}</span> : plan.cta}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
