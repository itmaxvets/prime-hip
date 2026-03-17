import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react";

export default function ClinicalCases() {
  const cases = [
    {
      breed: "German Shepherd",
      age: "4 Years",
      condition: "Severe Bilateral Dysplasia",
      outcome: "Full mobility restored at 6 weeks post-op.",
      image: "happy-dog.png"
    },
    {
      breed: "Golden Retriever",
      age: "2 Years",
      condition: "Coxofemoral Luxation",
      outcome: "Running without limp at 8 weeks post-op.",
      image: "happy-dog.png"
    },
    {
      breed: "Labrador",
      age: "6 Years",
      condition: "Severe Osteoarthritis",
      outcome: "Pain-free walking at 4 weeks post-op.",
      image: "happy-dog.png"
    },
    {
      breed: "Rottweiler",
      age: "3 Years",
      condition: "Dysplasia + Subluxation",
      outcome: "Excellent range of motion at 10 weeks.",
      image: "happy-dog.png"
    }
  ];

  return (
    <main className="w-full pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Clinical <span className="text-primary">Outcomes</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Real stories of restored mobility and pain-free living. Our network of surgeons achieves an outstanding 98% success rate.
          </p>
        </div>

        {/* Video Highlight */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative w-full aspect-video rounded-3xl overflow-hidden bg-gray-900 group cursor-pointer mb-24 shadow-2xl"
        >
          {/* using Unsplash for a generic vet video placeholder */}
          {/* generic vet clinic environment */}
          <img 
            src="https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&q=80&w=1920&h=1080" 
            alt="Video Thumbnail" 
            className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-primary/90 text-white rounded-full flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
              <PlayCircle className="w-10 h-10" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 p-8">
            <div className="inline-block px-3 py-1 bg-primary text-white text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
              Surgeon Spotlight
            </div>
            <h3 className="text-3xl font-display font-bold text-white">Dr. Kunal's 100th Prime Hip Surgery</h3>
          </div>
        </motion.div>

        {/* Grid */}
        <h2 className="text-3xl font-display font-bold mb-10 border-b pb-4">Recent Patient Outcomes</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {cases.map((c, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col sm:flex-row bg-white rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-full sm:w-2/5 h-48 sm:h-auto bg-gray-100">
                <img src={`${import.meta.env.BASE_URL}images/${c.image}`} alt={c.breed} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-center">
                <div className="text-xs font-bold text-primary mb-2 uppercase tracking-wide">{c.breed} • {c.age}</div>
                <h4 className="text-lg font-bold mb-2">{c.condition}</h4>
                <p className="text-sm text-muted-foreground">{c.outcome}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
