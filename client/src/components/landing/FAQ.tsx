import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "Which ad platforms do you support?",
    answer: "We currently support Facebook, Instagram, TikTok, and Google Display Network. LinkedIn and YouTube are coming in Q3 2026."
  },
  {
    question: "How accurate are the spend estimates?",
    answer: "Our spend estimates are based on a proprietary algorithm that analyzes impression share, ad frequency, and category benchmarks. While not exact, they are typically within 15% of actual spend for major campaigns."
  },
  {
    question: "Can I download the ad creatives?",
    answer: "Yes! You can download images and videos directly from the dashboard in high resolution for your swipe files."
  },
  {
    question: "Is there a free trial?",
    answer: "We offer a 7-day free trial on the Pro plan so you can test out all the features before committing."
  },
  {
    question: "How many competitors can I track?",
    answer: "The Starter plan includes 3 competitors, Pro includes 15, and Team includes unlimited competitor tracking."
  },
  {
    question: "Do you offer API access?",
    answer: "Yes, API access is available on our Team plan for enterprise integrations."
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground">
            Have questions? We're here to help.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-100">
              <AccordionTrigger className="text-left text-lg font-medium py-6 hover:text-primary transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
