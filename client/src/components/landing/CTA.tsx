import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function FooterCTA({ onOpenModal }: { onOpenModal: () => void }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        onOpenModal(); // Open full modal to complete details
      }, 1000);
    }
  };

  return (
    <section className="py-24 bg-foreground text-background relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            Ready to outsmart your competition?
          </h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Join 4,000+ marketers using AdWatchr to build winning campaigns. Get early access today.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
              <Input 
                type="email" 
                placeholder="Enter your work email" 
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-500 h-12 rounded-full px-6 focus-visible:ring-primary focus-visible:border-primary"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button type="submit" size="lg" className="h-12 px-8 rounded-full text-base font-semibold bg-primary hover:bg-primary/90 text-white border-0">
                Request Access
              </Button>
            </form>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-2 text-green-400 font-medium text-lg"
            >
              <CheckCircle2 className="w-6 h-6" />
              <span>Great! We'll be in touch.</span>
            </motion.div>
          )}
          
          <p className="mt-6 text-sm text-gray-500">
            No credit card required. 7-day free trial on all plans.
          </p>
        </div>
      </div>
    </section>
  );
}
