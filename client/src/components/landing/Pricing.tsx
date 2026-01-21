import { motion } from "framer-motion";
import { Check, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

const plans = [
  {
    name: "Field Agent",
    price: "$49",
    description: "Individual reconnaissance.",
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
    name: "Special Ops",
    price: "$149",
    description: "Mission-critical intelligence.",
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
    name: "Command Center",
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
    <section id="pricing" className="py-32 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <div className="inline-block bg-red-600 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-[0.3em] mb-6">
            Licensing Protocol
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Deployment Tiers</h2>
          <p className="text-xl text-muted-foreground font-light tracking-wide">
            Select your level of tactical clearance.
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
              <Card className={`h-full flex flex-col rounded-none border-0 bg-zinc-950 hover:bg-black transition-all duration-500 ${plan.highlight ? 'ring-2 ring-primary z-10' : ''}`}>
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
                    {plan.highlight ? <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> Deploy Now</span> : "Request Access"}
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
