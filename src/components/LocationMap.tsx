import { MapPin, Compass, ArrowUpRight, Navigation, Map } from "lucide-react";
import { CONTACT_INFO } from "../data";
import { motion } from "motion/react";

export default function LocationMap() {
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
      id="visit"
      className="bg-[#FBFBFA] text-[#121417] py-24 md:py-32 border-b border-stone-200/60 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-16 lg:mb-20"
          id="visit-header"
        >
          <div className="max-w-2xl">
            <div className="flex items-center space-x-2 mb-3">
              <MapPin size={14} className="text-[#C5A880]" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-mono text-[#C5A880] font-semibold">
                Strategic Landmark Location
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light text-[#121417] leading-tight">
              A Premier Destination <br />
              <span className="italic font-normal text-[#C5A880]">in Gulberg Greens</span>
            </h2>
          </div>
          <p className="text-sm text-stone-500 font-light max-w-sm mt-6 lg:mt-0 leading-relaxed">
            ONE Expressway operates at the highly visible junction of Gulberg Greens Interchange. 
            Highly accessible from both Islamabad and Rawalpindi central sectors.
          </p>
        </motion.div>

        {/* Address and Directions layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16" id="address-layout-grid">
          {/* Formatted Address Left Block */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-4 space-y-8"
            id="formatted-address-block"
          >
            <div className="bg-white border border-stone-200 p-8 rounded-sm shadow-sm hover:shadow-md transition-shadow duration-300">
              <span className="text-[10px] uppercase tracking-widest font-mono text-[#C5A880] font-bold block mb-4">
                Postal Address & Coordinates
              </span>
              
              <p className="text-xl font-serif text-stone-900 leading-relaxed font-light mb-6">
                One Expressway Plaza, <br />
                Gulberg Greens Interchange, <br />
                Islamabad Expressway, <br />
                Gulberg Greens, <br />
                Islamabad, 44000, Pakistan
              </p>

              <div className="border-t border-stone-100 pt-6 space-y-4">
                <div className="flex items-start space-x-3 text-stone-600">
                  <Compass size={16} className="text-[#C5A880] mt-0.5 shrink-0" />
                  <p className="text-xs font-light leading-relaxed">
                    <span className="font-semibold text-stone-800">Quick Egress:</span> Located right off the main Islamabad Expressway exit southbound ramp, directly connected to Gulberg Greens.
                  </p>
                </div>
              </div>
            </div>

            {/* Practical Action CTAs */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-4" id="address-ctas">
              {/* Primary Directions CTA */}
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={CONTACT_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center space-x-2.5 bg-[#C5A880] hover:bg-[#b4956c] text-[#121417] text-xs font-mono uppercase tracking-widest font-bold py-4 rounded-sm transition-all duration-300 shadow-md shadow-[#C5A880]/10"
                id="address-directions-btn"
              >
                <Navigation size={14} />
                <span>Get Driving Directions</span>
              </motion.a>

              {/* Secondary view profile link */}
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={CONTACT_INFO.mapsProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center space-x-2.5 bg-white hover:bg-stone-50 border border-stone-200 text-stone-800 text-xs font-mono uppercase tracking-widest font-bold py-4 rounded-sm transition-all duration-300"
                id="address-profile-btn"
              >
                <Map size={14} className="text-[#C5A880]" />
                <span>View on Google Maps</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Interactive Pinned Iframe Map Right Block */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-8"
            id="embedded-map-container"
          >
            <div className="bg-white border border-stone-200 p-2.5 rounded-lg shadow-xl shadow-stone-200/50">
              <div className="overflow-hidden rounded-md border border-stone-100">
                <iframe
                  src={CONTACT_INFO.embedMapsUrl}
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  title="ONE Expressway Plaza Location"
                  className="filter grayscale-[10%] contrast-[110%] transition-all duration-500 hover:grayscale-0"
                  id="google-maps-iframe"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
