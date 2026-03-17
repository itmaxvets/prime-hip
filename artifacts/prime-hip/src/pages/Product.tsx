import { motion } from "framer-motion";
import { Link } from "wouter";
import { CheckCircle2, Cog, Ruler, Layers } from "lucide-react";

export default function Product() {
  return (
    <main className="w-full pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Technology & <span className="text-primary">Biomechanics</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Designed specifically for canine anatomy, the Prime Hip system uses medical-grade Titanium and UHMWPE to replicate natural joint movement with zero compromise.
              </p>
              <ul className="space-y-4">
                {[
                  "Medical-Grade Titanium Alloy (Ti-6Al-4V)",
                  "Ultra-High Molecular Weight Polyethylene (UHMWPE)",
                  "Porous coating for rapid osteointegration",
                  "Modular design with 15+ size variations"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                    <span className="font-medium text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl overflow-hidden shadow-2xl border border-border bg-white p-4"
            >
              <img 
                src={`${import.meta.env.BASE_URL}images/biomechanics.png`} 
                alt="Implant Biomechanics" 
                className="w-full h-auto rounded-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-display font-bold mb-4">Engineering Excellence</h2>
            <p className="text-muted-foreground">Every micrometer of the Prime Hip implant serves a clinical purpose.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Layers,
                title: "Material Science",
                desc: "Utilizing highly biocompatible Ti-6Al-4V ELI titanium to prevent immune reactions and ensure lifelong durability."
              },
              {
                icon: Cog,
                title: "Modular Heads",
                desc: "Interchangeable femoral heads allow intraoperative adjustment of leg length and joint tension."
              },
              {
                icon: Ruler,
                title: "Anatomic Fit",
                desc: "Stems and cups dimensioned precisely from CT scans of Indian dog breeds for a flawless press-fit."
              }
            ].map((feat, i) => (
              <div key={i} className="p-8 rounded-2xl bg-gray-50 border border-border hover:border-primary/30 transition-colors">
                <feat.icon className="w-10 h-10 text-primary mb-6" />
                <h3 className="text-xl font-bold font-display mb-3">{feat.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-display font-bold mb-4">Prime Hip vs. Alternatives</h2>
            <p className="text-gray-400">Why THR is the gold standard compared to FHO or medical management.</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="p-4 text-gray-400 font-medium">Feature</th>
                  <th className="p-4 font-bold text-primary text-lg">Prime Hip THR</th>
                  <th className="p-4 text-gray-400 font-medium">FHO Surgery</th>
                  <th className="p-4 text-gray-400 font-medium">Medical Mgmt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {[
                  { feature: "Return to Normal Function", a: "95-98%", b: "Variable (60-80%)", c: "Rare" },
                  { feature: "Pain Relief", a: "Complete", b: "Moderate to Good", c: "Temporary/Partial" },
                  { feature: "Muscle Mass Preservation", a: "Excellent", b: "Poor", c: "Poor" },
                  { feature: "Suitable for Large Breeds", a: "Yes (Ideal)", b: "Not Recommended", c: "Limited" },
                  { feature: "Long-term Cost", a: "One-time investment", b: "One-time + Rehab", c: "Ongoing lifetime cost" },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 font-medium">{row.feature}</td>
                    <td className="p-4 text-white font-semibold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary" /> {row.a}
                    </td>
                    <td className="p-4 text-gray-400">{row.b}</td>
                    <td className="p-4 text-gray-400">{row.c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="inline-flex px-8 py-4 rounded-xl font-semibold bg-primary text-white hover:bg-teal-400 transition-colors"
            >
              Order Surgical Kit
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
