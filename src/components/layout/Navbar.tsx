"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { i18n, Locale } from "@/i18n";

export function Navbar({ dict, locale }: { dict: any; locale: Locale }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: dict.services || "Services", href: `/${locale}/services` },
    { name: dict.projects || "Projects", href: `/${locale}/projects` },
    { name: dict.labs || "Labs", href: `/${locale}/labs` },
    { name: dict.community || "Community", href: `/${locale}/community` },
    { name: dict.blog || "Blog", href: `/${locale}/blog` },
    { name: dict.about || "About", href: `/${locale}/about` },
  ];

  const switchLanguage = (newLocale: string) => {
    if (!pathname) return;
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/"));
    setLangDropdownOpen(false);
  };

  const LangSwitcher = () => (
    <div className="relative">
      <button
        onClick={() => setLangDropdownOpen(!langDropdownOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-white/10 transition-colors border border-white/5"
      >
        <Globe className="w-4 h-4 text-text-secondary" />
        <span className="text-sm font-medium uppercase">{locale}</span>
      </button>
      <AnimatePresence>
        {langDropdownOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full right-0 mt-2 w-32 bg-bg-secondary border border-border rounded-xl shadow-2xl overflow-hidden z-50 p-1"
          >
            {i18n.locales.map((l) => (
              <button
                key={l}
                onClick={() => switchLanguage(l)}
                className={cn(
                  "w-full text-left px-4 py-2 text-sm rounded-lg transition-colors",
                  l === locale ? "bg-brand/10 text-brand font-bold" : "text-text-secondary hover:bg-white/5 hover:text-white"
                )}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <nav
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-bg-primary/70 backdrop-blur-2xl border-b border-border py-3 sm:py-4"
          : "bg-transparent py-4 sm:py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-2 sm:gap-3 group z-50 relative">
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 flex-shrink-0">
              <img
                src="/logo.svg"
                alt="Cervision Logo"
                className="w-full h-full transition-transform duration-300 group-hover:rotate-[20deg] group-hover:scale-110"
              />
            </div>
            <span className="font-bold text-lg sm:text-xl tracking-tight text-text-primary">
              Cervision<span className="text-brand">.az</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="px-3 xl:px-4 py-2 text-sm font-medium text-text-secondary hover:text-white transition-colors rounded-lg hover:bg-white/5"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Right */}
          <div className="hidden lg:flex items-center gap-3 relative">
            <LangSwitcher />
            <Link
              href={`/${locale}/careers`}
              className="text-sm font-medium text-text-secondary hover:text-white transition-colors px-3 py-2"
            >
              {dict.careers || "Careers"}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="px-5 py-2.5 rounded-full bg-brand text-black text-sm font-semibold hover:bg-brand-light transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,176,32,0.3)]"
            >
              {dict.contact || "Let's Talk"}
            </Link>
          </div>

          {/* Mobile menu button & Lang */}
          <div className="lg:hidden flex items-center gap-4 z-50 relative">
            <LangSwitcher />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-text-primary p-2"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {mobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={24} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-bg-primary/98 backdrop-blur-2xl z-40 lg:hidden flex flex-col justify-center items-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="flex flex-col items-center gap-6 sm:gap-8"
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className="text-2xl sm:text-3xl font-bold text-text-primary hover:text-brand transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-4 sm:mt-8 flex flex-col gap-3 w-64"
              >
                <Link
                  href={`/${locale}/careers`}
                  className="text-center py-3 text-text-secondary font-medium hover:text-white transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {dict.careers || "Careers"}
                </Link>
                <Link
                  href={`/${locale}/contact`}
                  className="text-center px-8 py-4 rounded-full bg-brand text-black font-bold text-lg hover:bg-brand-light transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {dict.contact || "Let's Talk"}
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
