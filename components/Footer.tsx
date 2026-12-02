"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight, MapPin, Phone, Mail, PackageOpen } from "lucide-react";
import { KraftexaFooterVariant } from "@/types/websiteData";

interface FooterProps {
  data: KraftexaFooterVariant & { poweredByUrl?: string };
  brandName: string;
  tagline: string;
  logo?: string;
  logoAlt?: string;
  showBrandText?: boolean;
  poweredByHref?: string;
}

export default function Footer({
  data,
  brandName,
  tagline,
  logo,
  logoAlt,
  showBrandText = false,
  poweredByHref = "https://lestow.com",
}: FooterProps) {
  const [logoError, setLogoError] = useState(false);

  const resolvedLogo = data.logo || logo || "/logo.webp";
  const lestowUrl = data.poweredByUrl || poweredByHref;
  const cleanPhone = data.phone.replace(/[^\d+]/g, "");

  const renderCopyright = () => {
    const match = data.copyright.match(/Powered By Lestow\.?/i);
    if (!match) {
      return <span>{data.copyright}</span>;
    }

    const [before, after] = data.copyright.split(match[0]);
    return (
      <p>
        {before}Powered By{" "}
        <a
          href={lestowUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#0D2B45] hover:text-[#F27A24] underline-offset-4 hover:underline transition-colors"
        >
          Lestow
        </a>
        {match[0].endsWith(".") ? "." : ""}
        {after}
      </p>
    );
  };

  return (
    <footer className="w-full bg-[#FAFBFD] border-t border-slate-200/80 pt-10 sm:pt-12 lg:pt-[2.4vw] pb-6 sm:pb-8 lg:pb-[1.6vw]">
      <div className="w-full px-4 sm:px-8 lg:px-[3.2vw]">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-4 gap-y-6 sm:gap-8 lg:gap-[1.8vw] pb-7 sm:pb-9 lg:pb-[2vw] border-b border-slate-200">
          {/* Brand Summary */}
          <div className="col-span-2 lg:col-span-4 pr-0 lg:pr-[1vw]">
            <Link
              href="#home"
              className="inline-flex items-center gap-2.5 sm:gap-3 mb-3 lg:mb-[0.8vw] group"
            >
              {resolvedLogo && !logoError ? (
                <div className="h-11 sm:h-14 lg:h-16 max-w-[165px] sm:max-w-[210px] lg:max-w-[250px] flex items-center justify-start overflow-hidden shrink-0 group-hover:scale-[1.02] transition-transform">
                  <img
                    src={resolvedLogo}
                    alt={logoAlt || brandName}
                    onError={() => setLogoError(true)}
                    className="h-full w-auto object-contain object-left"
                  />
                </div>
              ) : (
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-[#0D2B45]/5 flex items-center justify-center text-[#F27A24] shrink-0">
                  <PackageOpen className="w-6 h-6 sm:w-8 sm:h-8 stroke-[2]" />
                </div>
              )}

              {showBrandText && (
                <div className="flex flex-col min-w-0">
                  <span className="text-xl sm:text-2xl lg:text-[1.5vw] font-extrabold tracking-tight text-[#0D2B45] leading-none truncate">
                    {brandName}
                  </span>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="h-[1.5px] w-3 bg-[#F27A24]" />
                    <span className="text-[9px] font-bold tracking-[0.18em] text-[#0D2B45] uppercase truncate">
                      {tagline}
                    </span>
                    <span className="h-[1.5px] w-3 bg-[#F27A24]" />
                  </div>
                </div>
              )}
            </Link>

            <p className="text-[#2D3748] text-xs sm:text-sm lg:text-[0.95vw] leading-relaxed lg:leading-[1.55] max-w-xs lg:max-w-[24vw]">
              {data.about}
            </p>
          </div>

          {/* Quick Links (Side-by-side left on mobile) */}
          <div className="col-span-1 lg:col-span-2 lg:border-l lg:border-slate-200 lg:pl-[1.6vw]">
            <h3 className="font-serif text-base sm:text-xl lg:text-[1.3vw] font-bold text-[#0D2B45] mb-1.5 lg:mb-[0.4vw]">
              {data.quickLinksTitle}
            </h3>
            <span className="block h-[2.5px] w-9 lg:w-[2.4vw] bg-[#F27A24] mb-3.5 lg:mb-[1vw]" />
            <ul className="space-y-2 lg:space-y-[0.55vw]">
              {data.quickLinks.map((link) => (
                <li key={link.title}>
                  <a
                    href={link.path}
                    className="inline-flex items-center gap-1.5 text-[#2D3748] hover:text-[#F27A24] text-xs sm:text-sm lg:text-[0.92vw] transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#F27A24] shrink-0" />
                    <span>{link.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries (Side-by-side right on mobile) */}
          <div className="col-span-1 lg:col-span-3 border-l border-slate-200 pl-3.5 sm:pl-5 lg:pl-[1.6vw]">
            <h3 className="font-serif text-base sm:text-xl lg:text-[1.3vw] font-bold text-[#0D2B45] mb-1.5 lg:mb-[0.4vw]">
              {data.industriesTitle}
            </h3>
            <span className="block h-[2.5px] w-9 lg:w-[2.4vw] bg-[#F27A24] mb-3.5 lg:mb-[1vw]" />
            <ul className="space-y-2 lg:space-y-[0.55vw]">
              {data.industries.map((ind) => (
                <li key={ind.title}>
                  <a
                    href={ind.path}
                    className="inline-flex items-start sm:items-center gap-1.5 text-[#2D3748] hover:text-[#F27A24] text-xs sm:text-sm lg:text-[0.92vw] transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#F27A24] shrink-0 mt-0.5 sm:mt-0" />
                    <span>{ind.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in Touch */}
          <div className="col-span-2 lg:col-span-3 lg:border-l lg:border-slate-200 lg:pl-[1.6vw]">
            <h3 className="font-serif text-lg sm:text-xl lg:text-[1.3vw] font-bold text-[#0D2B45] mb-1.5 lg:mb-[0.4vw]">
              {data.contactTitle}
            </h3>
            <span className="block h-[2.5px] w-9 lg:w-[2.4vw] bg-[#F27A24] mb-3.5 lg:mb-[1vw]" />

            <div className="space-y-2.5 sm:space-y-3 lg:space-y-[0.75vw] text-xs sm:text-sm lg:text-[0.92vw] text-[#2D3748]">
              <div className="flex items-start gap-2.5 lg:gap-[0.7vw]">
                <div className="w-8 h-8 lg:w-[2.1vw] lg:h-[2.1vw] rounded-lg bg-[#FDECE2] flex items-center justify-center text-[#0D2B45] shrink-0 mt-0.5 [&>svg]:w-4 [&>svg]:h-4">
                  <MapPin />
                </div>
                <span>{data.address}</span>
              </div>

              <a
                href={`tel:${cleanPhone}`}
                className="flex items-center gap-2.5 lg:gap-[0.7vw] hover:text-[#F27A24] transition-colors group"
              >
                <div className="w-8 h-8 lg:w-[2.1vw] lg:h-[2.1vw] rounded-lg bg-[#FDECE2] flex items-center justify-center text-[#0D2B45] group-hover:bg-[#F27A24] group-hover:text-white transition-colors shrink-0 [&>svg]:w-4 [&>svg]:h-4">
                  <Phone />
                </div>
                <span>{data.phone}</span>
              </a>

              <a
                href={`mailto:${data.email}`}
                className="flex items-center gap-2.5 lg:gap-[0.7vw] hover:text-[#F27A24] transition-colors group break-all"
              >
                <div className="w-8 h-8 lg:w-[2.1vw] lg:h-[2.1vw] rounded-lg bg-[#FDECE2] flex items-center justify-center text-[#0D2B45] group-hover:bg-[#F27A24] group-hover:text-white transition-colors shrink-0 [&>svg]:w-4 [&>svg]:h-4">
                  <Mail />
                </div>
                <span>{data.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-4 sm:pt-5 lg:pt-[1.1vw] text-xs sm:text-sm lg:text-[0.88vw] text-[#2D3748]">
          {renderCopyright()}
        </div>
      </div>
    </footer>
  );
}
