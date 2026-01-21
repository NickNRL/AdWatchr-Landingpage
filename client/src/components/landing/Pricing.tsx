import { motion } from "framer-motion";
import { Check, ShieldCheck, Crosshair } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

const plans = [
  {
    name: "Field Agent",
    price: "0",
    description: "Solo reconnaissance mission.",
    features: [
      "3 Target Competitors",
      "Basic Change Detection",
      "7-Day Intel Archive",
      "Email Signal Alerts",
      "Ad Library Access"
    ],
    highlight: false,
    cta: "Initiate Free"
  },
  {
    name: "Special Ops",
    price: "29",
    description: "Mission-critical scaling.",
    features: [
      "Unlimited Targets",
      "Advanced Funnel Decryption",
      "Unlimited Intel Archive",
      "Real-Time SIGINT Alerts",
      "Scout Agent AI Access",
      "Tactical Analytics"
    ],
    highlight: true,
    cta: "Deploy Pro Mission"
  },
  {
    name: "Command Center",
    price: "199",
    description: "Lifetime operational clearance.",
    features: [
      "Everything in Special Ops",
      "Lifetime Tactical Updates",
      "Custom Scout AI Missions",
      "Full API Access",
      "White-label Reports",
      "Priority Ops Support"
    ],
    highlight: false,
    cta: "Join Lifetime Access",
    isOneTime: true
  }
];

export default function Pricing({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section id="pricing" className="py-32 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24 border-b-4 border-red-600 pb-10">
          <div className="inline-block bg-red-600 text-white text-[10px] font-black px-4 py-1.5 uppercase tracking-[0.4em] mb-8 shadow-[0_0_15px_rgba(255,0,0,0.3)]">
            Authorization Protocol
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight italic uppercase">Access Tiers</h2>
          <p className="text-xl text-zinc-500 font-light tracking-widest uppercase">
            Strategic membership sequence is now active.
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
              <Card className={`h-full flex flex-col rounded-none border-0 bg-zinc-950 hover:bg-black transition-all duration-500 ${plan.highlight ? 'ring-2 ring-primary z-10 shadow-[0_0_50px_rgba(255,0,0,0.15)]' : ''}`}>
                <CardHeader className="text-center pt-16 pb-10">
                  <h3 className="text-[10px] font-black tracking-[0.5em] uppercase text-zinc-600 mb-6">{plan.name}</h3>
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-6xl font-black text-white italic">${plan.price}</span>
                    <span className="text-[10px] font-black text-zinc-700 uppercase tracking-widest">{plan.isOneTime ? 'once' : '/mo'}</span>
                  </div>
                  <p className="text-[10px] font-black text-primary mt-6 tracking-widest uppercase">{plan.description}</p>
                </CardHeader>
                <CardContent className="flex-1 px-12">
                  <ul className="space-y-6 mt-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-4 text-[10px] font-black tracking-widest uppercase text-zinc-500">
                        <Check className="w-3 h-3 text-red-600 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="p-12">
                  <Button 
                    onClick={onOpenModal}
                    className={`w-full rounded-none h-16 font-black uppercase tracking-[0.3em] text-[10px] transition-all ${plan.highlight ? 'bg-primary hover:bg-red-700 text-white' : 'bg-zinc-900 hover:bg-zinc-800 text-white border border-white/10'}`}
                  >
                    {plan.highlight ? <span className="flex items-center gap-3"><Crosshair className="w-4 h-4" /> {plan.cta}</span> : plan.cta}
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
