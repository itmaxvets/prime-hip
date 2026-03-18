import { useRef, useEffect } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Quote, Star } from "lucide-react";

function CountUp({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { duration: 1800, bounce: 0 });
  const display = useTransform(spring, (v) => `${prefix}${Math.round(v)}${suffix}`);
  useEffect(() => { if (inView) motionVal.set(to); }, [inView, motionVal, to]);
  return <motion.span ref={ref}>{display}</motion.span>;
}

const cases = [
  {
    name: "Arjun",
    breed: "German Shepherd",
    age: "5 years",
    weight: "34 kg",
    condition: "Severe Bilateral Hip Dysplasia (Grade IV)",
    surgeon: "Dr. Priya Menon",
    clinic: "PetCure Advanced Orthopaedics, Bangalore",
    outcome: "Full, pain-free weight-bearing at 6 weeks post-op. Running normally at 10 weeks.",
    recovery: "10 weeks",
    tag: "Bilateral THR",
    tagColor: "bg-[#00B5A3]/10 text-[#00856e] border-[#00B5A3]/25",
  },
  {
    name: "Bella",
    breed: "Golden Retriever",
    age: "2 years",
    weight: "28 kg",
    condition: "Traumatic Coxofemoral Luxation — failed closed reduction",
    surgeon: "Dr. Rajan Nair",
    clinic: "Companion Animal Hospital, Mumbai",
    outcome: "No limp, normal gait at 8 weeks. Radiographs show excellent osseointegration.",
    recovery: "8 weeks",
    tag: "Acute Trauma",
    tagColor: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    name: "Rex",
    breed: "Labrador Retriever",
    age: "6 years",
    weight: "38 kg",
    condition: "End-stage Osteoarthritis — previous FHO failure",
    surgeon: "Dr. Sunita Kapoor",
    clinic: "Delhi Veterinary Orthopaedic Centre, New Delhi",
    outcome: "Complete pain resolution at 4 weeks. Muscle mass fully rebuilt at 3 months.",
    recovery: "12 weeks",
    tag: "Post-FHO Revision",
    tagColor: "bg-rose-50 text-rose-700 border-rose-200",
  },
  {
    name: "Tiger",
    breed: "Rottweiler",
    age: "3 years",
    weight: "48 kg",
    condition: "Hip Dysplasia with Secondary Subluxation",
    surgeon: "Dr. Arjun Mehta",
    clinic: "VetSpecialist Referral Hospital, Chennai",
    outcome: "Excellent range of motion at 10 weeks. Owner reports dog 'acts like a puppy again'.",
    recovery: "10 weeks",
    tag: "Large Breed",
    tagColor: "bg-violet-50 text-violet-700 border-violet-200",
  },
];

const testimonials = [
  {
    quote: "The Prime Hip system is the most reliably reproduced implant I have used in 18 years of veterinary orthopaedic surgery. The modular design eliminates the guesswork at the table, and the HA coating osseointegrates faster than anything I've seen from imported systems.",
    name: "Dr. Priya Menon",
    role: "MS Vet Orthopaedics · PetCure Advanced Orthopaedics, Bangalore",
    rating: 5,
  },
  {
    quote: "As a clinic owner, the shift from imported implants to Prime Hip reduced our implant lead time from 6–8 weeks to 2 days and cut costs by nearly 40%. Our patients are not waitlisted anymore. That's the real win.",
    name: "Dr. Rajan Nair",
    role: "Companion Animal Hospital, Mumbai",
    rating: 5,
  },
  {
    quote: "I was sceptical of a domestic implant initially. After my 15th Prime Hip procedure, I would not choose anything else. The outcomes data is compelling, the training support is exceptional, and the team is responsive in a way that international vendors simply cannot match.",
    name: "Dr. Sunita Kapoor",
    role: "Delhi Veterinary Orthopaedic Centre, New Delhi",
    rating: 5,
  },
];

const stats = [
  { label: "Overall Success Rate", to: 98, suffix: "%", detail: "Return to full function", color: "from-[#00B5A3] to-[#007d72]" },
  { label: "Surgeries Performed", to: 200, suffix: "+", detail: "Across India's certified centres", color: "from-[#007d72] to-[#00B5A3]" },
  { label: "Dislocation Rate", to: 2, prefix: "<", suffix: "%", detail: "Industry benchmark: 5–8%", color: "from-[#00B5A3] to-[#005f55]" },
  { label: "Avg. Recovery Time", to: 8, suffix: " wks", detail: "To full weight bearing", color: "from-[#009988] to-[#00B5A3]" },
];

