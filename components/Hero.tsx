"use client";

import React from "react";
import { motion } from "framer-motion";
import { KraftexaHeroVariant } from "@/types/websiteData";

interface HeroProps {
  data: KraftexaHeroVariant;
}

export default function Hero({ data }: HeroProps) {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#FDF9F6] scroll-mt-24 flex flex-col lg:block lg:h-[42vw] lg:min-h-[520px]"
    >
      {/* Mobile subtle background image with soft fade so text & cards stay sharp */}
      <div className="lg:hidden absolute inset-x-0 top-0 h-56 pointer-events-none select-none overflow-hidden">
        <img
          src={data.backgroundImage}
          alt={data.backgroundAlt}
          className="w-full h-full object-cover object-[65%_25%] opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FDF9F6]/40 via-[#FDF9F6]/80 to-[#FDF9F6]" />
      </div>

      {/* Desktop right-side background image */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[64%] pointer-events-none select-none">
        <img
          src={data.backgroundImage}
          alt={data.backgroundAlt}
          className="w-full h-full object-cover object-[60%_center]"
        />
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#FDF9F6] to-transparent" />
      </div>

      {/* Left typography */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="relative z-10 px-4 sm:px-8 pt-7 sm:pt-10 lg:pt-[5.6vw] lg:px-0 lg:pl-[6%] lg:max-w-[52%]"
      >
        <div className="flex items-center gap-2.5 sm:gap-4 lg:gap-[1.6vw] mb-2.5 sm:mb-4 lg:mb-[2.4vw]">
          <span className="text-[10px] sm:text-xs lg:text-[1.15vw] font-semibold tracking-[0.2em] sm:tracking-[0.25em] text-[#1E3A5F] uppercase whitespace-nowrap">
            {data.badge}
          </span>
          <span className="h-[2px] w-10 sm:w-20 lg:w-[7.4vw] bg-[#E88456] shrink-0" />
        </div>

        <h1 className="font-serif text-[32px] sm:text-5xl lg:text-[4vw] font-semibold text-[#1E3A5F] leading-[1.15] tracking-tight mb-3 sm:mb-4 lg:mb-[2vw] lg:max-w-[44vw]">
          {data.titleLine1} {data.titleLine2}{" "}
          <span className="block sm:inline italic font-semibold text-[#E88456] mt-0.5 sm:mt-0">
            {data.titleHighlight}
          </span>
        </h1>

        <p className="text-[#4A5568] text-[13.5px] sm:text-base lg:text-[1.25vw] leading-relaxed lg:leading-[1.55] max-w-full sm:max-w-md lg:max-w-[34.5vw]">
          {data.description}
        </p>
      </motion.div>

      {/* Showcase cards */}
      <div className="relative z-20 px-4 sm:px-8 pt-4 pb-7 sm:pt-6 sm:pb-8 lg:p-0 lg:absolute lg:left-[47.8%] lg:right-[1.2%] lg:bottom-[2.8%]">
        <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:gap-[1vw] w-full">
          {data.showcaseCards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 + idx * 0.12 }}
              whileHover={{ y: -5 }}
              className={`aspect-square sm:aspect-[9/8] rounded-xl sm:rounded-2xl lg:rounded-[1.6vw] border-2 sm:border-[3px] lg:border-[0.25vw] border-white shadow-md sm:shadow-lg overflow-hidden ${card.bgClass}`}
            >
              <img
                src={card.src}
                alt={card.title}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
