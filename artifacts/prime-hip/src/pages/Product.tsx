import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  CheckCircle2,
  Download,
  Layers,
  Zap,
  Grid3x3,
  FlaskConical,
  Shield,
  Ruler,
  Thermometer,
  Microscope,
  ArrowRight,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: "easeOut" },
  }),
};

const pillars = [
  {
    icon: Grid3x3,
    title: "Dual Mobility System",
    description:
      "A large femoral head inside a mobile polyethylene liner dramatically increases the arc of motion before dislocation. This eliminates post-operative restriction protocols and restores a natural gait pattern far beyond conventional designs.",
    badge: "Zero Dislocation Protocol",
  },
  {
    icon: FlaskConical,
    title: "Hydroxyapatite Coating",
    description:
      "A 100–150 µm plasma-sprayed HA coating on the stem and cup replicates the mineral composition of bone. It stimulates direct bone apposition and eliminates fibrous tissue interfaces — achieving osseointegration in as little as 6 weeks.",
    badge: "Bone-Active Surface",
  },
  {
    icon: Layers,
    title: "Modular Design",
    description:
      "Interchangeable femoral heads (28 mm, 32 mm, 36 mm) and acetabular liners allow intraoperative fine-tuning of leg length, joint offset, and tension — without committing to a single-piece implant size before incision.",
    badge: "15+ Size Configurations",
  },
];

const specs = [
  { label: "Stem Material", value: "Ti-6Al-4V ELI (Grade 23 ASTM F136)" },
  { label: "Acetabular Shell", value: "Commercially Pure Titanium (Grade 4)" },
  { label: "Femoral Head", value: "CoCrMo Alloy (ASTM F1537) — mirror polished" },
  { label: "Liner Material", value: "Medical-grade UHMWPE (GUR 1020)" },
  { label: "HA Coating Thickness", value: "100–150 µm (plasma spray)" },
  { label: "HA Crystallinity", value: "≥ 70%" },
  { label: "Stem Sizes", value: "XS, S, M, L, XL (5 cortical profiles)" },
  { label: "Cup Sizes", value: "28 mm – 52 mm (2 mm increments)" },
  { label: "Femoral Head Diameters", value: "28 mm | 32 mm | 36 mm" },
  { label: "Neck Offsets", value: "Standard | High Offset | Varus" },
  { label: "Sterilisation Method", value: "EtO (Ethylene Oxide) — single-use sterile pouch" },
  { label: "Shelf Life", value: "5 years from date of manufacture" },
];

const steps = [
  { n: "01", title: "Pre-op Planning", desc: "CT-based templating with Prime Hip's sizing guide to select stem, cup, and head sizes." },
  { n: "02", title: "Approach", desc: "Dorsolateral or modified caudal approach — surgeon's preference supported by Prime Hip's retractor set." },
  { n: "03", title: "Acetabular Preparation", desc: "Sequential reaming at 45° inclination. Press-fit cup insertion, confirmed with fluoroscopy." },
  { n: "04", title: "Femoral Preparation", desc: "Broaching in anteversion. Trial reduction with appropriate head size. Leg-length verification." },
  { n: "05", title: "Final Implantation", desc: "Definitive stem and head seated. Closure per standard orthopaedic protocol." },
  { n: "06", title: "Recovery", desc: "Weight bearing allowed from Day 1. Full mobility typically restored within 6–10 weeks." },
];

