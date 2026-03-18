import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, BookOpen, Globe, Award, Star, Trophy } from "lucide-react";

const credentials = [
  {
    icon: BookOpen,
    label: "BVSc & AH",
    sub: "Haryana Agricultural University, Hisar (2005)",
  },
  {
    icon: Globe,
    label: "MRCVS",
    sub: "Member, Royal College of Veterinary Surgeons, UK",
  },
  {
    icon: Award,
    label: "Member AO VET",
    sub: "AO Foundation — Veterinary Orthopaedics",
  },
  {
    icon: Star,
    label: "Member ESVOT",
    sub: "European Society of Veterinary Orthopaedics & Traumatology",
  },
];

const highlights = [
  { icon: Trophy, stat: "20 Years", label: "Experience" },
  { icon: Award, stat: "3rd Gen.", label: "Veterinarian" },
  { icon: Star, stat: "Limca", label: "Book of Records 2020–21" },
  { icon: Globe, stat: "Max Vets", label: "Delhi & Aniheal Hospitals" },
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
              🇮🇳 Sr. Orthopaedic Surgeon · 20 Years Experience
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-extrabold leading-[1.05] tracking-tight mb-6">
              Dr. Kunal Dev<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B5A3] to-[#007d72]">
                Sharma
              </span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8 max-w-lg">
              Senior Orthopaedic Surgeon. MRCVS. 3rd generation veterinarian.
              Listed in the Limca Book of Records 2020–21.
            </p>

            {/* Credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {credentials.map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.45 }}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-border shadow-sm"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#00B5A3]/10 flex items-center justify-center shrink-0">
                    <c.icon className="w-5 h-5 text-[#00B5A3]" />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-foreground leading-snug">{c.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5 leading-snug">{c.sub}</div>
                  </div>
                </motion.div>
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
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#00B5A3]/20 border border-[#00B5A3]/10 aspect-[4/5] bg-gradient-to-br from-teal-50 to-white">
              <img
                src={`${import.meta.env.BASE_URL}images/dr-kunal.webp`}
                alt="Dr. Kunal Dev Sharma"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-8">
                <div className="text-white font-display font-bold text-xl mb-0.5">Dr. Kunal Dev Sharma</div>
                <div className="text-white/70 text-sm">Sr. Orthopaedic Surgeon · MRCVS · Max Vets, Delhi</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HIGHLIGHT STAT CARDS */}
      <section className="py-16 bg-white border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex flex-col items-center text-center p-6 rounded-2xl bg-gradient-to-br from-teal-50/60 to-white border border-[#00B5A3]/15 shadow-sm"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#00B5A3]/10 flex items-center justify-center mb-4">
                  <h.icon className="w-6 h-6 text-[#00B5A3]" />
                </div>
                <div className="text-2xl font-display font-extrabold text-foreground mb-1">{h.stat}</div>
                <div className="text-xs text-muted-foreground font-medium leading-snug">{h.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FULL BIO */}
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
              <BookOpen className="w-6 h-6 text-[#00B5A3]" />
            </div>
            <h2 className="text-4xl font-display font-extrabold">Background & Journey</h2>
          </motion.div>

          <div className="space-y-8">
            {[
              {
                heading: "Roots & Early Training",
                text: `Dr. Kunal Dev Sharma completed his graduation from Haryana Agricultural University (HAU), Hisar in 2005. His love for horses led him to train in equines in Hyderabad, after which he worked in South East Asia — specifically Kuala Lumpur, Malaysia — for a few years at a mixed animal practice.`,
              },
              {
                heading: "A Legacy of Veterinary Medicine",
                text: `Being a 3rd generation vet, Dr. Sharma inherited rich experience from his father and grandfather, who introduced the first private veterinary clinic in Old Delhi in 1952. This deep-rooted legacy shaped his commitment to advancing the standard of veterinary care in India.`,
              },
              {
                heading: "International Specialisation",
                text: `He pursued ophthalmology as a speciality from Australia and is one of the few Indian veterinarians to hold membership of the Royal College of Veterinary Surgeons, UK (MRCVS). Dr. Sharma returned to India in 2011 after working in England, bringing with him a breadth of international clinical experience rare in Indian veterinary practice.`,
              },
              {
                heading: "Orthopaedics & Surgical Excellence",
                text: `His interest in orthopaedics began in 2009 when he worked in an orthopaedic referral hospital in the UK. Since then he has trained intensively in spinal and trauma surgeries. He is an active member of AOvet and ESVOT, and performs minimally invasive, orthopaedic, and spinal procedures at Max Vets multi-speciality hospital, Delhi, and partner centres of Aniheal Hospitals. He was listed in the Limca Book of Records 2020–2021.`,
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

      {/* AFFILIATIONS */}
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
            <div className="relative z-10">
              <div className="text-xs font-bold uppercase tracking-widest text-[#00B5A3] mb-2">
                Professional Affiliations & Recognition
              </div>
              <h3 className="text-2xl font-display font-extrabold mb-8">
                Memberships & Achievements
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 text-sm text-muted-foreground">
                {[
                  { label: "MRCVS", value: "Member, Royal College of Veterinary Surgeons, United Kingdom" },
                  { label: "AO VET Member", value: "AO Foundation — International expertise in veterinary fracture management" },
                  { label: "ESVOT Member", value: "European Society of Veterinary Orthopaedics & Traumatology" },
                  { label: "Limca Book of Records", value: "Listed 2020–2021 for outstanding contribution to veterinary medicine in India" },
                ].map((item, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-4 border border-border">
                    <div className="font-bold text-foreground text-xs uppercase tracking-wider mb-1">{item.label}</div>
                    <div className="text-xs leading-relaxed">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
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
            Prime Hip proves that the finest medical-grade orthopaedic implant for canines doesn't need to come from Europe or America. It can come from India. And it does.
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
