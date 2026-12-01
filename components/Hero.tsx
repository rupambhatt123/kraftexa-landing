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
      className="relative w-full overflow-hidden bg-[#FDF9F6] flex flex-col lg:block lg:h-[42vw] lg:min-h-[520px]"
    >
      {/* Right-side background image, fading into the left */}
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
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="relative z-10 px-5 sm:px-8 pt-10 lg:pt-[5.6vw] lg:px-0 lg:pl-[6%] lg:max-w-[52%]"
      >
        <div className="flex items-center gap-4 lg:gap-[1.6vw] mb-4 lg:mb-[2.4vw]">
          <span className="text-xs lg:text-[1.15vw] font-semibold tracking-[0.25em] text-[#1E3A5F] uppercase whitespace-nowrap">
            {data.badge}
          </span>
          <span className="h-[2px] w-20 lg:w-[7.4vw] bg-[#E88456] shrink-0" />
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-[4vw] font-semibold text-[#1E3A5F] leading-[1.18] tracking-tight mb-4 lg:mb-[2vw] lg:max-w-[44vw]">
          {data.titleLine1} {data.titleLine2} <br />
          <span className="italic font-semibold text-[#E88456]">
            {data.titleHighlight}
          </span>
        </h1>

        <p className="text-[#4A5568] text-base lg:text-[1.25vw] leading-relaxed lg:leading-[1.55] max-w-md lg:max-w-[34.5vw]">
          {data.description}
        </p>
      </motion.div>

      {/* Showcase cards, bottom right */}
      <div className="relative z-20 px-5 sm:px-8 py-8 lg:p-0 lg:absolute lg:left-[46.3%] lg:right-[2.1%] lg:bottom-[5.2%]">
        <div className="grid grid-cols-3 gap-3 lg:gap-[1vw] w-full">
          {data.showcaseCards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 + idx * 0.12 }}
              whileHover={{ y: -5 }}
              className={`aspect-[9/8] rounded-2xl lg:rounded-[1.6vw] border-[3px] lg:border-[0.25vw] border-white shadow-lg overflow-hidden ${card.bgClass}`}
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