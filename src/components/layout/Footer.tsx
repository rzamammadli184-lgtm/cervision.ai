import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer({ dict }: { dict: any }) {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: dict.sections?.company || "Company",
      links: [
        { name: "About Us", href: "/about" },
        { name: "Careers", href: "/careers" },
        { name: "Partners", href: "/partners" },
        { name: "Contact", href: "/contact" },
      ],
    },
    {
      title: dict.sections?.ecosystem || "Ecosystem",
      links: [
        { name: "Services", href: "/services" },
        { name: "Portfolio", href: "/projects" },
        { name: "Cervision Labs", href: "/labs" },
        { name: "Community", href: "/community" },
      ],
    },
    {
      title: dict.sections?.resources || "Resources",
      links: [
        { name: "Blog & Insights", href: "/blog" },
        { name: "Case Studies", href: "/projects" },
        { name: "Open Source", href: "/labs" },
      ],
    },
  ];

  const socialLinks = [
    { name: "LinkedIn", href: "#" },
    { name: "Twitter / X", href: "#" },
    { name: "Instagram", href: "#" },
    { name: "GitHub", href: "#" },
  ];

  return (
    <footer className="border-t border-border bg-bg-secondary">
      {/* CTA Band */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="glass-panel rounded-2xl sm:rounded-3xl p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-brand/10 blur-[100px] rounded-full pointer-events-none" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 relative">
            {dict.cta_title || "Ready to build the future?"}
          </h2>
          <p className="text-text-secondary text-base sm:text-lg mb-6 sm:mb-8 max-w-xl mx-auto relative">
            {dict.cta_desc || "Let's discuss how Cervision can accelerate your innovation journey."}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-brand text-black font-bold text-sm sm:text-base hover:bg-brand-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,176,32,0.3)] relative"
          >
            {dict.cta_btn || "Start a Conversation"}
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 mb-12 sm:mb-16">
          {/* Brand Col */}
          <div className="col-span-2 sm:col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 sm:mb-6">
              <img src="/logo.svg" alt="Cervision Logo" className="h-7 w-7 sm:h-8 sm:w-8" />
              <span className="font-bold text-base sm:text-lg text-text-primary">
                Cervision<span className="text-brand">.az</span>
              </span>
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed mb-6 max-w-xs">
              {dict.desc || "Azerbaijan's leading Innovation Ecosystem, AI Studio, and Venture Builder."}
            </p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-xs text-text-muted hover:text-brand border border-border rounded-full px-3 py-1.5 transition-colors hover:border-brand/30"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Link Cols */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-semibold mb-4 sm:mb-5 text-sm uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="space-y-2.5 sm:space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-text-secondary text-sm hover:text-brand transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-xs sm:text-sm">
            &copy; {currentYear} Cervision.az. {dict.rights || "All rights reserved."}
          </p>
          <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm">
            <a href="#" className="text-text-muted hover:text-white transition-colors">{dict.privacy || "Privacy"}</a>
            <a href="#" className="text-text-muted hover:text-white transition-colors">{dict.terms || "Terms"}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
