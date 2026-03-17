import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const LOGO_LIGHT = "/images/logo-light.png";

export default function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/product", label: "Product & Tech" },
    { href: "/clinical-cases", label: "Clinical Cases" },
    { href: "/for-pet-owners", label: "Pet Owners" },
    { href: "/find-a-surgeon", label: "Find Surgeon" },
    { href: "/about", label: "About Us" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/90 backdrop-blur-xl border-b border-border/60 shadow-sm py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          {!logoError ? (
            <img
              src={`${import.meta.env.BASE_URL}${LOGO_LIGHT.replace(/^\//, "")}`}
              alt="Prime Hip Logo"
              className="h-9 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
              onError={() => setLogoError(true)}
            />
          ) : (
            <span className="font-display font-extrabold text-2xl tracking-tight text-foreground group-hover:text-[#00B5A3] transition-colors">
              Prime<span className="text-[#00B5A3]">Hip</span>
            </span>
          )}
        </Link>

        {/* Desktop Nav — always full horizontal, no hamburger on lg+ */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-semibold transition-colors hover:text-[#00B5A3] relative group",
                location === link.href ? "text-[#00B5A3]" : "text-muted-foreground"
              )}
            >
              {link.label}
              <span
                className={cn(
                  "absolute -bottom-1 left-0 h-0.5 bg-[#00B5A3] transition-all duration-200",
                  location === link.href ? "w-full" : "w-0 group-hover:w-full"
                )}
              />
            </Link>
          ))}
          <Link
            href="/contact"
            className="ml-2 px-6 py-2.5 rounded-full font-bold text-sm bg-[#00B5A3] text-white shadow-lg shadow-[#00B5A3]/25 hover:shadow-xl hover:shadow-[#00B5A3]/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            Book a Demo
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-border"
          >
            <nav className="flex flex-col p-4 gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "px-4 py-3 rounded-xl text-sm font-semibold transition-colors",
                    location === link.href
                      ? "bg-[#00B5A3]/10 text-[#00B5A3]"
                      : "text-foreground hover:bg-gray-50"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 px-4 py-3 text-center rounded-xl font-bold bg-[#00B5A3] text-white shadow-md"
              >
                Book a Demo
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
