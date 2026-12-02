"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Box,
  ShoppingBag,
  Utensils,
  Disc,
  Layers,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  KraftexaProductsVariant,
  ProductIconType,
  ProductItemData,
} from "@/types/websiteData";

interface ProductsSectionProps {
  data: KraftexaProductsVariant;
}

function renderProductIcon(icon: ProductIconType) {
  switch (icon) {
    case "box":
      return <Box className="w-6 h-6 text-[#0D2B45]" />;
    case "bag":
      return <ShoppingBag className="w-6 h-6 text-[#0D2B45]" />;
    case "utensils":
      return <Utensils className="w-6 h-6 text-[#0D2B45]" />;
    case "roll":
      return <Disc className="w-6 h-6 text-[#0D2B45]" />;
    case "layers":
      return <Layers className="w-6 h-6 text-[#0D2B45]" />;
  }
}

function ProductCard({ product }: { product: ProductItemData }) {
  return (
    <div className="group bg-white rounded-2xl border-2 border-[#E9ECF0] p-4 flex flex-col items-center text-center shadow-[0_2px_10px_rgba(15,42,71,0.05)] hover:shadow-[0_12px_30px_rgba(15,42,71,0.12)] transition-shadow duration-300 h-full">
      <div className="relative w-full h-44 sm:h-48 lg:h-52 rounded-xl bg-[#FAF8F6] overflow-hidden flex items-center justify-center mb-4">
        <div className="absolute -top-8 -right-8 w-36 h-36 rounded-full bg-[#FDECE2]" />
        <img
          src={product.image}
          alt={product.title}
          className="relative z-10 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#FDF2EC] flex items-center justify-center mb-2.5 [&>svg]:w-5 [&>svg]:h-5">
        {renderProductIcon(product.icon)}
      </div>

      <h3 className="font-serif text-base sm:text-lg font-bold text-[#0D2B45] leading-snug mb-2.5">
        {product.title}
      </h3>

      <span className="h-[2.5px] w-8 rounded-full bg-[#F27A24]" />
    </div>
  );
}

export default function ProductsSection({ data }: ProductsSectionProps) {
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

  const activeMobileProduct = items[mobileIndex];

  return (
    <section
      id="products"
      className="relative w-full overflow-hidden bg-white scroll-mt-24 py-12 sm:py-14 lg:py-20"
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
          {activeMobileProduct && (
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMobileProduct.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                >
                  <ProductCard product={activeMobileProduct} />
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-between mt-4 px-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous Product"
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
                  aria-label="Next Product"
                  className="w-10 h-10 rounded-full bg-[#FDECE2] hover:bg-[#F26B21] text-[#0D2B45] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Tablet & Desktop View: Grid */}
        <div className="hidden sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {items.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: reduce ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              whileHover={reduce ? undefined : { y: -5 }}
              className="h-full"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

