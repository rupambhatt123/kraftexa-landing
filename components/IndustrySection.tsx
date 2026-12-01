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
    <div className="group relative bg-white rounded-2xl lg:rounded-[1vw] border-2 border-[#E9ECF0] overflow-hidden min-h-[185px] sm:min-h-[195px] lg:min-h-0 lg:h-[13.5vw] flex items-center shadow-[0_2px_10px_rgba(15,42,71,0.05)] hover:shadow-[0_12px_30px_rgba(15,42,71,0.12)] transition-shadow duration-300 w-full">
      <div className="relative z-20 w-[56%] p-4 sm:p-5 lg:p-[1.2vw]">
        <div className="w-11 h-11 sm:w-12 sm:h-12 lg:w-[3.4vw] lg:h-[3.4vw] rounded-xl lg:rounded-[0.9vw] bg-[#FDF2EC] flex items-center justify-center mb-3 lg:mb-[0.8vw] [&>svg]:w-5 [&>svg]:h-5 lg:[&>svg]:w-[1.7vw] lg:[&>svg]:h-[1.7vw]">
          {renderIndustryIcon(item.icon)}
        </div>

        <h3 className="font-serif text-base sm:text-lg lg:text-[1.28vw] font-bold text-[#0D2B45] leading-snug mb-2.5 lg:mb-[0.7vw]">
          {item.title}
        </h3>

        <span className="block h-[2.5px] w-7 lg:h-[0.16vw] lg:w-[2vw] rounded-full bg-[#F27A24]" />
      </div>

      <div className="relative w-[48%] h-full min-h-[185px] sm:min-h-[195px] lg:min-h-0 lg:h-[13.5vw] -ml-4 overflow-hidden rounded-l-[48px]">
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
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAFBFD] to-[#F4F6F9] scroll-mt-24 py-10 sm:py-12 lg:py-[2.2vw] lg:min-h-[calc(100vh-6rem)] lg:flex lg:items-center"
    >
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-[3.2vw]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl lg:max-w-[62vw] mx-auto mb-7 sm:mb-9 lg:mb-[1.8vw]"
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
                  className="w-10 h-10 rounded-full bg-[#FDECE2] hover:bg-[#F27A24] text-[#0D2B45] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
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
                  className="w-10 h-10 rounded-full bg-[#FDECE2] hover:bg-[#F27A24] text-[#0D2B45] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Tablet & Desktop View: 4x2 Grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-x-[1.3vw] lg:gap-y-[1.1vw]">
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

