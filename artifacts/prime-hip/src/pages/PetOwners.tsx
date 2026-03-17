import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "What is Canine Total Hip Replacement (THR)?",
    a: "THR is a surgical procedure where a painful, diseased hip joint is replaced with a medical-grade artificial joint (implant). It eliminates pain and restores normal joint function and mechanics."
  },
  {
    q: "Is my dog a candidate for THR?",
    a: "Dogs with severe hip dysplasia, osteoarthritis, or trauma that do not respond to medical management are typical candidates. Your certified veterinary surgeon will perform an exam and X-rays to determine eligibility."
  },
  {
    q: "What is the recovery time?",
    a: "Most dogs can walk on the leg the day after surgery. Strict rest is required for 6 weeks to allow the bone to grow into the implant. Full unrestrictive activity is usually cleared around 10-12 weeks."
  },
  {
    q: "Why Prime Hip?",
    a: "Prime Hip is India's first domestic premium implant. It uses the exact same titanium and polyethylene materials as human implants, ensuring world-class quality at an accessible price point compared to imported alternatives."
  }
];

export default function PetOwners() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="w-full pt-24 pb-24">
      {/* Header */}
      <section className="bg-teal-50/50 py-16 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Giving Their <span className="text-primary">Joy Back</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            A guide for pet parents navigating hip dysplasia and joint pain. Learn how total hip replacement can give your best friend a pain-free life.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg text-muted-foreground mb-16">
          <h2 className="text-foreground font-display font-bold">Understanding Hip Dysplasia</h2>
          <p>
            Hip dysplasia is a genetic condition where the hip joint doesn't develop correctly, leading to a loose fit. Over time, this causes the cartilage to wear away, resulting in painful osteoarthritis.
          </p>
          <p>
            Signs to watch out for include:
          </p>
          <ul>
            <li>Bunny-hopping gait while running</li>
            <li>Reluctance to jump or climb stairs</li>
            <li>Stiffness after resting</li>
            <li>Loss of muscle mass in the hind legs</li>
          </ul>
        </div>

        {/* FAQs */}
        <div className="mb-16">
          <h2 className="text-3xl text-foreground font-display font-bold mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div 
                key={i} 
                className="border border-border rounded-2xl overflow-hidden bg-white shadow-sm"
              >
                <button
                  className="w-full px-6 py-5 flex items-center justify-between font-bold text-left hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  {faq.q}
                  <ChevronDown className={cn("w-5 h-5 text-muted-foreground transition-transform duration-300", openFaq === i ? "rotate-180" : "")} />
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openFaq === i ? "auto" : 0, opacity: openFaq === i ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 pt-0 text-muted-foreground leading-relaxed border-t border-border mt-1">
                    {faq.a}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-primary text-white rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-2xl shadow-primary/20">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <h2 className="text-3xl font-display font-bold mb-4 relative z-10">Ready to take the next step?</h2>
          <p className="mb-8 max-w-xl mx-auto opacity-90 relative z-10">
            Consult with a certified Prime Hip veterinary surgeon to evaluate if your dog is a candidate for Total Hip Replacement.
          </p>
          <Link 
            href="/find-a-surgeon"
            className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-colors relative z-10"
          >
            Find a Certified Surgeon <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
