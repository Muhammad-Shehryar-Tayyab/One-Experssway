import { Phone, MapPin, ArrowUpRight } from "lucide-react";
import { CONTACT_INFO } from "../data";
import { motion } from "motion/react";

export default function Contact() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#121417] text-white py-20 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Distinct Luxury Accent CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-gradient-to-br from-[#C5A880] via-[#B89A72] to-[#A0825B] text-[#121417] rounded-sm p-8 md:p-16 flex flex-col lg:flex-row justify-between items-center gap-12 shadow-2xl shadow-amber-950/20 relative overflow-hidden group"
          id="cta-accent-banner"
        >
          {/* Decorative geometric shine inside the banner */}
          <div className="absolute inset-0 opacity-[0.08] pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.8),transparent_50%)]" />
          <div className="absolute -bottom-1/3 -left-1/4 w-2/3 h-2/3 bg-white/5 rounded-full blur-3xl pointer-events-none" />

          {/* Banner Left Content */}
          <div className="max-w-xl text-center lg:text-left relative z-10" id="cta-banner-text">
            <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-amber-950 font-bold block mb-4">
              Visit or Contact Us Today
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif text-amber-950 leading-tight mb-4 font-light">
              Experience the Distinction of <br />
              <span className="italic font-normal">ONE Expressway</span>
            </h3>
            <p className="text-sm text-amber-950/80 leading-relaxed font-light">
              Whether you are planning your Eid grocery run at Imtiaz Mega Store, stopping by the food court for dinner, 
              or seeking high-performance office space for lease, our concierge team is on-site to assist.
            </p>
          </div>

          {/* Banner Right Actions */}
          <div
            className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto relative z-10"
            id="cta-banner-actions"
          >
            {/* Call Now Button */}
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={`tel:${CONTACT_INFO.phone}`}
              className="flex items-center justify-center space-x-3 bg-[#121417] hover:bg-[#1E2126] text-white text-xs font-mono uppercase tracking-widest font-bold px-8 py-5 rounded-sm transition-all duration-300 shadow-lg shadow-black/20 cursor-pointer"
              id="banner-phone-cta"
            >
              <Phone size={14} className="text-[#C5A880]" />
              <span>Call Concierge</span>
            </motion.a>

            {/* Directions Button */}
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={CONTACT_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-3 bg-white hover:bg-stone-50 text-[#121417] text-xs font-mono uppercase tracking-widest font-bold px-8 py-5 rounded-sm transition-all duration-300 cursor-pointer"
              id="banner-directions-cta"
            >
              <span>Get Directions</span>
              <ArrowUpRight size={14} />
            </motion.a>
          </div>
        </motion.div>

        {/* Informational Footer details repeated */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16 pt-12 border-t border-zinc-800/80"
          id="contact-details-row"
        >
          {/* Left: Repeated Full Address */}
          <motion.div
            variants={fadeInUp}
            className="flex space-x-4"
            id="repeated-address-block"
          >
            <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-sm text-[#C5A880] h-fit">
              <MapPin size={18} />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider font-mono text-zinc-300 font-bold mb-2">
                Our Physical Address
              </h4>
              <p className="text-sm text-zinc-400 font-light leading-relaxed">
                {CONTACT_INFO.address}
              </p>
            </div>
          </motion.div>

          {/* Right: Phone contact info */}
          <motion.div
            variants={fadeInUp}
            className="flex space-x-4"
            id="repeated-phone-block"
          >
            <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-sm text-[#C5A880] h-fit">
              <Phone size={18} />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider font-mono text-zinc-300 font-bold mb-2">
                Direct Inquiries & Assistance
              </h4>
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="text-lg font-serif text-white hover:text-[#C5A880] transition-colors block font-semibold"
                id="repeated-phone-link"
              >
                {CONTACT_INFO.phoneFormatted}
              </a>
              <span className="text-xs text-zinc-500 block mt-1 font-mono">
                Concierge desk active daily.
              </span>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
