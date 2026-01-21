import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    name: "Starter",
    price: "$49",
    description: "For solo marketers and creators.",
    features: [
      "Track 3 Competitors",
      "Facebook & Instagram Ads",
      "7-Day Ad History",
      "Basic Alerts",
      "1 User Seat"
    ],
    highlight: false
  },
  {
    name: "Pro",
    price: "$149",
    description: "For growing agencies and brands.",
    features: [
      "Track 15 Competitors",
      "All Ad Platforms (FB, IG, TT, Google)",
      "Unlimited Ad History",
      "Spend Estimates",
      "Landing Page Archives",
      "3 User Seats"
    ],
    highlight: true
  },
  {
    name: "Team",
    price: "$299",
    description: "For large scale performance teams.",
    features: [
      "Unlimited Competitors",
      "All Platforms + API Access",
      "AI Creative Analysis",
      "Priority Support",
      "Custom Reporting",
      "10 User Seats"
    ],
    highlight: false
  }
];

export default function Pricing({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section id="pricing" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, transparent pricing.</h2>
          <p className="text-lg text-muted-foreground">
            Start monitoring today. Upgrade as you scale.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative ${plan.highlight ? 'md:-mt-8 md:mb-8' : ''}`}
            >
              <Card className={`h-full flex flex-col ${plan.highlight ? 'border-primary shadow-xl scale-105 z-10' : 'border-gray-200 shadow-sm'}`}>
                {plan.highlight && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <Badge className="bg-primary hover:bg-primary text-primary-foreground px-4 py-1 text-sm rounded-full">Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center pt-8">
                  <h3 className="text-lg font-medium text-muted-foreground">{plan.name}</h3>
                  <div className="flex items-baseline justify-center gap-1 mt-2">
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-4 mt-4">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm">
                        <div className="mt-1 bg-green-100 text-green-600 rounded-full p-0.5">
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="text-foreground/80">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="pb-8">
                  <Button 
                    onClick={onOpenModal}
                    className={`w-full rounded-full ${plan.highlight ? 'bg-primary hover:bg-primary/90' : 'bg-white text-foreground border-2 border-slate-200 hover:bg-slate-50'}`}
                    variant={plan.highlight ? "default" : "secondary"}
                  >
                    {plan.highlight ? "Get Started" : "Join Waitlist"}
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
