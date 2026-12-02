"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  PackageOpen,
  Layers,
  Box,
  ShoppingBag,
  Leaf,
  Boxes,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  KraftexaServicesVariant,
  ServiceIconType,
  ServiceItemData,
} from "@/types/websiteData";

interface ServicesSectionProps {
  data: KraftexaServicesVariant;
}

function renderServiceIcon(icon: ServiceIconType) {
  const common = { strokeWidth: 1.6 };
  switch (icon) {
    case "package-open":
      return <PackageOpen {...common} />;
    case "layers":
      return <Layers {...common} />;
    case "box":
      return <Box {...common} />;
    case "bag":
      return <ShoppingBag {...common} />;
    case "leaf":
      return <Leaf {...common} />;
    case "bulk":
      return <Boxes {...common} />;
    case "gear":
      return <Settings {...common} />;
  }
}

const PHOTO_SHAPE_CLASS =
  "rounded-2xl lg:rounded-[1vw] overflow-hidden bg-[#FDF9F6]";

function ServiceCard({ service }: { service: ServiceItemData }) {
  return (
    <div className="group relative bg-white rounded-2xl lg:rounded-[1vw] border-2 border-[#E9ECF0] overflow-hidden min-h-[210px] sm:min-h-[220px] lg:min-h-[15.2vw] h-full shadow-[0_2px_10px_rgba(15,42,71,0.05)] hover:shadow-[0_12px_30px_rgba(15,42,71,0.12)] transition-shadow duration-300 w-full flex flex-col justify-between">
      {/* Text column with safe right clearance so text never overflows */}
      <div className="relative z-20 flex flex-col p-4 sm:p-5 lg:p-[1.2vw] pr-[42%] sm:pr-[43%] lg:pr-[42%]">
        <div className="w-10 h-10 sm:w-11 sm:h-11 lg:w-[3.1vw] lg:h-[3.1vw] rounded-xl lg:rounded-[0.85vw] bg-[#FDEBDD] flex items-center justify-center shrink-0 text-[#0D2B45] [&>svg]:w-5 [&>svg]:h-5 lg:[&>svg]:w-[1.6vw] lg:[&>svg]:h-[1.6vw]">
          {renderServiceIcon(service.icon)}
        </div>

        <h3 className="font-serif text-sm sm:text-base lg:text-[1.22vw] font-bold text-[#0D2B45] leading-[1.2] mt-2.5 lg:mt-[0.7vw] break-words">
          {service.title}
        </h3>

        <span className="block h-[2.5px] w-6 lg:h-[0.15vw] lg:w-[1.8vw] bg-[#F26B21] mt-1.5 mb-1.5 lg:mt-[0.45vw] lg:mb-[0.45vw] shrink-0" />

        <p className="text-[11px] sm:text-xs lg:text-[0.82vw] text-[#2D3748] leading-snug lg:leading-[1.4] break-words line-clamp-4">
          {service.description}
        </p>
      </div>

      {/* Uniform-shape photo frame anchored cleanly without overlapping text */}
      <div
        className={`pointer-events-none select-none absolute right-2.5 bottom-2.5 lg:right-[0.75vw] lg:bottom-[0.75vw] w-[36%] sm:w-[37%] lg:w-[38%] aspect-[4/3] ${PHOTO_SHAPE_CLASS}`}
      >
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          style={{
            maskImage:
              "radial-gradient(ellipse 88% 88% at 50% 50%, black 65%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 88% 88% at 50% 50%, black 65%, transparent 100%)",
          }}
        />
      </div>
    </div>
  );
}

export default function ServicesSection({ data }: ServicesSectionProps) {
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
      id="services"
      className="relative w-full overflow-hidden bg-[#FCFCFD] scroll-mt-24 py-10 sm:py-12 lg:py-[2.2vw] lg:min-h-[calc(100vh-6rem)] lg:flex lg:items-center"
    >
      {/* Soft background wash */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none select-none bg-gradient-to-b from-white via-[#FBFBFC] to-[#F6F7F9]"
      />

      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-[3.2vw]">
        {/* ---------- Header ---------- */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mx-auto mb-7 sm:mb-9 lg:mb-[1.8vw]"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-4 lg:gap-[2.4vw] mb-2.5 sm:mb-3 lg:mb-[0.8vw]">
            <span className="h-[2px] w-10 sm:w-14 lg:w-[6.5vw] bg-[#F26B21]" />
            <span className="text-[11px] sm:text-xs lg:text-[1.15vw] font-bold tracking-[0.28em] lg:tracking-[0.38em] text-[#0D2B45] uppercase whitespace-nowrap">
              {data.badge}
            </span>
            <span className="h-[2px] w-10 sm:w-14 lg:w-[6.5vw] bg-[#F26B21]" />
          </div>

          <h2 className="font-serif text-[1.75rem] sm:text-4xl lg:text-[3.1vw] font-bold text-[#0D2B45] leading-[1.14] tracking-tight mb-2 sm:mb-2.5 lg:mb-[0.65vw]">
            {data.title}{" "}
            <span className="text-[#F26B21]">{data.titleHighlight}</span>
          </h2>

          <p className="text-[#2D3748] text-xs sm:text-sm lg:text-[1.05vw] leading-relaxed lg:leading-[1.5] max-w-2xl lg:max-w-[62vw] mx-auto">
            {data.description}
          </p>
        </motion.div>

        {/* ---------- Phone View: Single Card Front + Arrow Slide ---------- */}
        <div className="sm:hidden max-w-sm mx-auto">
          {activeMobileItem && (
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMobileItem.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                >
                  <ServiceCard service={activeMobileItem} />
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-between mt-4 px-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous Service"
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
                  aria-label="Next Service"
                  className="w-10 h-10 rounded-full bg-[#FDECE2] hover:bg-[#F26B21] text-[#0D2B45] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ---------- Tablet & Desktop: 4 x 2 grid ---------- */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-x-[1.3vw] lg:gap-y-[1.1vw]">
          {items.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: reduce ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (idx % 4) * 0.07 }}
              whileHover={reduce ? undefined : { y: -4 }}
              className="h-full"
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

