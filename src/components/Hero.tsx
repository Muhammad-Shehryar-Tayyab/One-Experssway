import { Star, Phone, ArrowUpRight } from "lucide-react";
import { CONTACT_INFO } from "../data";
import { motion } from "motion/react";
import heroImage from "../assets/images/one_expressway_hero_1784562278654.jpg";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#101214] flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Real Hero Background Image with luxury dark gradient overlay */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1.02, opacity: 0.45 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          src={heroImage}
          alt="ONE Expressway modern luxury business plaza dusk exterior view"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#101214]/95 via-[#101214]/70 to-[#101214]" />
        {/* Subtle radial gradient to simulate luxurious spotlighting on the text */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(197,168,128,0.12),transparent_50%)]" />
        {/* Decorative Grid Accent - Swiss style structural background overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#C5A880_1px,transparent_1px),linear-gradient(to_bottom,#C5A880_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      {/* Hero Content Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative max-w-5xl mx-auto px-6 md:px-12 text-center z-10 flex flex-col items-center"
      >
        {/* Google Reviews Trust Badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center space-x-2 bg-zinc-900/60 border border-[#C5A880]/30 px-4 py-1.5 rounded-full mb-8 backdrop-blur-sm shadow-md"
          id="hero-trust-badge"
        >
          <div className="flex items-center space-x-1">
            {[1, 2, 3, 4].map((star) => (
              <Star key={star} size={12} className="fill-[#C5A880] text-[#C5A880]" />
            ))}
            <div className="relative w-3 h-3 flex items-center justify-center">
              {/* Half or partial star treatment for 4.2 rating */}
              <Star size={12} className="text-[#C5A880] fill-[#C5A880]" />
              <div className="absolute top-0 right-0 bottom-0 w-[40%] bg-zinc-900/60 mix-blend-multiply" />
            </div>
          </div>
          <span className="text-[10px] uppercase tracking-widest font-mono text-zinc-300 font-medium">
            {CONTACT_INFO.googleRating} Stars <span className="text-[#C5A880] mx-1">•</span> {CONTACT_INFO.reviewCount} Verified Reviews
          </span>
        </motion.div>

        {/* Subtitle Eyebrow */}
        <motion.p
          variants={itemVariants}
          className="text-xs uppercase tracking-[0.3em] font-mono text-[#C5A880] mb-4 font-medium"
          id="hero-eyebrow"
        >
          Islamabad Expressway's Premier Hub
        </motion.p>

        {/* Hero Main Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-white tracking-tight leading-[1.1] mb-8 font-light"
          id="hero-headline"
        >
          Elevated Spaces for <br />
          <span className="italic font-normal text-[#C5A880]">Retail, Dining & Corporate</span>
        </motion.h1>

        {/* Editorial Body Text */}
        <motion.p
          variants={itemVariants}
          className="max-w-2xl text-zinc-300 text-sm md:text-base leading-relaxed tracking-wide mb-12 font-light"
          id="hero-description"
        >
          ONE Expressway establishes a landmark of architectural distinction in Gulberg Greens, Islamabad.
          Anchored by Imtiaz Mega Store, it seamlessly integrates luxury retail markets, global dining selections, 
          and high-performance corporate office workspaces.
        </motion.p>

        {/* Action Buttons Container */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          id="hero-ctas"
        >
          {/* Primary CTA - Get Directions */}
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={CONTACT_INFO.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-[#C5A880] hover:bg-[#b4956c] text-[#121417] text-xs font-mono uppercase tracking-widest font-bold px-8 py-4 rounded-sm transition-all duration-300 shadow-md shadow-[#C5A880]/15 hover:shadow-[#C5A880]/25 group"
            id="hero-primary-btn"
          >
            <span>Get Directions</span>
            <ArrowUpRight size={14} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.a>

          {/* Secondary CTA - Call Now */}
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={`tel:${CONTACT_INFO.phone}`}
            className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-transparent hover:bg-zinc-900 border border-zinc-700 hover:border-[#C5A880] text-zinc-100 hover:text-white text-xs font-mono uppercase tracking-widest font-bold px-8 py-4 rounded-sm transition-all duration-300"
            id="hero-secondary-btn"
          >
            <Phone size={14} className="text-[#C5A880]" />
            <span>Call {CONTACT_INFO.phoneFormatted}</span>
          </motion.a>
        </motion.div>

        {/* Subtle scroll down indicator */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ delay: 1.5, duration: 1, repeat: Infinity, repeatType: "reverse" }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-2"
          id="hero-scroll-indicator"
        >
          <span className="text-[9px] uppercase tracking-[0.25em] font-mono text-zinc-400">Explore</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-[#C5A880] to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
