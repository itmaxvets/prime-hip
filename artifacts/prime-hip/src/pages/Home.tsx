import { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ShieldCheck, Microscope, Stethoscope, Award, Star, ChevronDown } from "lucide-react";
import { useEffect } from "react";

function CountUp({ to, suffix = "", duration = 1.8 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { duration: duration * 1000, bounce: 0 });
  const display = useTransform(spring, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (inView) motionVal.set(to);
  }, [inView, motionVal, to]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

export default function Home() {
  return (
    <main className="w-full">
      {/* Hero Section — full viewport */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-12 overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-white via-teal-50/60 to-white" />
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.18, 0.28, 0.18] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-10%] left-[-5%] w-[60vw] h-[60vw] rounded-full bg-[#00B5A3]/20 blur-[120px]"
          />
          <motion.div
            animate={{ scale: [1.1, 1, 1.1], opacity: [0.12, 0.22, 0.12] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-[-10%] right-[-5%] w-[50vw] h-[50vw] rounded-full bg-[#00B5A3]/15 blur-[100px]"
          />
          {/* Grid dot pattern */}
          <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#00B5A3_1px,transparent_1px)] [background-size:28px_28px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-2xl"
          >
            {/* Made in India badge */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#00B5A3]/40 shadow-md shadow-[#00B5A3]/10 text-[#00856e] font-semibold text-sm mb-4"
            >
              🇮🇳 Proudly Made in India
            </motion.div>

            {/* Pulsing badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-100/60 text-teal-700 font-medium text-xs mb-7 border border-teal-200 ml-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500" />
              </span>
              India's First Medical-Grade Canine THR
            </div>

            <h1 className="text-6xl lg:text-8xl font-display font-extrabold leading-[1.0] tracking-tight mb-7">
              Precision<br />
              Engineered<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B5A3] to-[#007d72]">
                for Life.
              </span>
            </h1>

            <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-lg">
              Prime Hip — India's first medical-grade canine Total Hip Replacement implant. Titanium-precision. Purpose-built. Life-restoring.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="px-9 py-4 rounded-xl font-bold text-base bg-[#00B5A3] text-white shadow-xl shadow-[#00B5A3]/30 hover:shadow-2xl hover:shadow-[#00B5A3]/40 hover:-translate-y-1 active:translate-y-0 transition-all duration-200 flex items-center gap-2"
              >
                For Surgeons <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/for-pet-owners"
                className="px-9 py-4 rounded-xl font-bold text-base bg-white text-foreground border-2 border-border shadow-sm hover:border-[#00B5A3]/50 hover:bg-teal-50/50 transition-all duration-200"
              >
                For Pet Owners
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
            className="relative flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[#00B5A3]/25 to-transparent blur-3xl rounded-full transform translate-y-8 scale-110" />
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#00B5A3]/20 border border-[#00B5A3]/10 bg-gradient-to-br from-teal-50/80 to-white">
              <img
                src={`${import.meta.env.BASE_URL}images/hero-implant.png`}
                alt="Prime Hip Titanium THR Implant"
                className="w-full h-auto object-contain"
                style={{ maxHeight: "520px" }}
              />
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#00B5A3]/60"
        >
          <ChevronDown className="w-7 h-7" />
        </motion.div>
      </section>

      {/* Stats Strip — count-up on scroll */}
      <section className="border-y border-border bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-border">
            {[
              { icon: ShieldCheck, countTo: 98, suffix: "%", label: "Success Rate" },
              { icon: Stethoscope, countTo: 200, suffix: "+", label: "Surgeries Done" },
              { icon: Award, countTo: 100, suffix: "%", label: "Made in India" },
              { icon: Microscope, label: "ISO Grade", isText: true, text: "ISO" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex flex-col items-center justify-center text-center px-4 py-4"
              >
                <item.icon className="w-8 h-8 text-[#00B5A3] mb-4" />
                <h3 className="text-4xl font-display font-extrabold mb-1 text-foreground">
                  {item.isText ? item.text : <CountUp to={item.countTo!} suffix={item.suffix} />}
                </h3>
                <p className="text-sm text-muted-foreground font-medium">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Audience Cards */}
      <section className="py-28 bg-gradient-to-b from-gray-50/80 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4 tracking-tight">
              Built for Everyone
            </h2>
            <p className="text-muted-foreground text-lg">
              Whether you're performing the surgery, running the clinic, or caring for your dog — Prime Hip delivers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "For Surgeons",
                desc: "Precision instruments, comprehensive surgical training, and dedicated clinical support — everything you need for perfect outcomes.",
                link: "/product",
                linkLabel: "Explore the implant",
                img: "dr-kunal.png",
              },
              {
                title: "For Clinics",
                desc: "Elevate your practice with India's premium domestic implant. Reduce import lead times, cut costs, and improve patient throughput.",
                link: "/contact",
                linkLabel: "Become a certified centre",
                img: "clinic-surgery.png",
              },
              {
                title: "For Pet Owners",
                desc: "Give your best friend their mobility back. Understand the procedure, recovery, and find a certified Prime Hip surgeon near you.",
                link: "/for-pet-owners",
                linkLabel: "Learn about THR",
                img: "happy-dog.png",
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.15, duration: 0.55 }}
                whileHover={{ y: -6 }}
                className="group bg-white rounded-3xl overflow-hidden border-2 border-border hover:border-[#00B5A3]/60 shadow-lg shadow-black/5 hover:shadow-2xl hover:shadow-[#00B5A3]/15 transition-all duration-300 cursor-pointer"
              >
                <div className="h-56 overflow-hidden relative">
                  <img
                    src={`${import.meta.env.BASE_URL}images/${card.img}`}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-600"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-extrabold font-display mb-3 group-hover:text-[#00B5A3] transition-colors duration-200">
                    {card.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-7 leading-relaxed">{card.desc}</p>
                  <Link
                    href={card.link}
                    className="text-[#00B5A3] font-bold text-sm inline-flex items-center gap-1.5 group-hover:gap-3 transition-all duration-200"
                  >
                    {card.linkLabel} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-28 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-teal-50/60 -z-10 rounded-l-[100px]" />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 right-20 w-96 h-96 rounded-full bg-[#00B5A3]/20 blur-3xl -z-10"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="flex justify-center gap-1 text-yellow-400 mb-8">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="fill-current w-7 h-7" />
              ))}
            </div>
            <blockquote className="text-2xl md:text-3xl font-medium leading-relaxed mb-10 text-foreground">
              "Prime Hip implants have transformed our orthopaedic department. The precision fit and domestic availability mean we operate faster with outstanding success rates."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gray-200 overflow-hidden border-2 border-[#00B5A3]/30">
                <img
                  src={`${import.meta.env.BASE_URL}images/dr-kunal.png`}
                  alt="Dr. Sharma"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <div className="font-bold text-lg">Dr. Priya Menon</div>
                <div className="text-sm text-muted-foreground">Certified Prime Hip Surgeon, Bangalore</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-20 bg-gradient-to-r from-[#00B5A3] to-[#007d72] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(white_1px,transparent_1px)] [background-size:20px_20px]" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto px-4 text-center text-white"
        >
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-5">
            Ready to transform outcomes?
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Join India's growing network of Prime Hip certified surgeons and clinics. Book a demo to see the implant system firsthand.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 rounded-xl font-bold text-base bg-white text-[#00B5A3] shadow-xl hover:shadow-2xl hover:-translate-y-1 active:translate-y-0 transition-all duration-200"
          >
            Book a Demo <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
