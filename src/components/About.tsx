import { MouseEvent } from "react";
import { MapPin, Building, ArrowUpRight } from "lucide-react";
import { CONTACT_INFO } from "../data";
import { motion } from "motion/react";

export default function About() {
  const handleScrollToSection = (e: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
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

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section
      id="about"
      className="bg-[#FBFBFA] text-[#121417] py-24 md:py-32 border-b border-stone-200/60 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Editorial Subtitle / Eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center space-x-2 mb-6"
          id="about-eyebrow-container"
        >
          <span className="w-8 h-[1px] bg-[#C5A880]" />
          <span className="text-[11px] uppercase tracking-[0.25em] font-mono text-[#C5A880] font-semibold">
            About the Plaza
          </span>
        </motion.div>

        {/* High-Contrast Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Column 1: Large Statement Headline (Spans 7 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7"
            id="about-headline-container"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light text-[#121417] leading-[1.15] tracking-tight">
              A masterfully planned architectural nexus where{" "}
              <span className="italic font-normal text-[#C5A880]">premium retail convenience</span> meets corporate distinction.
            </h2>
          </motion.div>

          {/* Column 2: Refined Body Paragraphs & Location Highlights (Spans 5 Cols) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15
                }
              }
            }}
            className="lg:col-span-5 space-y-8 text-stone-600 font-light"
            id="about-paragraphs-container"
          >
            <motion.p variants={fadeInUp} className="text-sm md:text-base leading-relaxed tracking-wide text-stone-700 font-normal">
              ONE Expressway is Islamabad’s premier mixed-use commercial destination, purposefully engineered 
              to host a sophisticated community. Strategically situated at the prestigious Gulberg Greens Interchange 
              directly on the Islamabad Expressway, our plaza provides a state-of-the-art retail framework that houses top-tier national brands.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-sm md:text-base leading-relaxed tracking-wide">
              The landmark plaza integrates elite retail markets with global quick-service dining, 
              providing visitors with a seamless lifestyle experience. It also features pristine multi-level 
              corporate offices occupied by renowned technological and energy pioneers, making it a critical axis of productivity 
              and commercial interaction.
            </motion.p>

            {/* Strategic Coordinates Cards */}
            <motion.div variants={fadeInUp} className="pt-6 border-t border-stone-200/80 space-y-4" id="about-strategic-coordinates">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-[#C5A880]/10 rounded text-[#C5A880] mt-0.5">
                  <MapPin size={16} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-mono font-bold text-stone-900">
                    Prime Logistics Axis
                  </h4>
                  <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                    Positioned at the Gulberg Greens Interchange, allowing fluid connectivity between Islamabad and Rawalpindi.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 bg-[#C5A880]/10 rounded text-[#C5A880] mt-0.5">
                  <Building size={16} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-mono font-bold text-stone-900">
                    Integrated Workspace
                  </h4>
                  <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                    Featuring high-speed elevators, backup power systems, and fully integrated corporate infrastructures.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* In-page action */}
            <motion.div variants={fadeInUp} className="pt-2">
              <a
                href="#stores"
                onClick={(e) => handleScrollToSection(e, "stores")}
                className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest font-bold text-[#121417] hover:text-[#C5A880] transition-colors group"
                id="about-explore-link"
              >
                <span>Explore the Directory</span>
                <ArrowUpRight size={14} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#C5A880]" />
              </a>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
