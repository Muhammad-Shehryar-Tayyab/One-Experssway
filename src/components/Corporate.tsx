import { Building2, Shield, Radio, Layers } from "lucide-react";
import { CORPORATE_TENANTS } from "../data";
import { motion } from "motion/react";
import corporateImg from "../assets/images/corporate_lobby_1784562348223.jpg";

export default function Corporate() {
  // Sector metadata for each verified corporate tenant to enrich the layout beautifully
  const getTenantSector = (name: string) => {
    switch (name) {
      case "Ciklum":
        return { sector: "Global Tech & Digital Solutions", code: "TECH-01" };
      case "Graana":
        return { sector: "Pakistan's Premier Real Estate Portal", code: "PROP-02" };
      case "Kufpec":
        return { sector: "International Petroleum Exploration", code: "ENGY-03" };
      case "10Pearls":
        return { sector: "Digital Product Engineering & AI", code: "TECH-04" };
      case "Reon Energy":
        return { sector: "Renewable & Solar Energy Leaders", code: "ENGY-05" };
      default:
        return { sector: "Corporate Enterprise", code: "CORP" };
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
      id="offices"
      className="bg-[#101214] text-white py-24 md:py-32 border-b border-zinc-900 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-16 lg:mb-24"
          id="corporate-header"
        >
          <div className="max-w-2xl">
            <div className="flex items-center space-x-2 mb-3">
              <Building2 size={14} className="text-[#C5A880]" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-mono text-[#C5A880] font-semibold">
                Corporate Headquarters
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light text-white leading-tight">
              A Respected Business Address <br />
              <span className="italic font-normal text-[#C5A880]">for Industry Leaders</span>
            </h2>
          </div>
          <p className="text-sm text-zinc-400 font-light max-w-sm mt-6 lg:mt-0 leading-relaxed">
            ONE Expressway operates as a key commercial nerve-center. Our high-spec upper levels are 
            trusted by leading technological, real estate, and energy conglomerates.
          </p>
        </motion.div>

        {/* Wordmark Logo Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 mb-16"
          id="corporate-wordmark-grid"
        >
          {CORPORATE_TENANTS.map((tenant) => {
            const meta = getTenantSector(tenant);
            return (
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 25 },
                  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60, damping: 13 } }
                }}
                whileHover={{ y: -6, borderColor: "rgba(197, 168, 128, 0.4)", backgroundColor: "rgba(24, 24, 27, 0.5)" }}
                key={tenant}
                className="bg-zinc-900/30 border border-zinc-800/60 p-6 md:p-8 rounded-sm transition-all duration-300 flex flex-col justify-between aspect-square group relative overflow-hidden cursor-pointer"
                id={`office-${tenant.toLowerCase()}`}
              >
                {/* Background glowing index marker */}
                <span className="absolute top-4 right-4 text-[9px] font-mono text-zinc-600 group-hover:text-[#C5A880]/40 transition-colors">
                  {meta.code}
                </span>

                <div className="flex items-center justify-center h-2/3">
                  {/* Clean typographic wordmark */}
                  <span className="font-serif text-2xl md:text-3xl text-zinc-400 group-hover:text-white transition-colors duration-300 tracking-wide font-light">
                    {tenant}
                  </span>
                </div>

                <div className="border-t border-zinc-800/60 pt-4 mt-2">
                  <span className="text-[10px] uppercase tracking-wider font-mono text-[#C5A880] block truncate">
                    {tenant}
                  </span>
                  <span className="text-[9px] text-zinc-500 block truncate mt-0.5">
                    {meta.sector}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Office Showcase Layout */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-zinc-950/40 border border-zinc-900 rounded-sm overflow-hidden p-8 mb-16"
          id="corporate-showcase"
        >
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[10px] uppercase tracking-widest font-mono text-[#C5A880] font-bold">
              Premium Office Environment
            </span>
            <h3 className="text-2xl font-serif font-light text-white">
              Sleek Design and Modern Business Facilities
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-light">
              Elevate your corporate culture with beautifully finished lobbies, floor-to-ceiling panoramic glass windows, and high-end materials. Our corporate suites provide state-of-the-art office infrastructure with continuous maintenance and elite security.
            </p>
            <div className="pt-2">
              <span className="text-[10px] uppercase tracking-widest font-mono text-[#C5A880] border border-[#C5A880]/30 rounded px-2.5 py-1">
                Executive Standard
              </span>
            </div>
          </div>
          <div className="lg:col-span-7 relative h-64 lg:h-80 rounded-sm overflow-hidden border border-zinc-800/80">
            <img
              src={corporateImg}
              alt="Luxury modern corporate workspace and reception lobby"
              className="absolute inset-0 w-full h-full object-cover opacity-85 hover:scale-102 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent" />
          </div>
        </motion.div>

        {/* Trust Endorsement / Feature strip */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-zinc-800/40"
          id="corporate-features-strip"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
            }}
            className="flex space-x-4"
          >
            <div className="p-3 bg-zinc-900/80 border border-zinc-800 rounded-sm text-[#C5A880] h-fit">
              <Shield size={18} />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider font-mono text-zinc-200 font-bold mb-1">
                Strict Access Controls
              </h4>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Secure lobbies with concierge desks, turnstiles, and credentials tracking to protect corporate personnel.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.1 } }
            }}
            className="flex space-x-4"
          >
            <div className="p-3 bg-zinc-900/80 border border-zinc-800 rounded-sm text-[#C5A880] h-fit">
              <Radio size={18} />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider font-mono text-zinc-200 font-bold mb-1">
                Uninterrupted Systems
              </h4>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Dual grid backup, dedicated clean power filters, and fiber-optic backbones for fail-safe technical operations.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 } }
            }}
            className="flex space-x-4"
          >
            <div className="p-3 bg-zinc-900/80 border border-zinc-800 rounded-sm text-[#C5A880] h-fit">
              <Layers size={18} />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider font-mono text-zinc-200 font-bold mb-1">
                Elevated Logistics
              </h4>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Expedited high-speed passenger elevators and service lifts directly connecting B1/B2 parking to offices.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
