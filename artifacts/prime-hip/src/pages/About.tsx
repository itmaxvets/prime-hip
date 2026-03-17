import { motion } from "framer-motion";

export default function About() {
  return (
    <main className="w-full pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
              The Visionary Behind <span className="text-primary">Prime Hip</span>
            </h1>
            <h2 className="text-2xl font-medium text-foreground mb-6">Dr. Kunal Sharma</h2>
            <div className="prose prose-lg text-muted-foreground">
              <p>
                As a leading veterinary orthopedic surgeon in India, Dr. Kunal Sharma faced a recurring problem: world-class canine hip implants were exclusively imported, driving costs prohibitively high and delaying crucial surgeries due to supply chain issues.
              </p>
              <p>
                Driven by a mission to democratize advanced veterinary orthopedics, Dr. Sharma spent years collaborating with medical engineers to design, test, and manufacture India's first indigenous medical-grade Total Hip Replacement implant—Prime Hip.
              </p>
              <p>
                Today, Prime Hip not only matches international quality standards but is specifically tailored to the biomechanics and breed profiles common in the Indian subcontinent.
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl overflow-hidden shadow-2xl relative"
          >
            <img 
              src={`${import.meta.env.BASE_URL}images/dr-kunal.png`} 
              alt="Dr. Kunal Sharma" 
              className="w-full h-auto object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
              <div className="text-white font-display font-bold text-xl">Dr. Kunal Sharma, DVM, MS, Dipl. ACVS</div>
              <div className="text-white/80 text-sm">Inventor & Chief Medical Officer</div>
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-center mb-12">The Prime Hip Journey</h2>
          
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
            
            {[
              { year: "2018", title: "The Concept", text: "Initial blueprints drafted. Recognizing the critical need for a domestic implant." },
              { year: "2020", title: "R&D and Prototyping", text: "Partnered with top medical manufacturing facilities to machine the first Ti-6Al-4V prototypes." },
              { year: "2022", title: "First Clinical Success", text: "Successfully performed the first Prime Hip surgery, restoring full mobility to a 5-year-old Labrador." },
              { year: "2024", title: "National Rollout", text: "Prime Hip becomes available to certified clinics nationwide, transforming veterinary orthopedics in India." }
            ].map((step, i) => (
              <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-primary text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-2xl border border-border shadow-sm">
                  <div className="text-primary font-bold text-sm mb-1">{step.year}</div>
                  <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.text}</p>
                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </main>
  );
}
