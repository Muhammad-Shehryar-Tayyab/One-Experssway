import { useState } from "react";
import { Compass, ShoppingBag, Landmark, Utensils, Laptop, Eye } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import retailImg from "../assets/images/imtiaz_mega_store_1784562302509.jpg";
import diningImg from "../assets/images/dining_court_1784562326516.jpg";
import corporateImg from "../assets/images/corporate_lobby_1784562348223.jpg";

export default function Gallery() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const galleryItems = [
    {
      id: "retail",
      title: "The Retail Promenade",
      subtitle: "Anchor & Specialty Markets",
      tag: "LEVEL B1 & G",
      description: "Sophisticated glass storefronts, sprawling floorplans, and modern retail pathways tailored for elite logistics.",
      icon: <ShoppingBag size={20} className="text-[#C5A880]" />,
      imageUrl: retailImg
    },
    {
      id: "dining",
      title: "The Dining Court",
      subtitle: "Gourmet Common Area",
      tag: "LEVEL 1",
      description: "Concentric seating circles, premium acoustics, and pristine hygienic food-prep hubs under global trademarks.",
      icon: <Utensils size={20} className="text-[#C5A880]" />,
      imageUrl: diningImg
    },
    {
      id: "corporate",
      title: "The Corporate Tower",
      subtitle: "Enterprise Suites & Offices",
      tag: "LEVELS 2 - 4",
      description: "Vertical glass facades, dual grids backup, strict access control, and seamless fiber connectivity for technical titans.",
      icon: <Laptop size={20} className="text-[#C5A880]" />,
      imageUrl: corporateImg
    }
  ];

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
        staggerChildren: 0.12,
      }
    }
  };

  return (
    <section
      id="gallery"
      className="bg-[#101214] text-white py-24 md:py-32 border-b border-zinc-950 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Title */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 md:mb-24"
          id="gallery-header"
        >
          <div className="max-w-xl">
            <div className="flex items-center space-x-2 mb-3">
              <Compass size={14} className="text-[#C5A880]" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-mono text-[#C5A880] font-semibold">
                Visual Showcase
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light text-white leading-tight">
              Architectural <br />
              <span className="italic font-normal text-[#C5A880]">Concept & Atmosphere</span>
            </h2>
          </div>
          <p className="text-sm text-zinc-400 font-light max-w-sm mt-6 md:mt-0 leading-relaxed">
            A visual journey through the world-class architecture, premium retail spaces, curated dining court, and professional corporate floors at ONE Expressway.
          </p>
        </motion.div>

        {/* 3-Column Abstract Gallery Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          id="gallery-grid"
        >
          {galleryItems.map((item, index) => {
            const isHovered = hoveredIndex === index;
            return (
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60, damping: 14 } }
                }}
                whileHover={{ y: -6, borderColor: "rgba(197, 168, 128, 0.4)" }}
                key={item.id}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative bg-[#121417] border border-zinc-850/60 rounded-sm overflow-hidden flex flex-col justify-between shadow-lg hover:border-[#C5A880]/30 transition-all duration-500 cursor-pointer"
                id={`gallery-item-${item.id}`}
              >
                {/* Visual Image Box */}
                <div className="relative aspect-square w-full overflow-hidden" id={`gallery-image-box-${item.id}`}>
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 opacity-80"
                    referrerPolicy="no-referrer"
                  />

                  {/* Dark overlay showing interactive actions on hover */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 bg-[#121417]/90 flex flex-col justify-center px-8 z-10"
                      >
                        <motion.span
                          initial={{ y: 10, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.05 }}
                          className="text-[10px] uppercase tracking-widest font-mono text-[#C5A880] mb-2 font-bold"
                        >
                          {item.tag}
                        </motion.span>
                        <motion.h4
                          initial={{ y: 10, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.1 }}
                          className="text-xl font-serif text-white mb-4"
                        >
                          {item.title}
                        </motion.h4>
                        <motion.p
                          initial={{ y: 10, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.15 }}
                          className="text-xs text-zinc-400 leading-relaxed font-light"
                        >
                          {item.description}
                        </motion.p>
                        <motion.div
                          initial={{ y: 10, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-mono text-[#C5A880] mt-6 font-bold"
                        >
                          <Eye size={12} />
                          <span>Verified Layout</span>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Constant text footer */}
                <div className="p-6 border-t border-zinc-850/80 flex items-center justify-between bg-zinc-900/10">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-zinc-900/60 rounded text-[#C5A880]">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-serif text-zinc-200 group-hover:text-[#C5A880] transition-colors">
                        {item.title}
                      </h4>
                      <span className="text-[10px] text-zinc-500 font-mono block mt-0.5">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                  <span className="text-[9px] uppercase tracking-widest font-mono text-zinc-600">
                    {item.tag}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
