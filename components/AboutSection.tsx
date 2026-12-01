"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Layers, Leaf, Box } from "lucide-react";
import { AboutPillarIcon, KraftexaAboutVariant } from "@/types/websiteData";

interface AboutSectionProps {
  data: KraftexaAboutVariant;
  brandName: string;
}

function renderPillarIcon(icon: AboutPillarIcon) {
  switch (icon) {
    case "layers":
      return <Layers className="stroke-[1.6]" />;
    case "leaf":
      return <Leaf className="stroke-[1.6]" />;
    case "box":
      return <Box className="stroke-[1.6]" />;
  }
}

// Slanted left edge used by the bottom image (matches the reference)
const SLANT = "polygon(17% 0, 100% 0, 100% 100%, 0 100%)";

export default function AboutSection({ data, brandName }: AboutSectionProps) {
  const reduce = useReducedMotion();

  const brandToken = `${brandName},`;
  const hasBrandToken = data.description.includes(brandToken);
  const [beforeBrand, afterBrand] = hasBrandToken
    ? data.description.split(brandToken)
    : ["", data.description];

  const float = (delay = 0) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -8, 0] },
          transition: {
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut" as const,
            delay,
          },
        };

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-white scroll-mt-24 py-10 sm:py-12 lg:py-0 lg:min-h-[calc(100vh-6rem)] lg:flex lg:items-center"
    >
      {/* ---------- Background theme ---------- */}
      <div aria-hidden className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-[#FFFCFA] to-[#FDF3EC]" />
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(rgba(30,58,95,0.10) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage:
              "linear-gradient(to right, transparent 30%, black 75%, black 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 30%, black 75%, black 100%)",
          }}
        />
        <div className="absolute -top-24 -right-24 w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] lg:w-[28vw] lg:h-[28vw] rounded-full bg-[#F4A67C]/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] lg:w-[26vw] lg:h-[26vw] rounded-full bg-[#1E3A5F]/[0.06] blur-3xl" />
      </div>

      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-[42%_58%] gap-6 sm:gap-8 lg:gap-0 items-center">
        {/* ---------- Left collage ---------- */}
        <motion.div
          initial={{ opacity: 0, x: reduce ? 0 : -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="px-4 sm:px-8 lg:px-0 lg:pl-[3vw]"
        >
          <div className="relative mx-auto lg:mx-0 w-full max-w-[300px] sm:max-w-[390px] lg:max-w-none lg:w-[33vw] aspect-[800/740] lg:aspect-[800/780]">
            {/* Peach block, bottom left */}
            <motion.div
              {...float(1)}
              className="absolute left-0 top-[56.6%] w-[24%] h-[24%] rounded-[1rem] sm:rounded-[1.3rem] lg:rounded-[1.5vw] bg-[#F4A67C]"
            />

            {/* Navy block, right of the top image */}
            <motion.div
              {...float(0)}
              className="absolute left-[80%] top-[9.5%] w-[10.5%] h-[30%] rounded-tr-[1rem] sm:rounded-tr-[1.3rem] rounded-tl-[0.4rem] lg:rounded-tr-[1.5vw] bg-[#1E4468]"
            />

            {/* Top image */}
            <div className="absolute left-[6.5%] top-0 w-[71%] h-[74%] rounded-[1.1rem] sm:rounded-[1.5rem] lg:rounded-[2.2vw] overflow-hidden bg-white border-[3px] lg:border-[0.3vw] border-white shadow-[0_10px_40px_rgba(30,58,95,0.14)]">
              <img
                src={data.topImage.src}
                alt={data.topImage.alt}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Bottom image with slanted left edge */}
            <motion.div
              initial={{ opacity: 0, y: reduce ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="absolute left-[34.6%] top-[43.5%] w-[64%] h-[55%] drop-shadow-[0_12px_28px_rgba(30,58,95,0.18)]"
            >
              <div
                className="relative w-full h-full bg-white rounded-tr-[1.1rem] sm:rounded-tr-[1.5rem] lg:rounded-tr-[2.2vw]"
                style={{ clipPath: SLANT }}
              >
                <div
                  className="absolute inset-[4px] lg:inset-[0.3vw] overflow-hidden rounded-tr-[0.9rem] sm:rounded-tr-[1.2rem] lg:rounded-tr-[1.9vw]"
                  style={{ clipPath: SLANT }}
                >
                  <img
                    src={data.bottomImage.src}
                    alt={data.bottomImage.alt}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* ---------- Right content ---------- */}
        <motion.div
          initial={{ opacity: 0, x: reduce ? 0 : 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="px-4 sm:px-8 lg:px-0 lg:pl-[1.2vw] lg:pr-[3.5vw]"
        >
          {/* Badge */}
          <div className="flex items-center gap-3 sm:gap-4 lg:gap-[1.5vw] mb-3 sm:mb-4 lg:mb-[1.4vw]">
            <span className="text-[11px] sm:text-xs lg:text-[0.95vw] font-bold tracking-[0.26em] sm:tracking-[0.3em] text-[#1E3A5F] uppercase whitespace-nowrap">
              {data.badge}
            </span>
            <span className="h-[2px] w-14 sm:w-20 lg:w-[7.5vw] bg-[#E88456] shrink-0" />
          </div>

          {/* Heading */}
          <h2 className="font-serif text-[1.75rem] sm:text-4xl lg:text-[3.1vw] font-bold text-[#1E3A5F] leading-[1.14] tracking-tight mb-3.5 sm:mb-4 lg:mb-[1.6vw]">
            {data.titleLine1} <br />
            <span className="text-[#EE8548]">{data.titleHighlight}</span>
          </h2>

          {/* Description */}
          <p className="text-[#2D3748] text-xs sm:text-sm lg:text-[1.05vw] leading-[1.6] sm:leading-[1.65] mb-5 sm:mb-6 lg:mb-[2vw] lg:pl-[0.5vw] max-w-2xl">
            {hasBrandToken ? (
              <>
                {beforeBrand}
                <strong className="font-bold text-[#1E3A5F] uppercase">
                  {brandName}
                </strong>
                ,{afterBrand}
              </>
            ) : (
              data.description
            )}
          </p>

          {/* Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-3 lg:flex lg:items-center lg:gap-[1.4vw] lg:pl-[0.5vw]">
            {data.pillars.map((pillar, index) => (
              <React.Fragment key={pillar.id}>
                <motion.div
                  initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.25 + index * 0.1 }}
                  className="group flex items-center gap-2.5 lg:gap-[1vw]"
                >
                  <div
                    className={`w-10 h-10 sm:w-12 sm:h-12 lg:w-[3.6vw] lg:h-[3.6vw] rounded-xl lg:rounded-[1vw] flex items-center justify-center shrink-0 text-[#1E3A5F] shadow-[0_4px_14px_rgba(30,58,95,0.08)] transition-transform duration-300 group-hover:-translate-y-1 [&>svg]:w-5 [&>svg]:h-5 sm:[&>svg]:w-6 sm:[&>svg]:h-6 lg:[&>svg]:w-[1.7vw] lg:[&>svg]:h-[1.7vw] ${
                      index === 1 ? "bg-[#FDEBDF]" : "bg-[#F6F0EC]"
                    }`}
                  >
                    {renderPillarIcon(pillar.icon)}
                  </div>
                  <span className="text-xs sm:text-sm lg:text-[1.05vw] font-medium text-[#1E3A5F] leading-[1.25]">
                    {pillar.label}
                  </span>
                </motion.div>

                {index !== data.pillars.length - 1 && (
                  <span
                    aria-hidden
                    className="hidden lg:block w-px lg:h-[2.4vw] bg-[#CBD5E0] shrink-0"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

