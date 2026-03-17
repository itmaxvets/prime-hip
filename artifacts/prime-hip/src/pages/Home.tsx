import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ShieldCheck, Microscope, Stethoscope, Award, Star } from "lucide-react";

export default function Home() {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden bg-gradient-to-b from-teal-50/50 to-white">
        <div className="absolute inset-0 z-0 opacity-[0.03] bg-[radial-gradient(var(--primary)_1px,transparent_1px)] [background-size:24px_24px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-100/50 text-teal-700 font-medium text-xs mb-6 border border-teal-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
              </span>
              India's First Medical-Grade Canine THR
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-display font-bold leading-[1.1] tracking-tight mb-6">
              Precision Engineered for <span className="text-gradient">Active Lives.</span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Prime Hip provides world-class, titanium total hip replacement implants designed specifically for canine biomechanics. Restoring mobility and joy, proudly manufactured in India.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 rounded-xl font-semibold bg-primary text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2"
              >
                For Surgeons <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/for-pet-owners"
                className="px-8 py-4 rounded-xl font-semibold bg-white text-foreground border-2 border-border shadow-sm hover:border-primary/30 hover:bg-gray-50 transition-all duration-200"
              >
                For Pet Owners
              </Link>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent blur-3xl rounded-full -z-10 transform translate-y-10"></div>
            <img 
              src={`${import.meta.env.BASE_URL}images/hero-implant.png`} 
              alt="Prime Hip Titanium Implant Render" 
              className="w-full h-auto object-contain drop-shadow-2xl rounded-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-y border-border bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-border">
            {[
              { icon: ShieldCheck, stat: "98%", label: "Success Rate" },
              { icon: Award, stat: "100%", label: "Made in India" },
              { icon: Stethoscope, stat: "200+", label: "Successful Surgeries" },
              { icon: Microscope, stat: "ISO", label: "Certified Grade" },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center justify-center text-center px-4"
              >
                <item.icon className="w-8 h-8 text-primary mb-3" />
                <h3 className="text-3xl font-display font-bold mb-1">{item.stat}</h3>
                <p className="text-sm text-muted-foreground font-medium">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Audience Paths */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Tailored Solutions for Everyone</h2>
            <p className="text-muted-foreground">Whether you're performing the surgery, managing the clinic, or caring for your pet, Prime Hip delivers excellence.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "For Surgeons",
                desc: "Precision instruments, comprehensive training, and dedicated support for perfect surgical outcomes.",
                link: "/product",
                img: "dr-kunal.png"
              },
              {
                title: "For Clinics",
                desc: "Elevate your practice's offerings with a cost-effective, premium domestic implant supply chain.",
                link: "/contact",
                img: "clinic-surgery.png"
              },
              {
                title: "For Pet Owners",
                desc: "Give your best friend their mobility back. Learn about the procedure and find certified surgeons.",
                link: "/for-pet-owners",
                img: "happy-dog.png"
              }
            ].map((path, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white rounded-2xl overflow-hidden border border-border shadow-lg shadow-black/5 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={`${import.meta.env.BASE_URL}images/${path.img}`} 
                    alt={path.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold font-display mb-2">{path.title}</h3>
                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{path.desc}</p>
                  <Link 
                    href={path.link}
                    className="text-primary font-semibold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                  >
                    Learn more <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-teal-50/50 -z-10 rounded-l-[100px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center gap-1 text-yellow-400 mb-6">
              {[1,2,3,4,5].map(i => <Star key={i} className="fill-current w-6 h-6" />)}
            </div>
            <blockquote className="text-2xl md:text-3xl font-medium leading-relaxed mb-8">
              "Prime Hip implants have revolutionized our orthopedic department. The precision matching and domestic availability mean we can operate faster with incredible success rates."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                <img src={`${import.meta.env.BASE_URL}images/dr-kunal.png`} alt="Surgeon" className="w-full h-full object-cover" />
              </div>
              <div className="text-left">
                <div className="font-bold">Dr. Sharma's Clinic</div>
                <div className="text-sm text-muted-foreground">Certified Prime Hip Center</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
