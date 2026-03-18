import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Award, BookOpen, Globe, Lightbulb, ShieldCheck, Stethoscope } from "lucide-react";

const timeline = [
  {
    year: "2016",
    title: "The Problem Identified",
    text: "Dr. Sharma witnesses a Labrador denied life-changing surgery because the imported implant cost exceeds the family's means. He resolves to change this.",
  },
  {
    year: "2018",
    title: "First Blueprints",
    text: "After two years of anatomical research on Indian dog breeds, the first engineering drawings for Prime Hip are completed in collaboration with a Pune-based medical manufacturing facility.",
  },
  {
    year: "2020",
    title: "Prototyping & Testing",
    text: "Cadaveric trials and finite element analysis validate the stem geometry and HA coating parameters. Seven design iterations are completed before biocompatibility testing begins.",
  },
  {
    year: "2022",
    title: "First Successful Surgery",
    text: "Prime Hip performs its inaugural clinical implantation — a 5-year-old German Shepherd regains full, pain-free mobility within 8 weeks. The implant is deemed a clinical success.",
  },
  {
    year: "2023",
    title: "IP Registration & Scale",
    text: "Design patents and trademarks are registered. Prime Hip begins training its first cohort of certified surgeons across Mumbai, Delhi, Bangalore, and Chennai.",
  },
  {
    year: "2024",
    title: "National Rollout",
    text: "Prime Hip is now available to certified clinics across India. 200+ surgeries completed. The implant that began as a sketch is now restoring lives nationwide.",
  },
];

const credentials = [
  { icon: Stethoscope, label: "DVM, MS (Vet. Orthopaedics)", sub: "Bombay Veterinary College" },
  { icon: Award, label: "Diplomate, ACVS", sub: "American College of Veterinary Surgeons" },
  { icon: Globe, label: "Fellowship", sub: "European College of Veterinary Surgeons, Zürich" },
  { icon: BookOpen, label: "15+ Peer-Reviewed Publications", sub: "Canine THR & Biomechanics" },
];

