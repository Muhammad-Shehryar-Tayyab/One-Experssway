import { MouseEvent } from "react";
import { ArrowUp, Phone, MapPin, ExternalLink } from "lucide-react";
import { CONTACT_INFO } from "../data";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const footerLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Shops & Dining", href: "#stores" },
    { label: "Corporate", href: "#offices" },
    { label: "Amenities", href: "#amenities" },
    { label: "Contact", href: "#contact" }
  ];

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer
      id="main-footer"
      className="bg-[#0B0D0F] text-zinc-400 py-16 md:py-24 border-t border-zinc-900"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top bar with logo and back-to-top */}
        <div className="flex flex-col sm:flex-row items-center justify-between pb-12 border-b border-zinc-900 mb-12" id="footer-top-row">
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "#home")}
            className="flex items-center space-x-2 mb-6 sm:mb-0 focus:outline-none"
            id="footer-logo"
          >
            <span className="font-serif text-xl md:text-2xl font-semibold tracking-wide text-white">
              ONE <span className="font-light italic text-[#C5A880]">Expressway</span>
            </span>
          </a>

          {/* Back to top button */}
          <button
            onClick={handleScrollToTop}
            className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-mono text-zinc-500 hover:text-[#C5A880] transition-colors focus:outline-none group"
            id="footer-back-to-top"
          >
            <span>Back to Top</span>
            <div className="p-1.5 bg-zinc-900 border border-zinc-800 rounded group-hover:border-[#C5A880]/30 transition-all">
              <ArrowUp size={12} className="transform group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </button>
        </div>

        {/* Middle grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12" id="footer-middle-grid">
          {/* Column 1: Directory Links (Nav links repeated) */}
          <div className="md:col-span-4 space-y-6" id="footer-nav-col">
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-mono text-zinc-500 font-bold">
              Directory Navigation
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-xs text-zinc-400 hover:text-white transition-colors duration-200 py-1"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Physical Address repeated */}
          <div className="md:col-span-5 space-y-6" id="footer-address-col">
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-mono text-zinc-500 font-bold">
              Plaza Coordinates
            </h4>
            <div className="flex items-start space-x-3">
              <MapPin size={16} className="text-[#C5A880] mt-0.5 shrink-0" />
              <p className="text-xs text-zinc-400 leading-relaxed">
                {CONTACT_INFO.address}
              </p>
            </div>
            
            {/* Direct Google Maps View */}
            <div className="pt-2">
              <a
                href={CONTACT_INFO.mapsProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-xs text-[#C5A880] hover:text-[#b4956c] transition-colors"
                id="footer-google-maps-link"
              >
                <span>View on Google Maps</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* Column 3: Contact Details repeated */}
          <div className="md:col-span-3 space-y-6" id="footer-contact-col">
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-mono text-zinc-500 font-bold">
              Concierge Contact
            </h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone size={16} className="text-[#C5A880] mt-0.5 shrink-0" />
                <div>
                  <a
                    href={`tel:${CONTACT_INFO.phone}`}
                    className="text-sm font-semibold text-white hover:text-[#C5A880] transition-colors block"
                    id="footer-phone-link"
                  >
                    {CONTACT_INFO.phoneFormatted}
                  </a>
                  <span className="text-[9px] text-zinc-500 block mt-1 uppercase font-mono">
                    Call line open daily
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright stamp */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-12 border-t border-zinc-900 mt-16 text-[10px] font-mono text-zinc-600" id="footer-bottom-row">
          <p id="footer-copyright">
            © 2026 ONE Expressway. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <span className="hover:text-zinc-500 transition-colors">Islamabad Expressway</span>
            <span className="text-[#C5A880]">•</span>
            <span className="hover:text-zinc-500 transition-colors">Gulberg Greens</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
