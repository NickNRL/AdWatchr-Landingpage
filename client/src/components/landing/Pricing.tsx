import { motion } from "framer-motion";
import { Check, ShieldCheck, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

const plans = [
  {
    name: "Pride Ally",
    price: "$49",
    description: "Inclusive reconnaissance.",
    features: [
      "3 Target Competitors",
      "Social Surveillance",
      "7-Day Intel Retention",
      "Tactical Alerts",
      "Single Operative"
    ],
    highlight: false
  },
  {
    name: "Vanguard",
    price: "$149",
    description: "Mission-critical inclusion.",
    features: [
      "15 Target Competitors",
      "Multi-Platform Intercept",
      "Unlimited Intel Archive",
      "Spend Triangulation",
      "Asset Documentation",
      "3 Operative Slots"
    ],
    highlight: true
  },
  {
    name: "Global Pride",
    price: "$299",
    description: "Enterprise domination.",
    features: [
      "Unlimited Targets",
      "Full API Access",
      "AI Pattern Analysis",
      "Priority Extraction",
      "Custom Intelligence",
      "10 Operative Slots"
    ],
    highlight: false
  }
];

export default function Pricing({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section id="pricing" className="py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <div className="inline-block bg-gradient-to-r from-red-500 via-green-500 to-purple-500 text-white text-[10px] font-bold px-4 py-1.5 uppercase tracking-[0.3em] mb-6 rounded-full">
            Inclusive Protocol
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Deployment Tiers</h2>
          <p className="text-xl text-muted-foreground font-light tracking-wide">
            Select your level of tactical clearance. Open to all.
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
              className="relative"
            >
              <Card className={`h-full flex flex-col rounded-3xl border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-500 ${plan.highlight ? 'ring-2 ring-primary z-10 scale-105 shadow-2xl shadow-primary/20' : ''}`}>
                <CardHeader className="text-center pt-12 pb-8">
                  <h3 className="text-xs font-bold tracking-[0.4em] uppercase text-zinc-500 mb-4">{plan.name}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-black text-white italic">{plan.price}</span>
                    <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">/mo</span>
                  </div>
                  <p className="text-[10px] font-bold text-primary mt-4 tracking-widest uppercase">{plan.description}</p>
                </CardHeader>
                <CardContent className="flex-1 px-10">
                  <ul className="space-y-6 mt-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-4 text-[11px] font-bold tracking-widest uppercase text-zinc-400">
                        <Check className="w-3 h-3 text-primary shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="p-10">
                  <Button 
                    onClick={onOpenModal}
                    className={`w-full rounded-full h-14 font-black uppercase tracking-[0.2em] text-xs shadow-lg transition-all ${plan.highlight ? 'bg-primary hover:bg-primary/80 text-white shadow-primary/20' : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'}`}
                  >
                    {plan.highlight ? <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> Deploy Pride</span> : "Initiate Access"}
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
