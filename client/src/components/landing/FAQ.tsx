import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is Scout Agent?",
    answer: "Scout Agent is our AI-powered competitor discovery tool. You set up missions with keywords and industries, and Scout automatically finds and suggests new competitors to track."
  },
  {
    question: "How does the Chrome extension work?",
    answer: "Our extension runs quietly in the background when you visit Facebook Ad Library. It captures ad data and syncs it to your dashboard automatically - no manual work required."
  },
  {
    question: "Is this compliant with Facebook's terms?",
    answer: "Yes! We only access publicly available data from the Meta Ad Library, which Facebook provides for transparency. We don't scrape private data or use any unauthorized methods."
  },
  {
    question: "Can I cancel anytime?",
    answer: "Absolutely. No contracts, no cancellation fees. You can downgrade or cancel your subscription at any time from your account settings."
  },
  {
    question: "What happens to my data if I cancel?",
    answer: "Your data is retained for 30 days after cancellation. You can export your ad library and collections at any time before deletion."
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-black border-t border-white/5">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <div className="inline-block bg-red-600 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-[0.3em] mb-6">
            Intelligence FAQ
          </div>
          <h2 className="text-4xl font-black tracking-tight uppercase italic mb-4">Debriefing</h2>
          <p className="text-lg text-muted-foreground font-light">
            Commonly asked mission questions.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-b border-white/10">
              <AccordionTrigger className="text-left text-sm font-bold tracking-widest uppercase py-6 hover:text-primary transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6 leading-relaxed font-light tracking-wide">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
