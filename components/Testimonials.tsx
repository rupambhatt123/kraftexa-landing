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
    <div className="relative bg-[#FAF8F6] rounded-2xl border-2 border-[#E9ECF0] px-5 sm:px-8 pt-16 sm:pt-20 pb-6 sm:pb-8 shadow-[0_2px_10px_rgba(15,42,71,0.05)] h-full flex flex-col justify-between">
      <div className="absolute -top-9 sm:-top-11 left-5 sm:left-8">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl sm:rounded-2xl bg-[#FDE4D4] -translate-x-2 translate-y-2" />
        <img
          src={item.avatar}
          alt={item.name}
          className="relative -mt-20 sm:-mt-24 w-20 h-20 sm:w-24 sm:h-24 rounded-xl sm:rounded-2xl object-cover border-[3px] sm:border-4 border-white shadow-md"
        />
      </div>

      <div className="absolute top-5 right-5 sm:top-6 sm:right-7 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#F28C52] text-white flex items-center justify-center font-serif text-xl sm:text-2xl font-bold leading-none">
        ”
      </div>

      <p className="text-[#2D3748] text-xs sm:text-base leading-relaxed mb-5 sm:mb-7">
        “{item.quote}”
      </p>

      <div className="border-l-[3px] border-[#F27A24] pl-3.5 sm:pl-4">
        <h3 className="font-serif text-lg sm:text-2xl font-bold text-[#0D2B45]">
          {item.name}
        </h3>
        <p className="text-[10px] sm:text-xs font-bold tracking-[0.16em] text-slate-500 uppercase mt-1">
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
      className="relative w-full overflow-hidden bg-white scroll-mt-24 py-12 sm:py-14 lg:py-20"
    >
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-3">
            <span className="h-[2px] w-10 sm:w-16 bg-[#F27A24]" />
            <span className="text-xs font-bold tracking-[0.28em] text-[#0D2B45] uppercase whitespace-nowrap">
              {data.badge}
            </span>
            <span className="h-[2px] w-10 sm:w-16 bg-[#F27A24]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D2B45] leading-[1.15] tracking-tight mb-2.5">
            {data.title}{" "}
            <span className="text-[#F27A24]">{data.titleHighlight}</span>
          </h2>

          <p className="text-[#2D3748] text-sm sm:text-base leading-relaxed mx-auto">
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
        <div className="hidden sm:flex items-center gap-4 lg:gap-6">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous Testimonial"
            className="w-11 h-11 rounded-full bg-[#FDECE2] hover:bg-[#F27A24] text-[#0D2B45] hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7 w-full pt-10">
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
            className="w-11 h-11 rounded-full bg-[#FDECE2] hover:bg-[#F27A24] text-[#0D2B45] hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

