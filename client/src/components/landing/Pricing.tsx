import { motion } from "framer-motion";
import { Check, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

const plans = [
  {
    name: "Free",
    price: "0",
    description: "Perfect for getting started.",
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
      "Lifetime Access & Updates",
      "Custom Scout Missions",
      "Early Access to Features",
      "API Access",
      "Dedicated Support"
    ],
    highlight: false,
    cta: "Get Lifetime Access",
    isOneTime: true
  }
];

export default function Pricing({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section id="pricing" className="py-32 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white">Simple, Transparent Pricing</h2>
          <p className="text-xl text-muted-foreground font-light">
            Start monitoring today. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`h-full flex flex-col rounded-3xl border-white/5 bg-white/[0.03] hover:bg-white/[0.05] transition-all duration-300 ${plan.highlight ? 'ring-2 ring-primary bg-white/[0.06] shadow-2xl shadow-primary/20 scale-105' : ''}`}>
                <CardHeader className="text-center pt-12 pb-8">
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-4">{plan.name}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-bold text-white">${plan.price}</span>
                    <span className="text-sm font-medium text-muted-foreground">{plan.isOneTime ? '' : '/mo'}</span>
                  </div>
                  <p className="text-sm text-primary font-medium mt-4">{plan.description}</p>
                </CardHeader>
                <CardContent className="flex-1 px-8">
                  <ul className="space-y-4 mt-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="p-8">
                  <Button 
                    onClick={onOpenModal}
                    className={`w-full rounded-full h-12 font-bold transition-all ${plan.highlight ? 'bg-primary hover:bg-primary/90 text-white' : 'bg-white/5 hover:bg-white/10 text-white'}`}
                  >
                    {plan.cta}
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
