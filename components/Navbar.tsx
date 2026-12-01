"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PackageOpen, Menu, X } from "lucide-react";
import { KraftexaHeaderVariant } from "@/types/websiteData";

interface NavbarProps {
  data: KraftexaHeaderVariant;
  brandName: string;
  tagline: string;
  showBrandText?: boolean;
}

export default function Navbar({
  data,
  brandName,
  tagline,
  showBrandText = false,
}: NavbarProps) {
  const [active, setActive] = useState<string>(
    data.navLinks.find((item) => item.active)?.title ||
      data.navLinks[0]?.title ||
      "Home"
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const allSectionItems = [
      ...data.navLinks,
      ...(data.ctaButton?.path?.startsWith("#")
        ? [{ title: data.ctaButton.text, path: data.ctaButton.path }]
        : []),
    ].filter((item) => item.path.startsWith("#"));

    if (!allSectionItems.length) return;

    const handleScroll = () => {
      // Page ke bilkul top par Home active rakhein
      if (window.scrollY < 120 && allSectionItems[0]) {
        setActive(allSectionItems[0].title);
        return;
      }

      // Page ke sabse neeche pahunchne par Contact Us (aakhiri section) active rakhein
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        const lastValid = [...allSectionItems].reverse().find((item) => {
          const id = item.path.slice(1);
          return Boolean(id && document.getElementById(id));
        });
        if (lastValid) {
          setActive(lastValid.title);
          return;
        }
      }

      const triggerOffset = window.innerHeight * 0.35;
      let currentTitle = allSectionItems[0].title;

      for (const item of allSectionItems) {
        const id = item.path.slice(1);
        if (!id) continue;
        const el = document.getElementById(id);
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerOffset) {
          currentTitle = item.title;
        }
      }

      setActive(currentTitle);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [data.navLinks, data.ctaButton]);

  const isContactActive = active === data.ctaButton.text;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-20 sm:h-24 lg:h-28 flex items-center justify-between gap-2">
        {/* Brand Logo + Divider */}
        <div className="flex items-center gap-3 sm:gap-6 min-w-0">
          <Link
            href="#home"
            onClick={() => setActive(data.navLinks[0]?.title || "Home")}
            className="flex items-center gap-2.5 sm:gap-3 group min-w-0 shrink-0"
          >
            {data.logo && !logoError ? (
              <div className="h-11 sm:h-14 lg:h-16 max-w-[165px] sm:max-w-[210px] lg:max-w-[250px] flex items-center justify-start overflow-hidden group-hover:scale-[1.02] transition-transform">
                <img
                  src={data.logo}
                  alt={data.logoAlt || brandName}
                  onError={() => setLogoError(true)}
                  className="h-full w-auto object-contain object-left"
                />
              </div>
            ) : (
              <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-[#0D2B45]/5 flex items-center justify-center text-[#F27A24] shrink-0 group-hover:scale-105 transition-transform">
                <PackageOpen className="w-6 h-6 sm:w-8 sm:h-8 stroke-[2]" />
              </div>
            )}

            {showBrandText && (
              <div className="flex flex-col min-w-0">
                <span className="text-xl sm:text-2xl lg:text-[1.5vw] font-extrabold tracking-tight text-[#0D2B45] leading-none truncate">
                  {brandName}
                </span>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="h-[1.5px] w-3 bg-[#F27A24] shrink-0" />
                  <span className="text-[9px] font-bold tracking-[0.18em] text-[#0D2B45] uppercase truncate">
                    {tagline}
                  </span>
                  <span className="h-[1.5px] w-3 bg-[#F27A24] shrink-0" />
                </div>
              </div>
            )}
          </Link>

          <div className="hidden xl:block h-11 w-[1px] bg-slate-200" />
        </div>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-8">
          {data.navLinks.map((item) => {
            const isActive = active === item.title;
            return (
              <a
                key={item.title}
                href={item.path}
                onClick={() => setActive(item.title)}
                className={`relative py-2 text-[15px] whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-[#0D2B45] font-semibold"
                    : "text-slate-700 font-medium hover:text-[#0D2B45]"
                }`}
              >
                {item.title}
                {isActive && (
                  <motion.span
                    layoutId="navUnderline"
                    className="absolute left-0 right-0 bottom-0 h-[3px] rounded-full bg-[#F27A24]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Contact Button + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <motion.a
            href={data.ctaButton.path}
            onClick={() => setActive(data.ctaButton.text)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`font-medium text-xs sm:text-[15px] px-3.5 sm:px-7 py-2 sm:py-3.5 rounded-full inline-flex items-center gap-1.5 sm:gap-2.5 whitespace-nowrap shadow-sm transition-all ${
              isContactActive
                ? "bg-[#0D2B45] text-white ring-2 ring-[#F27A24] ring-offset-2"
                : "bg-[#E88456] hover:bg-[#F27A24] text-white"
            }`}
          >
            <span>{data.ctaButton.text}</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          </motion.a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 sm:p-2.5 rounded-lg border border-slate-200 text-[#0D2B45] shrink-0"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-5 py-4 space-y-2.5">
          {data.navLinks.map((item) => {
            const isActive = active === item.title;
            return (
              <a
                key={item.title}
                href={item.path}
                onClick={() => {
                  setActive(item.title);
                  setMenuOpen(false);
                }}
                className={`block py-1.5 font-medium transition-colors ${
                  isActive
                    ? "text-[#F27A24] font-semibold"
                    : "text-slate-700 hover:text-[#F27A24]"
                }`}
              >
                {item.title}
              </a>
            );
          })}
        </div>
      )}
    </motion.header>
  );
}