export default function Product() {
  return (
    <main className="w-full">
      {/* HERO */}
      <section className="relative min-h-[70vh] flex items-center pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-white via-teal-50/50 to-white" />
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.15, 0.25, 0.15] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-20 -right-20 w-[55vw] h-[55vw] rounded-full bg-[#00B5A3]/15 blur-[120px]"
          />
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#00B5A3_1px,transparent_1px)] [background-size:28px_28px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00B5A3]/10 text-[#00856e] font-semibold text-xs mb-6 border border-[#00B5A3]/20">
              <Microscope className="w-3.5 h-3.5" /> Medical-Grade Implant System
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-extrabold leading-[1.05] tracking-tight mb-6">
              Engineered for<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B5A3] to-[#007d72]">
                Precision.
              </span><br />
              Built for Life.
            </h1>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-lg">
              Every element of the Prime Hip system — from metallurgy to modular geometry — is engineered to restore
              full, pain-free mobility for the lifetime of the patient.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base bg-[#00B5A3] text-white shadow-xl shadow-[#00B5A3]/25 hover:shadow-2xl hover:shadow-[#00B5A3]/35 hover:-translate-y-1 transition-all duration-200"
              >
                <Download className="w-5 h-5" /> Download Brochure
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base bg-white text-foreground border-2 border-border hover:border-[#00B5A3]/50 hover:bg-teal-50/40 transition-all duration-200"
              >
                Request a Demo <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-[#00B5A3]/20 blur-3xl rounded-full scale-110 -z-10" />
            <div className="rounded-3xl overflow-hidden border border-[#00B5A3]/15 shadow-2xl shadow-[#00B5A3]/15 bg-gradient-to-br from-teal-50/70 to-white p-3">
              <img
                src={`${import.meta.env.BASE_URL}images/biomechanics.png`}
                alt="Prime Hip Biomechanics Diagram"
                className="w-full h-auto rounded-2xl"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-white border border-border rounded-2xl shadow-xl px-5 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#00B5A3]/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#00B5A3]" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Quality Standard</div>
                <div className="font-bold text-sm">ISO 13485 Compliant</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TECHNOLOGY PILLARS */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center max-w-2xl mx-auto mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4 tracking-tight">
              Three Pillars of Innovation
            </h2>
            <p className="text-muted-foreground text-lg">
              Each design decision in Prime Hip exists to solve a specific clinical failure mode identified in existing implants.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((p, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="group relative bg-white border-2 border-border hover:border-[#00B5A3]/50 rounded-3xl p-8 shadow-lg shadow-black/4 hover:shadow-2xl hover:shadow-[#00B5A3]/10 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#00B5A3]/10 flex items-center justify-center mb-6 group-hover:bg-[#00B5A3]/20 transition-colors">
                  <p.icon className="w-7 h-7 text-[#00B5A3]" />
                </div>
                <div className="inline-block px-3 py-1 text-xs font-bold text-[#00B5A3] bg-[#00B5A3]/8 rounded-full mb-4">
                  {p.badge}
                </div>
                <h3 className="text-xl font-extrabold font-display mb-3 group-hover:text-[#00B5A3] transition-colors">
                  {p.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{p.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CLINICAL SPECS TABLE */}
      <section className="py-28 bg-gray-50/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-extrabold mb-4">Clinical Specifications</h2>
            <p className="text-muted-foreground text-lg">Full implant system data sheet — for surgical planning and procurement.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="bg-white rounded-3xl border border-border shadow-xl overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#00B5A3]/8 border-b border-[#00B5A3]/15">
                    <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-[#00856e]">Parameter</th>
                    <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-[#00856e]">Specification</th>
                  </tr>
                </thead>
                <tbody>
                  {specs.map((row, i) => (
                    <tr
                      key={i}
                      className={`border-b last:border-0 border-border/50 transition-colors hover:bg-teal-50/30 ${
                        i % 2 === 0 ? "bg-white" : "bg-gray-50/40"
                      }`}
                    >
                      <td className="px-8 py-4 font-semibold text-sm text-foreground">{row.label}</td>
                      <td className="px-8 py-4 text-sm text-muted-foreground font-mono">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-8 border-t border-border bg-gradient-to-r from-[#00B5A3]/5 to-white flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                Full specifications available in the surgical technique guide.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm bg-[#00B5A3] text-white shadow-lg shadow-[#00B5A3]/25 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200"
              >
                <Download className="w-4 h-4" /> Download Full Brochure (PDF)
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SURGICAL STEPS */}
      <section className="py-28 bg-[#0A0A0A] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#00B5A3_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4">Surgical Technique</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A streamlined 6-step protocol backed by comprehensive training support from the Prime Hip surgical team.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="group relative bg-white/5 border border-white/10 hover:border-[#00B5A3]/40 rounded-2xl p-7 transition-all duration-300 hover:bg-white/8"
              >
                <div className="text-5xl font-display font-black text-[#00B5A3]/20 mb-4 group-hover:text-[#00B5A3]/35 transition-colors">
                  {s.n}
                </div>
                <h3 className="text-lg font-bold mb-2 text-white">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-extrabold mb-4">Why THR? Why Prime Hip?</h2>
            <p className="text-muted-foreground text-lg">Total Hip Replacement is the gold standard. Prime Hip sets the new benchmark within it.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-3xl border border-border shadow-xl overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border bg-gray-50">
                    <th className="px-8 py-5 text-sm font-semibold text-muted-foreground">Feature</th>
                    <th className="px-8 py-5 text-sm font-bold text-[#00B5A3]">Prime Hip THR</th>
                    <th className="px-8 py-5 text-sm font-semibold text-muted-foreground">FHO Surgery</th>
                    <th className="px-8 py-5 text-sm font-semibold text-muted-foreground">Medical Mgmt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[
                    { feature: "Return to Normal Function", a: "95–98%", b: "60–80%", c: "Rarely" },
                    { feature: "Complete Pain Relief", a: "Yes", b: "Moderate", c: "Temporary" },
                    { feature: "Muscle Mass Preserved", a: "Excellent", b: "Poor", c: "Poor" },
                    { feature: "Ideal for Large Breeds", a: "Yes (all sizes)", b: "Not recommended", c: "Limited" },
                    { feature: "Long-Term Cost", a: "One-time procedure", b: "One-time + Rehab", c: "Ongoing lifetime" },
                    { feature: "Made in India", a: "Yes 🇮🇳", b: "N/A", c: "N/A" },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-teal-50/20 transition-colors">
                      <td className="px-8 py-4 text-sm font-semibold text-foreground">{row.feature}</td>
                      <td className="px-8 py-4">
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00856e]">
                          <CheckCircle2 className="w-4 h-4 text-[#00B5A3]" /> {row.a}
                        </span>
                      </td>
                      <td className="px-8 py-4 text-sm text-muted-foreground">{row.b}</td>
                      <td className="px-8 py-4 text-sm text-muted-foreground">{row.c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="text-center mt-12"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-5 rounded-xl font-bold text-base bg-[#00B5A3] text-white shadow-xl shadow-[#00B5A3]/25 hover:shadow-2xl hover:-translate-y-1 transition-all duration-200"
            >
              Book a Surgical Demo <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
