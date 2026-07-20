import { Check, ShoppingBag, ArrowRight } from "lucide-react";
import { ANCHOR_TENANT } from "../data";
import { motion } from "motion/react";
import storesImg from "../assets/images/imtiaz_mega_store_1784562302509.jpg";

export default function Stores() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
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
      id="stores"
      className="bg-[#121417] text-white py-24 md:py-32 border-b border-zinc-800/60 relative overflow-hidden"
    >
      {/* Background aesthetic details */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[20%] left-[-10%] w-[300px] h-[300px] bg-[#C5A880]/5 rounded-full blur-[80px]" />
        <div className="absolute bottom-[20%] right-[-5%] w-[400px] h-[400px] bg-zinc-800/20 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 sm:mb-16 md:mb-24"
          id="stores-header"
        >
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-mono text-[#C5A880] mb-2 sm:mb-3 font-semibold">
            Anchor Tenant & Retail
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-light text-white leading-tight">
            The Premier Shopping <br />
            <span className="italic font-normal text-[#C5A880]">Anchor Destination</span>
          </h2>
          <div className="w-12 h-[1px] bg-zinc-700 my-4 sm:my-6" />
          <p className="text-[12px] sm:text-sm text-zinc-400 font-light tracking-wide leading-relaxed">
            ONE Expressway provides modern consumers with unparalleled convenience, featuring elite 
            retail markets configured to serve your daily, lifestyle, and celebratory shopping requirements.
          </p>
        </motion.div>

        {/* Hero-style Anchor Feature Block */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", stiffness: 50, damping: 15 }}
          className="bg-zinc-900/40 border border-zinc-800/80 rounded-sm overflow-hidden p-4 sm:p-6 md:p-8 lg:p-16 flex flex-col lg:flex-row gap-6 sm:gap-8 md:gap-10 lg:gap-16 items-center shadow-xl shadow-black/20"
          id="imtiaz-mega-card"
        >
          {/* Real Retail Storefront Image with premium overlay */}
          <div className="w-full lg:w-1/2" id="imtiaz-real-visual">
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-video lg:aspect-square bg-zinc-950 rounded-sm border border-zinc-850 overflow-hidden group hover:border-[#C5A880]/40 transition-all duration-500 shadow-lg"
            >
              <img
                src={storesImg}
                alt="Imtiaz Mega Store pristine premium luxury interior"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
              
              {/* Monogram/Badge for the Store */}
              <div className="absolute top-3 sm:top-6 left-3 sm:left-6 right-3 sm:right-6 flex items-center justify-between z-10 gap-2">
                <div className="flex items-center space-x-2 bg-black/60 px-2 sm:px-3 py-1 sm:py-1.5 border border-zinc-800 rounded backdrop-blur-sm">
                  <ShoppingBag size={12} className="text-[#C5A880]" />
                  <span className="text-[8px] sm:text-[10px] uppercase tracking-widest font-mono text-zinc-300 font-bold">Anchor Store</span>
                </div>
                <span className="text-[8px] sm:text-[10px] uppercase tracking-widest font-mono text-[#C5A880] font-bold bg-black/40 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded backdrop-blur-sm">Islamabad Expressway</span>
              </div>

              {/* Text Badge at the bottom */}
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 z-10">
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-mono text-[#C5A880] block mb-1">
                  IMTIAZ
                </span>
                <span className="text-2xl sm:text-3xl font-serif font-light text-zinc-100 tracking-wide block">
                  Mega Store
                </span>
                <p className="text-[10px] sm:text-[11px] text-zinc-400 mt-1 sm:mt-2 font-mono">
                  Everything Under One Roof • B1 & Ground Floors
                </p>
              </div>
            </motion.div>
          </div>

          {/* Text Details & List */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center" id="imtiaz-text-details">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widest font-mono text-[#C5A880] mb-2 font-bold">
              {ANCHOR_TENANT.features}
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-white mb-4 sm:mb-6 font-light">
              {ANCHOR_TENANT.name}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed mb-6 sm:mb-8">
              {ANCHOR_TENANT.description}
            </p>

            {/* Department grid */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8"
              id="imtiaz-departments"
            >
              {ANCHOR_TENANT.details?.map((detail, index) => (
                <motion.div
                  variants={{
                    hidden: { opacity: 0, x: -10 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } }
                  }}
                  key={index}
                  className="flex items-start space-x-3 group"
                >
                  <div className="p-1 bg-zinc-800 text-[#C5A880] rounded mt-0.5 group-hover:bg-[#C5A880] group-hover:text-zinc-900 transition-colors duration-300">
                    <Check size={12} />
                  </div>
                  <span className="text-[11px] sm:text-xs text-zinc-300 group-hover:text-white transition-colors">
                    {detail}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* Anchor CTA or message */}
            <div className="border-t border-zinc-800/80 pt-4 sm:pt-6">
              <p className="text-[10px] sm:text-xs text-zinc-500 font-mono">
                Perfect for Eid preparations, monthly grocery checklists, electronics upgrades, and high-quality fresh foods.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
