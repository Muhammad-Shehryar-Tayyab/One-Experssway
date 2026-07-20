import { Utensils } from "lucide-react";
import { DINING_BRANDS } from "../data";
import { motion } from "motion/react";
import diningImg from "../assets/images/dining_court_1784562326516.jpg";

export default function Dining() {
  // Let's create custom, premium monograms / graphic treatments for each brand
  const getBrandDesign = (name: string) => {
    switch (name) {
      case "McDonald's":
        return {
          monogram: "M",
          colorClass: "bg-amber-500/10 text-amber-500 border-amber-500/20",
          subtext: "Global Icon • Premium Quick Service"
        };
      case "Pizza Hut":
        return {
          monogram: "PH",
          colorClass: "bg-red-500/10 text-red-500 border-red-500/20",
          subtext: "Signature Pan Pizza • Italian Casual"
        };
      case "Subway":
        return {
          monogram: "S",
          colorClass: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
          subtext: "Fresh Subs & Salads • Custom Healthy"
        };
      default:
        return {
          monogram: "D",
          colorClass: "bg-[#C5A880]/10 text-[#C5A880] border-[#C5A880]/20",
          subtext: "Gourmet Dining"
        };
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
        staggerChildren: 0.15,
      }
    }
  };

  return (
    <section
      id="dining"
      className="bg-[#F6F5F2] text-[#121417] py-24 md:py-32 border-b border-stone-200/60 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16 md:mb-20"
          id="dining-header"
        >
          <div className="flex items-center space-x-2 mb-3">
            <Utensils size={14} className="text-[#C5A880]" />
            <span className="text-[11px] uppercase tracking-[0.25em] font-mono text-[#C5A880] font-semibold">
              Food Court & Dining
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light text-[#121417] leading-tight">
            Curated Dining <br />
            <span className="italic font-normal text-[#C5A880]">Selections</span>
          </h2>
          <div className="w-12 h-[1px] bg-stone-300 my-6" />
          <p className="text-sm text-stone-500 font-light leading-relaxed">
            Unwind in our pristine dining environment. Featuring internationally acclaimed food court brands, 
            it offers a clean, hospitable atmosphere for a shopping break, lunch meeting, or quick family treat.
          </p>
        </motion.div>

        {/* 3-Column Grid for Dining Brands */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
          id="dining-cards-grid"
        >
          {DINING_BRANDS.map((brand) => {
            const design = getBrandDesign(brand.name);
            return (
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60, damping: 14 } },
                  hover: { y: -8, transition: { duration: 0.3, ease: "easeInOut" } }
                }}
                whileHover="hover"
                key={brand.name}
                className="bg-[#FBFBFA] border border-stone-200/80 rounded-sm p-8 flex flex-col justify-between hover:shadow-xl hover:shadow-[#121417]/5 transition-all duration-300 group hover:border-[#C5A880]/30 cursor-pointer"
                id={`dining-card-${brand.name.toLowerCase().replace("'", "")}`}
              >
                <div>
                  {/* Monogram/Icon Treatment */}
                  <div className="flex justify-between items-start mb-8">
                    <div
                      className={`w-14 h-14 rounded-full border flex items-center justify-center font-serif text-xl font-bold tracking-wider ${design.colorClass}`}
                    >
                      {design.monogram}
                    </div>
                    <span className="text-[9px] uppercase tracking-widest font-mono text-stone-400 font-medium">
                      Level 1 Food Court
                    </span>
                  </div>

                  {/* Brand Content */}
                  <h3 className="text-xl font-serif text-stone-900 mb-3 font-normal tracking-wide group-hover:text-[#C5A880] transition-colors">
                    {brand.name}
                  </h3>
                  
                  <span className="text-[10px] uppercase tracking-wider font-mono text-stone-400 block mb-4">
                    {design.subtext}
                  </span>

                  <p className="text-xs text-stone-500 leading-relaxed font-light">
                    {brand.description}
                  </p>
                </div>

                {/* Card footer details */}
                <div className="mt-8 pt-4 border-t border-stone-100/80 flex items-center justify-between">
                  <span className="text-[9px] uppercase tracking-widest font-mono text-stone-400">
                    Hygienic prep
                  </span>
                  <span className="text-[9px] uppercase tracking-widest font-mono text-stone-400">
                    Family seating
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Cleanliness / Washroom Highlight Banner with Image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 bg-[#FBFBFA] border border-stone-200/80 rounded-sm overflow-hidden flex flex-col md:flex-row items-center shadow-md hover:border-[#C5A880]/30 transition-all duration-300"
          id="dining-amenity-callout"
        >
          <div className="w-full md:w-1/3 aspect-video md:aspect-[4/3] relative self-stretch overflow-hidden">
            <img
              src={diningImg}
              alt="Pristine upscale dining court seating"
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-full md:w-2/3 p-8 md:p-10 text-left">
            <span className="text-[10px] uppercase tracking-widest font-mono text-[#C5A880] font-bold block mb-2">
              Sanitation & Comfort Standards
            </span>
            <p className="text-sm text-stone-600 font-light leading-relaxed mb-4">
              Our contemporary food court is maintained to global hospitality standards with continuous sweeping, pristine tables, 
              and immaculate public washroom facilities to ensure maximum visitor comfort.
            </p>
            <div className="flex items-center space-x-6 text-[10px] uppercase tracking-wider font-mono text-stone-400">
              <span>• Spotless Common Seating</span>
              <span>• Dedicated Washrooms</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