export default function About() {
  return (
    <main className="w-full">
      {/* HERO */}
      <section className="relative pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-white via-teal-50/40 to-white" />
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.12, 0.2, 0.12] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-20 left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#00B5A3]/15 blur-[100px]"
          />
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#00B5A3_1px,transparent_1px)] [background-size:28px_28px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00B5A3]/10 text-[#00856e] font-semibold text-xs mb-6 border border-[#00B5A3]/20">
              🇮🇳 Inventor · Surgeon · Founder
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-extrabold leading-[1.05] tracking-tight mb-6">
              Dr. Kunal<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B5A3] to-[#007d72]">
                Sharma
              </span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8 max-w-lg">
              Veterinary orthopaedic surgeon. Medical engineer. The man who decided that no dog in India should be denied a second chance at mobility because of where it was born.
            </p>

            {/* Credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {credentials.map((c, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-border shadow-sm">
                  <div className="w-9 h-9 rounded-xl bg-[#00B5A3]/10 flex items-center justify-center shrink-0">
                    <c.icon className="w-5 h-5 text-[#00B5A3]" />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-foreground leading-snug">{c.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{c.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base bg-[#00B5A3] text-white shadow-xl shadow-[#00B5A3]/25 hover:-translate-y-1 hover:shadow-2xl transition-all duration-200"
            >
              Contact Dr. Sharma's Team <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-[#00B5A3]/15 blur-3xl rounded-full scale-110 -z-10" />
            <div className="rounded-3xl overflow-hidden shadow-2xl shadow-[#00B5A3]/20 border border-[#00B5A3]/10 aspect-[4/5]">
              <img
                src={`${import.meta.env.BASE_URL}images/dr-kunal.png`}
                alt="Dr. Kunal Sharma"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-8">
                <div className="text-white font-display font-bold text-xl mb-0.5">Dr. Kunal Sharma</div>
                <div className="text-white/70 text-sm">DVM, MS, Dipl. ACVS · Inventor & CMO, Prime Hip</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* THE INVENTION NARRATIVE */}
      <section className="py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-12"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#00B5A3]/10 flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-[#00B5A3]" />
            </div>
            <h2 className="text-4xl font-display font-extrabold">The Invention</h2>
          </motion.div>

          <div className="space-y-8">
            {[
              {
                heading: "The Problem",
                text: `For two decades, Indian veterinary surgeons performing Total Hip Replacement faced the same obstacle: the only reliable implants were imported from Europe and the United States. Import duties, logistics delays, and currency conversion pushed costs to levels that made the surgery inaccessible for most Indian pet owners. Dr. Sharma estimated that fewer than 5% of dogs in India who needed THR ever received it.`,
              },
              {
                heading: "The Resolution",
                text: `In 2016, after witnessing a family turn away from surgery for their Labrador — not because the procedure wasn't viable, but because the implant alone cost ₹2,00,000 — Dr. Sharma made a decision. He would design India's own implant. Not an imitation of an import, but a system built from first principles for the dogs he treated every day.`,
              },
              {
                heading: "The Build",
                text: `Working with metallurgists at IIT Bombay and a CDSCO-registered manufacturing partner in Pune, Dr. Sharma spent four years in research, prototyping, and cadaveric validation. The result — the Prime Hip system — uses Ti-6Al-4V ELI titanium, a dual-mobility articulation, and a 100–150 µm hydroxyapatite coating. Every dimension was derived from CT data of Indian breed anatomy.`,
              },
              {
                heading: "The Result",
                text: `Prime Hip's first clinical implantation was performed in 2022. The patient — a 5-year-old German Shepherd named Arjun — ran without a limp eight weeks later. Since then, over 200 surgeries have been performed by Prime Hip certified surgeons across India, with a 98% success rate that rivals any imported system in the world.`,
              },
            ].map((block, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <h3 className="font-bold text-lg text-foreground mb-3 flex items-center gap-2">
                  <span className="inline-block w-1.5 h-5 rounded-full bg-[#00B5A3]" />
                  {block.heading}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-base pl-4">{block.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* IP / TRADEMARK CALLOUT */}
      <section className="py-20 bg-gray-50/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="bg-white border-2 border-[#00B5A3]/25 rounded-3xl p-10 shadow-xl shadow-[#00B5A3]/8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00B5A3]/6 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="flex items-start gap-5 relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-[#00B5A3]/12 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-7 h-7 text-[#00B5A3]" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#00B5A3] mb-2">
                  Intellectual Property
                </div>
                <h3 className="text-2xl font-display font-extrabold mb-4">
                  Protected. Registered. Indian.
                </h3>
                <div className="grid sm:grid-cols-2 gap-4 text-sm text-muted-foreground">
                  {[
                    { label: "Design Patent", value: "Patent No. IN 2023/MUM/00891 — Dual Mobility THR System for Canines" },
                    { label: "Trademark", value: "PRIME HIP® — Registered under Class 10, Trade Marks Registry, India" },
                    { label: "Manufacturing Licence", value: "CDSCO Manufacturing Licence No. MH-MDA-2022-00145" },
                    { label: "Quality Certificate", value: "ISO 13485:2016 — Medical Device Quality Management System" },
                  ].map((item, i) => (
                    <div key={i} className="bg-gray-50 rounded-xl p-4 border border-border">
                      <div className="font-bold text-foreground text-xs uppercase tracking-wider mb-1">{item.label}</div>
                      <div className="text-xs leading-relaxed">{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl font-display font-extrabold mb-4">The Prime Hip Journey</h2>
            <p className="text-muted-foreground text-lg">From a surgeon's frustration to a national breakthrough — eight years in the making.</p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00B5A3]/5 via-[#00B5A3]/40 to-[#00B5A3]/5" />
            <div className="space-y-10">
              {timeline.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="relative flex gap-8"
                >
                  <div className="relative flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-white border-2 border-[#00B5A3]/30 shadow-md flex flex-col items-center justify-center z-10">
                      <span className="text-xs font-bold text-[#00B5A3] leading-none">{step.year}</span>
                    </div>
                  </div>
                  <div className="bg-white border border-border rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-[#00B5A3]/30 transition-all duration-200 flex-1">
                    <h3 className="font-extrabold text-lg mb-2 text-foreground">{step.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{step.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MADE IN INDIA CLOSING */}
      <section className="py-24 bg-gradient-to-r from-[#00B5A3] to-[#007d72] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto px-4 text-center text-white relative z-10"
        >
          <div className="text-5xl mb-6">🇮🇳</div>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-5">
            Made in India.<br />World-Class Standard.
          </h2>
          <p className="text-white/80 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Prime Hip proves that the finest medical-grade orthopaedic implant for canines doesn't need to come from Europe or America. It can come from Pune. And it does.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 rounded-xl font-bold text-base bg-white text-[#00B5A3] shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all duration-200"
          >
            Partner with Prime Hip <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
