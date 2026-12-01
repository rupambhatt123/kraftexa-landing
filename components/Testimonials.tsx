"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  KraftexaTestimonialsVariant,
  TestimonialReviewItem,
} from "@/types/websiteData";

interface TestimonialsSectionProps {
  data: KraftexaTestimonialsVariant;
}

function TestimonialCard({ item }: { item: TestimonialReviewItem }) {
  return (
    <div className="relative bg-[#FAF8F6] rounded-2xl lg:rounded-[1.4vw] border-2 border-[#E9ECF0] px-5 sm:px-8 lg:px-[2.2vw] pt-16 sm:pt-20 lg:pt-[4.2vw] pb-6 sm:pb-8 lg:pb-[1.8vw] shadow-[0_2px_10px_rgba(15,42,71,0.05)] h-full flex flex-col justify-between">
      <div className="absolute -top-9 sm:-top-11 lg:-top-[2.4vw] left-5 sm:left-8 lg:left-[2vw]">
        <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-[5.5vw] lg:h-[5.5vw] rounded-xl sm:rounded-2xl lg:rounded-[1vw] bg-[#FDE4D4] -translate-x-2 translate-y-2" />
        <img
          src={item.avatar}
          alt={item.name}
          className="relative -mt-20 sm:-mt-24 lg:-mt-[5.5vw] w-20 h-20 sm:w-24 sm:h-24 lg:w-[5.5vw] lg:h-[5.5vw] rounded-xl sm:rounded-2xl lg:rounded-[1vw] object-cover border-[3px] sm:border-4 border-white shadow-md"
        />
      </div>

      <div className="absolute top-5 right-5 sm:top-6 sm:right-7 lg:top-[1.4vw] lg:right-[1.6vw] w-9 h-9 sm:w-11 sm:h-11 lg:w-[2.6vw] lg:h-[2.6vw] rounded-full bg-[#F28C52] text-white flex items-center justify-center font-serif text-xl sm:text-2xl lg:text-[1.4vw] font-bold leading-none">
        ”
      </div>

      <p className="text-[#2D3748] text-xs sm:text-base lg:text-[1.05vw] leading-relaxed lg:leading-[1.6] mb-5 sm:mb-7 lg:mb-[1.5vw]">
        “{item.quote}”
      </p>

      <div className="border-l-[3px] border-[#F27A24] pl-3.5 sm:pl-4 lg:pl-[1vw]">
        <h3 className="font-serif text-lg sm:text-2xl lg:text-[1.4vw] font-bold text-[#0D2B45]">
          {item.name}
        </h3>
        <p className="text-[10px] sm:text-xs lg:text-[0.8vw] font-bold tracking-[0.16em] text-slate-500 uppercase mt-1">
          {item.role}
        </p>
      </div>
    </div>
  );
}

export default function TestimonialsSection({ data }: TestimonialsSectionProps) {
  const reduce = useReducedMotion();
  const [startIndex, setStartIndex] = useState(0);
  const reviews = data.reviews;

  const handlePrev = () => {
    if (!reviews.length) return;
    setStartIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (!reviews.length) return;
    setStartIndex((prev) => (prev + 1) % reviews.length);
  };

  const activeMobileReview = reviews.length ? reviews[startIndex] : null;
  const desktopReviews =
    reviews.length > 1
      ? [reviews[startIndex], reviews[(startIndex + 1) % reviews.length]]
      : reviews;

  return (
    <section
      id="testimonials"
      className="relative w-full overflow-hidden bg-white scroll-mt-24 py-10 sm:py-12 lg:py-[2.2vw] lg:min-h-[calc(100vh-6rem)] lg:flex lg:items-center"
    >
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-[3.2vw]">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-2xl lg:max-w-[56vw] mx-auto mb-8 sm:mb-10 lg:mb-[2vw]"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-4 lg:gap-[2.4vw] mb-2.5 sm:mb-3 lg:mb-[0.8vw]">
            <span className="h-[2px] w-10 sm:w-14 lg:w-[6.5vw] bg-[#F27A24]" />
            <span className="text-[11px] sm:text-xs lg:text-[1.15vw] font-bold tracking-[0.28em] lg:tracking-[0.38em] text-[#0D2B45] uppercase whitespace-nowrap">
              {data.badge}
            </span>
            <span className="h-[2px] w-10 sm:w-14 lg:w-[6.5vw] bg-[#F27A24]" />
          </div>

          <h2 className="font-serif text-[1.75rem] sm:text-4xl lg:text-[3.1vw] font-bold text-[#0D2B45] leading-[1.14] tracking-tight mb-2 sm:mb-2.5 lg:mb-[0.65vw]">
            {data.title}{" "}
            <span className="text-[#F27A24]">{data.titleHighlight}</span>
          </h2>

          <p className="text-[#2D3748] text-xs sm:text-sm lg:text-[1.05vw] leading-relaxed lg:leading-[1.5] mx-auto">
            {data.description}
          </p>
        </motion.div>

        {/* Phone View: Single Card Front + Arrow Slide */}
        <div className="sm:hidden max-w-sm mx-auto pt-8">
          {activeMobileReview && (
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMobileReview.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                >
                  <TestimonialCard item={activeMobileReview} />
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-between mt-4 px-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous Testimonial"
                  className="w-10 h-10 rounded-full bg-[#FDECE2] hover:bg-[#F27A24] text-[#0D2B45] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <span className="text-xs font-semibold text-[#0D2B45]">
                  {startIndex + 1} / {reviews.length}
                </span>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next Testimonial"
                  className="w-10 h-10 rounded-full bg-[#FDECE2] hover:bg-[#F27A24] text-[#0D2B45] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Tablet & Desktop Carousel Row */}
        <div className="hidden sm:flex items-center gap-4 lg:gap-[1.6vw]">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous Testimonial"
            className="w-11 h-11 lg:w-[3vw] lg:h-[3vw] rounded-full bg-[#FDECE2] hover:bg-[#F27A24] text-[#0D2B45] hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-[1.8vw] w-full pt-10 lg:pt-[2.4vw]">
            {desktopReviews.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: reduce ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <TestimonialCard item={item} />
              </motion.div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next Testimonial"
            className="w-11 h-11 lg:w-[3vw] lg:h-[3vw] rounded-full bg-[#FDECE2] hover:bg-[#F27A24] text-[#0D2B45] hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

