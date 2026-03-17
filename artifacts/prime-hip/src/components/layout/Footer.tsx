import { Link } from "wouter";
import { Activity, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-16 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 group cursor-pointer w-fit mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/30">
                <Activity className="w-6 h-6" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-white">
                Prime<span className="text-primary">Hip</span>
              </span>
            </Link>
            <p className="text-gray-400 max-w-md text-sm leading-relaxed mb-6">
              India's first premium, medical-grade canine Total Hip Replacement (THR) implant system. Designed for precision, engineered for life.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Explore</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link href="/product" className="hover:text-primary transition-colors">Product & Tech</Link></li>
              <li><Link href="/clinical-cases" className="hover:text-primary transition-colors">Clinical Cases</Link></li>
              <li><Link href="/for-pet-owners" className="hover:text-primary transition-colors">For Pet Owners</Link></li>
              <li><Link href="/find-a-surgeon" className="hover:text-primary transition-colors">Find a Surgeon</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Company</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Dr. Kunal</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Prime Hip. All rights reserved.</p>
          <p className="font-display font-medium text-gray-300 tracking-wide">
            Precision. Pride. <span className="text-primary">India.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