export default function ClinicalCases() {
  return (
    <main className="w-full">
      {/* HERO */}
      <section className="relative pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-white via-teal-50/40 to-white" />
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.12, 0.2, 0.12] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-20 right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#00B5A3]/15 blur-[100px]"
          />
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#00B5A3_1px,transparent_1px)] [background-size:28px_28px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00B5A3]/10 text-[#00856e] font-semibold text-xs mb-6 border border-[#00B5A3]/20">
              <CheckCircle2 className="w-3.5 h-3.5" /> 200+ Verified Outcomes
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-extrabold leading-[1.05] tracking-tight mb-6">
              Real Dogs.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B5A3] to-[#007d72]">
                Real Results.
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Every Prime Hip surgery is a data point. Every recovered dog is proof. Here's the clinical evidence, direct from the operating table.
            </p>
          </motion.div>
        </div>
      </section>

      {/* OUTCOMES STATS */}
      <section className="py-16 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 rounded-3xl overflow-hidden border border-white/10">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-[#0A0A0A] px-8 py-10 text-center"
              >
                <div className={`text-4xl md:text-5xl font-display font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r ${s.color}`}>
                  <CountUp to={s.to} suffix={s.suffix} prefix={s.prefix} />
                </div>
                <div className="text-white font-bold text-sm mb-1">{s.label}</div>
                <div className="text-gray-500 text-xs">{s.detail}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE CARDS */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mb-16"
          >
            <h2 className="text-4xl font-display font-extrabold mb-3">Recent Patient Outcomes</h2>
            <p className="text-muted-foreground text-lg">Four cases. Four breeds. Four lives transformed.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {cases.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.55 }}
                whileHover={{ y: -5 }}
                className="group bg-white border-2 border-border hover:border-[#00B5A3]/50 rounded-3xl overflow-hidden shadow-lg shadow-black/5 hover:shadow-2xl hover:shadow-[#00B5A3]/12 transition-all duration-300"
              >
                <div className="relative h-52 overflow-hidden bg-teal-50/40">
                  <img
                    src={`${import.meta.env.BASE_URL}images/happy-dog.png`}
                    alt={`${c.name} — ${c.breed}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-5 flex items-center gap-2">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${c.tagColor}`}>
                      {c.tag}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-1.5 text-xs font-bold text-[#00856e]">
                    Recovery: {c.recovery}
                  </div>
                </div>

                <div className="p-7">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-extrabold font-display text-foreground group-hover:text-[#00B5A3] transition-colors">
                        {c.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {c.breed} · {c.age} · {c.weight}
                      </p>
                    </div>
                    <CheckCircle2 className="w-6 h-6 text-[#00B5A3] shrink-0 mt-1" />
                  </div>

                  <div className="bg-gray-50 rounded-2xl p-4 mb-5">
                    <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Diagnosis</div>
                    <p className="text-sm font-semibold text-foreground">{c.condition}</p>
                  </div>

                  <div className="mb-5">
                    <div className="text-xs font-bold uppercase tracking-widest text-[#00B5A3] mb-1">Outcome</div>
                    <p className="text-sm text-foreground leading-relaxed">{c.outcome}</p>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#00B5A3]/10 flex items-center justify-center">
                      <span className="text-xs font-black text-[#00B5A3]">
                        {c.surgeon.split(" ")[1]?.[0]}S
                      </span>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-foreground">{c.surgeon}</div>
                      <div className="text-xs text-muted-foreground">{c.clinic}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SURGEON TESTIMONIALS */}
      <section className="py-28 bg-gray-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl font-display font-extrabold mb-4">What Surgeons Say</h2>
            <p className="text-muted-foreground text-lg">From the professionals who use Prime Hip every week.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.13, duration: 0.55 }}
                whileHover={{ y: -5 }}
                className="group bg-white border-2 border-border hover:border-[#00B5A3]/40 rounded-3xl p-8 shadow-md shadow-black/4 hover:shadow-xl hover:shadow-[#00B5A3]/10 transition-all duration-300 flex flex-col"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#00B5A3]/10 flex items-center justify-center mb-6">
                  <Quote className="w-6 h-6 text-[#00B5A3]" />
                </div>
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-foreground text-sm leading-relaxed mb-8 flex-1 italic">
                  "{t.quote}"
                </p>
                <div className="pt-5 border-t border-border">
                  <div className="font-bold text-sm text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#00B5A3] to-[#007d72] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(white_1px,transparent_1px)] [background-size:20px_20px]" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto px-4 text-center text-white relative z-10"
        >
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-5">
            Ready to become a certified centre?
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Join the surgeons delivering India's best canine orthopaedic outcomes. Get trained, certified, and supported by the Prime Hip team.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 rounded-xl font-bold text-base bg-white text-[#00B5A3] shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all duration-200"
          >
            Apply for Certification <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
