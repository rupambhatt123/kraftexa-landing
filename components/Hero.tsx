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
      className="relative w-full overflow-hidden bg-[#FDF9F6] scroll-mt-24 py-10 sm:py-12 lg:py-16"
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
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[62%] pointer-events-none select-none">
        <img
          src={data.backgroundImage}
          alt={data.backgroundAlt}
          className="w-full h-full object-cover object-[60%_center]"
        />
        <div className="absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-[#FDF9F6] via-[#FDF9F6]/75 to-transparent" />
      </div>

      {/* Consistent 1440px container matching AboutSection */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-10 lg:min-h-[480px] xl:min-h-[540px]">
        {/* Left typography */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="w-full lg:max-w-[50%] lg:self-center"
        >
          <div className="flex items-center gap-3 sm:gap-4 mb-3.5 lg:mb-5">
            <span className="text-xs font-bold tracking-[0.25em] text-[#1E3A5F] uppercase whitespace-nowrap">
              {data.badge}
            </span>
            <span className="h-[2px] w-14 sm:w-20 bg-[#E88456] shrink-0" />
          </div>

          <h1 className="font-serif text-[32px] sm:text-4xl lg:text-[46px] xl:text-[52px] font-bold text-[#1E3A5F] leading-[1.15] tracking-tight mb-4 lg:mb-5">
            {data.titleLine1} {data.titleLine2}{" "}
            <span className="block sm:inline italic font-semibold text-[#E88456] mt-0.5 sm:mt-0">
              {data.titleHighlight}
            </span>
          </h1>

          <p className="text-[#4A5568] text-sm sm:text-base leading-relaxed max-w-md lg:max-w-lg">
            {data.description}
          </p>
        </motion.div>

        {/* Showcase cards inside 1440px right edge */}
        <div className="w-full lg:max-w-[44%] pb-1">
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 lg:gap-4 w-full">
            {data.showcaseCards.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2 + idx * 0.12 }}
                whileHover={{ y: -5 }}
                className={`aspect-square sm:aspect-[9/8] rounded-xl sm:rounded-2xl border-[3px] border-white shadow-lg overflow-hidden ${card.bgClass}`}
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
      </div>
    </section>
  );
}

