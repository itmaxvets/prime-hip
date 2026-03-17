import { useState } from "react";
import { Link } from "wouter";
import { Instagram, Linkedin, Twitter } from "lucide-react";

const LOGO_DARK = "/images/logo-dark.png";

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-[#0A0A0A] text-white py-20 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-14">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 group cursor-pointer w-fit mb-6">
              {!logoError ? (
                <img
                  src={`${import.meta.env.BASE_URL}${LOGO_DARK.replace(/^\//, "")}`}
                  alt="Prime Hip Logo"
                  className="h-10 w-auto object-contain"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span className="font-display font-extrabold text-2xl tracking-tight text-white">
                  Prime<span className="text-[#00B5A3]">Hip</span>
                </span>
              )}
            </Link>
            <p className="text-gray-400 max-w-md text-sm leading-relaxed mb-3">
              India's first premium, medical-grade canine Total Hip Replacement (THR) implant system.
              Designed for precision, engineered for life.
            </p>
            <p className="text-[#00B5A3] font-semibold text-sm mb-7">🇮🇳 Proudly Made in India</p>
            <div className="flex gap-3">
              {[Instagram, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/8 flex items-center justify-center hover:bg-[#00B5A3] transition-colors text-white border border-white/10"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-base mb-6 text-white tracking-wide uppercase text-xs text-gray-400">
              Explore
            </h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              {[
                { href: "/product", label: "Product & Tech" },
                { href: "/clinical-cases", label: "Clinical Cases" },
                { href: "/for-pet-owners", label: "For Pet Owners" },
                { href: "/find-a-surgeon", label: "Find a Surgeon" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-[#00B5A3] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-base mb-6 text-white tracking-wide uppercase text-xs text-gray-400">
              Company
            </h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              {[
                { href: "/about", label: "About Dr. Kunal" },
                { href: "/contact", label: "Contact Us" },
                { href: "#", label: "Privacy Policy" },
                { href: "#", label: "Terms of Service" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-[#00B5A3] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">© {new Date().getFullYear()} Prime Hip. All rights reserved.</p>
          <p className="font-display font-semibold text-gray-400 tracking-widest text-xs uppercase">
            Precision · Pride · <span className="text-[#00B5A3]">India</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
