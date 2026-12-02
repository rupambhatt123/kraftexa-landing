"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  User,
  Layers,
  MessageSquare,
  ChevronDown,
} from "lucide-react";
import { KraftexaContactVariant } from "@/types/websiteData";

interface ContactSectionProps {
  data: KraftexaContactVariant;
}

export default function ContactSection({ data }: ContactSectionProps) {
  const reduce = useReducedMotion();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAFBFD] to-[#F4F6F9] scroll-mt-24 py-12 sm:py-14 lg:py-20"
    >
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: reduce ? 0 : -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 sm:gap-4 mb-3">
              <span className="h-[2px] w-12 sm:w-16 bg-[#F27A24]" />
              <span className="text-xs font-bold tracking-[0.28em] text-[#0D2B45] uppercase whitespace-nowrap">
                {data.badge}
              </span>
              <span className="h-[2px] w-12 sm:w-16 bg-[#F27A24]" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D2B45] leading-[1.15] tracking-tight mb-3.5">
              {data.titleLine1} <br />
              <span className="text-[#F27A24]">{data.titleHighlight}</span>
            </h2>

            <p className="text-[#2D3748] text-sm sm:text-base leading-relaxed mb-6 max-w-md">
              {data.description}
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3.5 sm:gap-4">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#FDECE2] flex items-center justify-center text-[#0D2B45] shrink-0 [&>svg]:w-5 [&>svg]:h-5">
                  <MapPin />
                </div>
                <div>
                  <h3 className="font-serif text-sm sm:text-base font-bold text-[#0D2B45]">
                    {data.info.location.label}
                  </h3>
                  <p className="text-[#2D3748] text-xs sm:text-sm">
                    {data.info.location.value}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 sm:gap-4">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#FDECE2] flex items-center justify-center text-[#0D2B45] shrink-0 [&>svg]:w-5 [&>svg]:h-5">
                  <Phone />
                </div>
                <div>
                  <h3 className="font-serif text-sm sm:text-base font-bold text-[#0D2B45]">
                    {data.info.phone.label}
                  </h3>
                  <a
                    href={data.info.phone.href}
                    className="text-[#2D3748] hover:text-[#F27A24] text-xs sm:text-sm transition-colors"
                  >
                    {data.info.phone.display}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5 sm:gap-4">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#FDECE2] flex items-center justify-center text-[#0D2B45] shrink-0 [&>svg]:w-5 [&>svg]:h-5">
                  <Mail />
                </div>
                <div>
                  <h3 className="font-serif text-sm sm:text-base font-bold text-[#0D2B45]">
                    {data.info.email.label}
                  </h3>
                  <a
                    href={data.info.email.href}
                    className="text-[#2D3748] hover:text-[#F27A24] text-xs sm:text-sm transition-colors"
                  >
                    {data.info.email.display}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, x: reduce ? 0 : 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 bg-white rounded-2xl border-2 border-[#E9ECF0] p-5 sm:p-7 lg:p-8 shadow-[0_2px_10px_rgba(15,42,71,0.05)]"
          >
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0D2B45] mb-1.5">
              {data.form.title}
            </h3>
            <span className="block h-[2.5px] w-12 bg-[#F27A24] mb-5" />

            <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                <div className="relative">
                  <User className="w-4 h-4 text-[#0D2B45] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder={data.form.placeholders.name}
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full pl-10 pr-3.5 py-2.5 sm:py-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-[#0D2B45] placeholder:text-slate-400 focus:outline-none focus:border-[#F27A24]"
                  />
                </div>

                <div className="relative">
                  <Mail className="w-4 h-4 text-[#0D2B45] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder={data.form.placeholders.email}
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full pl-10 pr-3.5 py-2.5 sm:py-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-[#0D2B45] placeholder:text-slate-400 focus:outline-none focus:border-[#F27A24]"
                  />
                </div>
              </div>

              <div className="relative">
                <Phone className="w-4 h-4 text-[#0D2B45] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  placeholder={data.form.placeholders.phone}
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full pl-10 pr-3.5 py-2.5 sm:py-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-[#0D2B45] placeholder:text-slate-400 focus:outline-none focus:border-[#F27A24]"
                />
              </div>

              <div className="relative">
                <Layers className="w-4 h-4 text-[#0D2B45] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <select
                  value={formData.service}
                  onChange={(e) =>
                    setFormData({ ...formData, service: e.target.value })
                  }
                  className="w-full appearance-none pl-10 pr-10 py-2.5 sm:py-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-[#0D2B45] bg-white focus:outline-none focus:border-[#F27A24]"
                >
                  <option value="">{data.form.placeholders.service}</option>
                  {data.form.serviceOptions.map((srv) => (
                    <option key={srv} value={srv}>
                      {srv}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-600 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>

              <div className="relative">
                <MessageSquare className="w-4 h-4 text-[#0D2B45] absolute left-3.5 top-3.5" />
                <textarea
                  rows={3}
                  placeholder={data.form.placeholders.message}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full pl-10 pr-3.5 py-2.5 sm:py-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-[#0D2B45] placeholder:text-slate-400 focus:outline-none focus:border-[#F27A24]"
                />
              </div>

              <div className="pt-1.5 flex flex-col items-center gap-2">
                <motion.button
                  type="submit"
                  whileHover={reduce ? undefined : { scale: 1.02 }}
                  whileTap={reduce ? undefined : { scale: 0.98 }}
                  className="bg-[#F27A24] hover:bg-[#dc6a18] text-white font-semibold text-xs sm:text-sm px-8 py-3 rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  {data.form.submitButtonText}
                </motion.button>

                {submitted && (
                  <p className="text-xs sm:text-sm font-medium text-emerald-700">
                    {data.form.successMessage}
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

