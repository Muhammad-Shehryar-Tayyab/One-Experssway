import { useState } from "react";
import { Star, Quote, Award, Sparkles, Filter } from "lucide-react";
import { CUSTOMER_REVIEWS, CONTACT_INFO } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function Reviews() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Grocery", "Produce", "Dining & Cleanliness", "Staff & Service"];

  const filteredReviews = activeCategory === "All"
    ? CUSTOMER_REVIEWS
    : CUSTOMER_REVIEWS.filter(r => r.category === activeCategory);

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
      id="reviews"
      className="bg-[#121417] text-white py-24 md:py-32 border-b border-zinc-900 relative overflow-hidden"
    >
      {/* Background radial spotlight */}
      <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_50%_40%,rgba(197,168,128,0.03),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Prominent Rating Overview (Top of Section) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="flex flex-col lg:flex-row items-center lg:items-center justify-between gap-8 pb-16 border-b border-zinc-800/60 mb-16"
          id="reviews-score-hero"
        >
          <div className="max-w-md text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start space-x-2 mb-3">
              <span className="w-6 h-[1px] bg-[#C5A880]" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-mono text-[#C5A880] font-semibold">
                Verified Customer Satisfaction
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-white leading-tight">
              Highly Rated by the <br />
              <span className="italic font-normal text-[#C5A880]">Islamabad Community</span>
            </h2>
          </div>

          {/* Luxury Rating Dashboard Card */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-zinc-900/40 border border-zinc-800/80 rounded-sm p-8 flex items-center space-x-8 shadow-xl shadow-black/20 backdrop-blur-sm"
            id="rating-score-card"
          >
            <div className="text-center pr-8 border-r border-zinc-800">
              <span className="text-5xl md:text-6xl font-serif font-semibold text-white leading-none">
                {CONTACT_INFO.googleRating}
              </span>
              <div className="flex items-center justify-center space-x-0.5 mt-2">
                {[1, 2, 3, 4].map((star) => (
                  <Star key={star} size={14} className="fill-[#C5A880] text-[#C5A880]" />
                ))}
                <Star size={14} className="text-[#C5A880] fill-[#C5A880] opacity-50" />
              </div>
              <span className="text-[9px] uppercase tracking-widest font-mono text-zinc-500 block mt-1">
                Out of 5 Stars
              </span>
            </div>

            <div>
              <span className="text-2xl font-serif text-white font-light block">
                {CONTACT_INFO.reviewCount}
              </span>
              <span className="text-xs text-zinc-400 font-mono mt-1 block">
                Google Map Reviews
              </span>
              <p className="text-[10px] text-zinc-500 max-w-[180px] mt-2 font-light leading-relaxed">
                Aggregated score representing authentic visitor feedback.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Dynamic Interactive Filter Tabs */}
        <div className="flex flex-col space-y-4 mb-12" id="reviews-filters-container">
          <div className="flex items-center space-x-2 text-zinc-400">
            <Filter size={12} className="text-[#C5A880]" />
            <span className="text-[10px] uppercase tracking-wider font-mono">
              Filter by Feedback Theme
            </span>
          </div>

          <div className="flex flex-wrap gap-2" id="reviews-filter-buttons">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 text-[10px] uppercase tracking-widest font-mono rounded-sm transition-all duration-300 border focus:outline-none cursor-pointer ${
                  activeCategory === cat
                    ? "text-[#121417] border-[#C5A880] font-bold"
                    : "text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700"
                }`}
              >
                {activeCategory === cat && (
                  <motion.div
                    layoutId="activeCategoryBg"
                    className="absolute inset-0 bg-[#C5A880] rounded-sm -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Testimonial Pull-Quote Grid Layout */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          id="testimonials-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredReviews.map((review) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={review.id}
                className="bg-zinc-900/20 border border-zinc-800/40 p-8 md:p-10 rounded-sm hover:border-[#C5A880]/20 transition-all duration-500 flex flex-col justify-between group relative cursor-pointer"
                id={`review-item-${review.id}`}
              >
                {/* Luxury Quote Indicator */}
                <div className="absolute top-6 right-8 opacity-[0.03] group-hover:opacity-[0.08] transition-all duration-500 text-white pointer-events-none">
                  <Quote size={64} />
                </div>

                <div>
                  {/* Category Indicator Tag */}
                  <span className="text-[9px] uppercase tracking-widest font-mono text-[#C5A880] bg-[#C5A880]/5 px-2 py-0.5 border border-[#C5A880]/10 rounded-sm mb-6 inline-block">
                    {review.category}
                  </span>

                  {/* Testimonial text - Elegant Italic Pull Quote style */}
                  <blockquote className="text-base sm:text-lg font-serif italic text-zinc-200 font-light leading-relaxed mb-6 group-hover:text-white transition-colors duration-300">
                    "{review.text}"
                  </blockquote>
                </div>

                {/* Author & Verification metadata */}
                <div className="flex items-center justify-between pt-6 border-t border-zinc-800/60 mt-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center font-serif text-sm font-semibold text-zinc-300 uppercase">
                      {review.author[0]}
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-wider font-mono text-zinc-100 font-bold block">
                        {review.author}
                      </span>
                      <span className="text-[10px] text-zinc-500 font-mono block mt-0.5">
                        Verified Resident
                      </span>
                    </div>
                  </div>

                  {/* Local Guide Gold Crest Badge */}
                  <div className="flex items-center space-x-1 bg-zinc-900 border border-zinc-800 px-2 py-1 rounded">
                    <Award size={10} className="text-[#C5A880]" />
                    <span className="text-[9px] uppercase tracking-widest font-mono text-[#C5A880] font-semibold">
                      {review.badge}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic feedback counter if filters return zero */}
        {filteredReviews.length === 0 && (
          <div className="text-center py-12 text-zinc-500 font-mono text-xs">
            No testimonials found in this category.
          </div>
        )}
      </div>
    </section>
  );
}
