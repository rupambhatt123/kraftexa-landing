"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ShoppingCart,
  Utensils,
  Pill,
  Factory,
  Leaf,
  Truck,
  Laptop,
  Gift,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  IndustryIconType,
  IndustryItemData,
  KraftexaIndustriesVariant,
} from "@/types/websiteData";

interface IndustriesSectionProps {
  data: KraftexaIndustriesVariant;
}

function renderIndustryIcon(icon: IndustryIconType) {
  switch (icon) {
    case "cart":
      return <ShoppingCart className="w-6 h-6 text-[#0D2B45]" />;
    case "utensils":
      return <Utensils className="w-6 h-6 text-[#0D2B45]" />;
    case "pill":
      return <Pill className="w-6 h-6 text-[#0D2B45]" />;
    case "factory":
      return <Factory className="w-6 h-6 text-[#0D2B45]" />;
    case "leaf":
      return <Leaf className="w-6 h-6 text-[#0D2B45]" />;
    case "truck":
      return <Truck className="w-6 h-6 text-[#0D2B45]" />;
    case "laptop":
      return <Laptop className="w-6 h-6 text-[#0D2B45]" />;
    case "gift":
      return <Gift className="w-6 h-6 text-[#0D2B45]" />;
  }
}

function IndustryCard({ item }: { item: IndustryItemData }) {
  return (
    <div className="group relative bg-white rounded-2xl border-2 border-[#E9ECF0] overflow-hidden min-h-[185px] sm:min-h-[195px] lg:h-[205px] flex items-center shadow-[0_2px_10px_rgba(15,42,71,0.05)] hover:shadow-[0_12px_30px_rgba(15,42,71,0.12)] transition-shadow duration-300 w-full">
      <div className="relative z-20 w-[56%] p-4 sm:p-5">
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#FDF2EC] flex items-center justify-center mb-3 [&>svg]:w-5 [&>svg]:h-5">
          {renderIndustryIcon(item.icon)}
        </div>

        <h3 className="font-serif text-base sm:text-lg font-bold text-[#0D2B45] leading-snug mb-2.5">
          {item.title}
        </h3>

        <span className="block h-[2.5px] w-7 rounded-full bg-[#F27A24]" />
      </div>

      <div className="relative w-[48%] h-full min-h-[185px] sm:min-h-[195px] lg:h-[205px] -ml-4 overflow-hidden rounded-l-[48px]">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
    </div>
  );
}

export default function IndustriesSection({ data }: IndustriesSectionProps) {
  const reduce = useReducedMotion();
  const [mobileIndex, setMobileIndex] = useState(0);
  const items = data.items;

  const handlePrev = () => {
    if (!items.length) return;
    setMobileIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (!items.length) return;
    setMobileIndex((prev) => (prev + 1) % items.length);
  };

  const activeMobileItem = items[mobileIndex];

  return (
    <section
      id="industries"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAFBFD] to-[#F4F6F9] scroll-mt-24 py-12 sm:py-14 lg:py-20"
    >
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-8 sm:mb-10"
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
        <div className="sm:hidden max-w-xs mx-auto">
          {activeMobileItem && (
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMobileItem.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                >
                  <IndustryCard item={activeMobileItem} />
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-between mt-4 px-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous Industry"
                  className="w-10 h-10 rounded-full bg-[#FDECE2] hover:bg-[#F26B21] text-[#0D2B45] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <span className="text-xs font-semibold text-[#0D2B45]">
                  {mobileIndex + 1} / {items.length}
                </span>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next Industry"
                  className="w-10 h-10 rounded-full bg-[#FDECE2] hover:bg-[#F26B21] text-[#0D2B45] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Tablet & Desktop View: 4x2 Grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: reduce ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (idx % 4) * 0.06 }}
              whileHover={reduce ? undefined : { y: -5 }}
            >
              <IndustryCard item={item} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

