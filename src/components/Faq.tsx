import { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { FAQS } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
      id="faq"
      className="bg-[#FBFBFA] text-[#121417] py-24 md:py-32 border-b border-stone-200/60 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Layout: Left Column Title, Right Column Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Left Column: Heading and Subtitle */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
            className="lg:col-span-5 space-y-6"
            id="faq-heading-col"
          >
            <div className="flex items-center space-x-2">
              <HelpCircle size={14} className="text-[#C5A880]" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-mono text-[#C5A880] font-semibold">
                Information Desk
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-serif font-light text-[#121417] leading-tight">
              Frequently Asked <br />
              <span className="italic font-normal text-[#C5A880]">Questions</span>
            </h2>

            <p className="text-xs text-stone-500 font-mono pt-4 border-t border-stone-200 leading-relaxed max-w-sm">
              * Answers are verified strictly against the plaza's official ground truth registry. For lease inquires or corporate guidelines, please call our concierge.
            </p>
          </motion.div>

          {/* Right Column: Stateful Interactive Accordion */}
          <div className="lg:col-span-7 space-y-4" id="faq-accordion-col">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-stone-200/80 rounded-sm overflow-hidden transition-all duration-300 hover:border-[#C5A880]/30 shadow-sm"
                  id={`faq-item-${idx}`}
                >
                  {/* Question Toggle Bar */}
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between space-x-4 hover:bg-stone-50 transition-colors focus:outline-none cursor-pointer"
                    aria-expanded={isOpen}
                    id={`faq-toggle-${idx}`}
                  >
                    <span className="text-sm md:text-base font-serif font-medium text-stone-900 tracking-wide">
                      {faq.question}
                    </span>
                    <span className="text-[#C5A880] shrink-0">
                      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </span>
                  </button>

                  {/* Expandable Answer Box */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        id={`faq-answer-${idx}`}
                        className="overflow-hidden border-t border-stone-100"
                      >
                        <div className="p-6 text-xs md:text-sm text-stone-600 leading-relaxed font-light">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          
        </div>
      </div>
    </section>
  );
}
