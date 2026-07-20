import { Car, Sparkles, Fuel, ShieldCheck } from "lucide-react";
import { AMENITIES } from "../data";
import { motion } from "motion/react";

export default function Amenities() {
  // Map our dynamic icon names to actual Lucide component instances safely
  const getAmenityIcon = (iconName: string, isHovered?: boolean) => {
    const colorClass = isHovered ? "text-zinc-950" : "text-[#C5A880]";
    switch (iconName) {
      case "ParkingSquare":
        return <Car className={`w-6 h-6 ${colorClass} transition-colors duration-300`} />;
      case "Sparkles":
        return <Sparkles className={`w-6 h-6 ${colorClass} transition-colors duration-300`} />;
      case "Fuel":
        return <Fuel className={`w-6 h-6 ${colorClass} transition-colors duration-300`} />;
      case "ShieldCheck":
        return <ShieldCheck className={`w-6 h-6 ${colorClass} transition-colors duration-300`} />;
      default:
        return <Sparkles className={`w-6 h-6 ${colorClass} transition-colors duration-300`} />;
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  return (
    <section
      id="amenities"
      className="bg-[#FBFBFA] text-[#121417] py-24 md:py-32 border-b border-stone-200/60 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Title */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 md:mb-24"
          id="amenities-title"
        >
          <span className="text-[11px] uppercase tracking-[0.25em] font-mono text-[#C5A880] mb-3 font-semibold">
            Infrastructure & Comfort
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light text-[#121417] leading-tight">
            Premium Amenities for <br />
            <span className="italic font-normal text-[#C5A880]">a Seamless Visit</span>
          </h2>
          <div className="w-12 h-[1px] bg-stone-300 my-6" />
          <p className="text-sm text-stone-500 font-light leading-relaxed">
            Every element of ONE Expressway is configured to reflect prestige. We maintain exemplary standards 
            of layout structure, physical security, and operational sanitation to elevate your visiting experience.
          </p>
        </motion.div>

        {/* Bento Grid / Modular Feature Cards (4 Columns / Blocks) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          id="amenities-grid"
        >
          {AMENITIES.map((amenity) => (
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60, damping: 14 } }
              }}
              whileHover={{ y: -6, borderColor: "rgba(197, 168, 128, 0.4)" }}
              key={amenity.title}
              className="bg-white border border-stone-200/80 p-8 rounded-sm transition-all duration-300 flex flex-col justify-between group cursor-pointer"
              id={`amenity-card-${amenity.title.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <div>
                {/* Styled icon container */}
                <div className="w-12 h-12 bg-[#C5A880]/10 rounded-sm border border-[#C5A880]/10 flex items-center justify-center mb-6 group-hover:bg-[#C5A880] group-hover:border-[#C5A880] transition-all duration-300">
                  <div className="group-hover:scale-110 transition-transform duration-300">
                    {/* Render with dynamic color state */}
                    {getAmenityIcon(amenity.iconName)}
                  </div>
                </div>

                <h3 className="text-base font-serif text-[#121417] font-medium mb-3 tracking-wide">
                  {amenity.title}
                </h3>
                
                <p className="text-xs text-stone-500 leading-relaxed font-light">
                  {amenity.description}
                </p>
              </div>

              {/* Minimalist index mark */}
              <div className="mt-8 pt-4 border-t border-stone-100 flex items-center justify-between text-[10px] font-mono text-stone-400">
                <span>Verified Facility</span>
                <span className="text-[#C5A880]">01 Expressway</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Subtle, honest note on parking challenge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 bg-stone-100/50 border border-stone-200/50 p-6 rounded-sm max-w-4xl mx-auto"
          id="parking-challenge-note"
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-3 sm:space-y-0 sm:space-x-4">
            <div className="bg-[#C5A880]/10 border border-[#C5A880]/20 px-2.5 py-1 rounded text-[10px] font-mono text-[#C5A880] uppercase tracking-wider font-bold h-fit">
              Pro-Tip
            </div>
            <p className="text-xs text-stone-500 leading-relaxed text-center sm:text-left font-light">
              <span className="font-semibold text-stone-700">Planning your grocery run?</span> Basement levels B1 and B2 offer secure, modern parking space. Please note that parking is highly active on weekends and during the first week of each calendar month. We suggest visiting on weekdays or mid-mornings for the smoothest possible experience.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
