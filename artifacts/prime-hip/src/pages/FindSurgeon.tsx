import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Award } from "lucide-react";
import { Link } from "wouter";

const SURGEONS = [
  {
    name: "Dr. Kunal Sharma",
    clinic: "Advanced Vet Ortho Center",
    city: "Mumbai, MH",
    cert: "Master Surgeon & Inventor",
    phone: "+91 98765 43210",
    email: "dr.kunal@primehip.in"
  },
  {
    name: "Dr. Aditi Desai",
    clinic: "Paws & Claws Specialty Hospital",
    city: "Delhi, MH",
    cert: "Certified Provider",
    phone: "+91 98765 43211",
    email: "dr.aditi@example.com"
  },
  {
    name: "Dr. Rohan Gupta",
    clinic: "Bangalore Animal Referral",
    city: "Bangalore, KA",
    cert: "Certified Provider",
    phone: "+91 98765 43212",
    email: "dr.rohan@example.com"
  },
  {
    name: "Dr. Sarah Thomas",
    clinic: "Chennai Vet Surgical",
    city: "Chennai, TN",
    cert: "Certified Provider",
    phone: "+91 98765 43213",
    email: "dr.sarah@example.com"
  }
];

export default function FindSurgeon() {
  return (
    <main className="w-full pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Find a <span className="text-primary">Certified Surgeon</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Our network of rigorously trained veterinary orthopedic surgeons across India are ready to help your pet.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SURGEONS.map((surgeon, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl border border-border p-6 shadow-sm hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-display font-bold text-xl">{surgeon.name}</h3>
                  <p className="text-sm font-medium text-foreground mt-1">{surgeon.clinic}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-primary flex-shrink-0">
                  <Award className="w-5 h-5" />
                </div>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" /> {surgeon.city}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4 text-primary" /> {surgeon.phone}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="w-4 h-4 text-primary" /> {surgeon.email}
                </div>
              </div>
              
              <div className="pt-4 border-t border-border flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-wider text-primary bg-teal-50 px-2 py-1 rounded">
                  {surgeon.cert}
                </span>
                <Link 
                  href="/contact" 
                  className="text-sm font-semibold hover:text-primary transition-colors"
                >
                  Contact
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center bg-gray-50 border border-border rounded-2xl p-8">
          <h3 className="font-display font-bold text-xl mb-2">Are you a veterinary surgeon?</h3>
          <p className="text-muted-foreground mb-6">Join our network and offer the Prime Hip system at your clinic.</p>
          <Link 
            href="/contact"
            className="inline-block px-6 py-3 bg-foreground text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
          >
            Become a Provider
          </Link>
        </div>
      </div>
    </main>
  );
}
