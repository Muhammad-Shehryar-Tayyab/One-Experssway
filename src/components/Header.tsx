import { useState, useEffect, MouseEvent } from "react";
import { Phone, Menu, X, ArrowUpRight } from "lucide-react";
import { CONTACT_INFO } from "../data";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Handle header background transition on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active link detection
      const sections = ["home", "about", "stores", "offices", "amenities", "reviews", "gallery", "visit", "faq", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home", id: "home" },
    { label: "About", href: "#about", id: "about" },
    { label: "Shops & Dining", href: "#stores", id: "stores" },
    { label: "Corporate", href: "#offices", id: "offices" },
    { label: "Amenities", href: "#amenities", id: "amenities" },
    { label: "Contact", href: "#contact", id: "contact" },
  ];

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // height of sticky header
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
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-[#121417]/95 backdrop-blur-md border-zinc-800/40 py-4 shadow-lg"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, "#home")}
          className="flex items-center space-x-2 group focus:outline-none"
          id="header-logo"
        >
          <span className="font-serif text-xl md:text-2xl font-semibold tracking-wide text-white group-hover:text-[#C5A880] transition-colors">
            ONE <span className="font-light italic text-[#C5A880]">Expressway</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8" id="desktop-nav">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-xs uppercase tracking-widest font-mono font-medium transition-all duration-300 hover:text-[#C5A880] relative py-1 ${
                  isActive ? "text-[#C5A880]" : "text-zinc-300"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#C5A880]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center space-x-6" id="desktop-actions">
          {/* Clickable phone number (desktop only) */}
          <a
            href={`tel:${CONTACT_INFO.phone}`}
            className="hidden xl:flex items-center space-x-2 text-xs font-mono tracking-wider text-zinc-300 hover:text-[#C5A880] transition-colors focus:outline-none"
            id="header-phone-link"
          >
            <Phone size={14} className="text-[#C5A880]" />
            <span>{CONTACT_INFO.phoneFormatted}</span>
          </a>

          {/* Get Directions button - always visible */}
          <a
            href={CONTACT_INFO.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-[#C5A880] hover:bg-[#b4956c] text-[#121417] text-xs font-mono uppercase tracking-widest font-bold px-5 py-2.5 rounded-sm transition-all duration-300 shadow-sm shadow-[#C5A880]/10 hover:shadow-[#C5A880]/20"
            id="header-directions-btn"
          >
            <span>Get Directions</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Mobile Hamburger toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-zinc-100 hover:text-[#C5A880] p-1.5 focus:outline-none transition-colors"
          aria-label="Toggle navigation menu"
          id="mobile-menu-toggle"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      <div
        className={`fixed inset-0 top-[72px] bg-[#121417] z-40 transition-all duration-500 lg:hidden border-t border-zinc-800/40 flex flex-col justify-between px-8 py-12 ${
          isMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
        }`}
        id="mobile-drawer"
      >
        <div className="flex flex-col space-y-6">
          <p className="text-[10px] uppercase tracking-widest font-mono text-zinc-500 border-b border-zinc-800/60 pb-2">
            Navigation
          </p>
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`text-lg font-serif tracking-wide transition-colors py-1 ${
                    isActive ? "text-[#C5A880] font-medium" : "text-zinc-200"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col space-y-6 pt-8 border-t border-zinc-800/60">
          <div className="flex flex-col space-y-2">
            <span className="text-[10px] uppercase tracking-widest font-mono text-zinc-500">
              Assistance & Leasing
            </span>
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className="flex items-center space-x-3 text-lg font-serif text-white hover:text-[#C5A880] transition-colors"
              id="mobile-phone-link"
            >
              <div className="p-2 bg-zinc-800/40 rounded-full text-[#C5A880]">
                <Phone size={16} />
              </div>
              <span>{CONTACT_INFO.phoneFormatted}</span>
            </a>
          </div>

          <a
            href={CONTACT_INFO.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-2 bg-[#C5A880] text-[#121417] text-xs font-mono uppercase tracking-widest font-bold py-4 rounded-sm transition-all duration-300"
            id="mobile-directions-btn"
          >
            <span>Get Directions</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </header>
  );
}
