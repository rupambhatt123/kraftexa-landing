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
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAFBFD] to-[#F4F6F9] scroll-mt-24 py-10 sm:py-12 lg:py-[2.2vw] lg:min-h-[calc(100vh-6rem)] lg:flex lg:items-center"
    >
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-[3.2vw]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-9 lg:gap-[2.4vw] items-center">
          {/* Left Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: reduce ? 0 : -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 sm:gap-4 lg:gap-[1.5vw] mb-2.5 sm:mb-3 lg:mb-[1vw]">
              <span className="h-[2px] w-10 sm:w-14 lg:w-[6.5vw] bg-[#F27A24]" />
              <span className="text-[11px] sm:text-xs lg:text-[1.15vw] font-bold tracking-[0.28em] lg:tracking-[0.38em] text-[#0D2B45] uppercase whitespace-nowrap">
                {data.badge}
              </span>
              <span className="h-[2px] w-10 sm:w-14 lg:w-[6.5vw] bg-[#F27A24]" />
            </div>

            <h2 className="font-serif text-[1.75rem] sm:text-4xl lg:text-[3.1vw] font-bold text-[#0D2B45] leading-[1.14] tracking-tight mb-2.5 sm:mb-3.5 lg:mb-[1vw]">
              {data.titleLine1} <br />
              <span className="text-[#F27A24]">{data.titleHighlight}</span>
            </h2>

            <p className="text-[#2D3748] text-xs sm:text-sm lg:text-[1vw] leading-relaxed lg:leading-[1.55] mb-5 sm:mb-6 lg:mb-[1.8vw] max-w-md lg:max-w-[34vw]">
              {data.description}
            </p>

            <div className="space-y-3.5 sm:space-y-4 lg:space-y-[1.1vw]">
              <div className="flex items-center gap-3 sm:gap-4 lg:gap-[1vw]">
                <div className="w-11 h-11 sm:w-12 sm:h-12 lg:w-[3.4vw] lg:h-[3.4vw] rounded-xl lg:rounded-[0.9vw] bg-[#FDECE2] flex items-center justify-center text-[#0D2B45] shrink-0 [&>svg]:w-5 [&>svg]:h-5 lg:[&>svg]:w-[1.6vw] lg:[&>svg]:h-[1.6vw]">
                  <MapPin />
                </div>
                <div>
                  <h3 className="font-serif text-sm sm:text-base lg:text-[1.15vw] font-bold text-[#0D2B45]">
                    {data.info.location.label}
                  </h3>
                  <p className="text-[#2D3748] text-xs sm:text-sm lg:text-[0.92vw]">
                    {data.info.location.value}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 lg:gap-[1vw]">
                <div className="w-11 h-11 sm:w-12 sm:h-12 lg:w-[3.4vw] lg:h-[3.4vw] rounded-xl lg:rounded-[0.9vw] bg-[#FDECE2] flex items-center justify-center text-[#0D2B45] shrink-0 [&>svg]:w-5 [&>svg]:h-5 lg:[&>svg]:w-[1.6vw] lg:[&>svg]:h-[1.6vw]">
                  <Phone />
                </div>
                <div>
                  <h3 className="font-serif text-sm sm:text-base lg:text-[1.15vw] font-bold text-[#0D2B45]">
                    {data.info.phone.label}
                  </h3>
                  <a
                    href={data.info.phone.href}
                    className="text-[#2D3748] hover:text-[#F27A24] text-xs sm:text-sm lg:text-[0.92vw] transition-colors"
                  >
                    {data.info.phone.display}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 lg:gap-[1vw]">
                <div className="w-11 h-11 sm:w-12 sm:h-12 lg:w-[3.4vw] lg:h-[3.4vw] rounded-xl lg:rounded-[0.9vw] bg-[#FDECE2] flex items-center justify-center text-[#0D2B45] shrink-0 [&>svg]:w-5 [&>svg]:h-5 lg:[&>svg]:w-[1.6vw] lg:[&>svg]:h-[1.6vw]">
                  <Mail />
                </div>
                <div>
                  <h3 className="font-serif text-sm sm:text-base lg:text-[1.15vw] font-bold text-[#0D2B45]">
                    {data.info.email.label}
                  </h3>
                  <a
                    href={data.info.email.href}
                    className="text-[#2D3748] hover:text-[#F27A24] text-xs sm:text-sm lg:text-[0.92vw] transition-colors"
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
            className="lg:col-span-7 bg-white rounded-2xl lg:rounded-[1.4vw] border-2 border-[#E9ECF0] p-5 sm:p-7 lg:p-[2.2vw] shadow-[0_2px_10px_rgba(15,42,71,0.05)]"
          >
            <h3 className="font-serif text-xl sm:text-2xl lg:text-[1.75vw] font-bold text-[#0D2B45] mb-1.5 lg:mb-[0.4vw]">
              {data.form.title}
            </h3>
            <span className="block h-[2.5px] w-12 lg:w-[3.5vw] bg-[#F27A24] mb-4 sm:mb-5 lg:mb-[1.4vw]" />

            <form
              onSubmit={handleSubmit}
              className="space-y-3 sm:space-y-3.5 lg:space-y-[0.9vw]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5 lg:gap-[0.9vw]">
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
                    className="w-full pl-10 pr-3.5 py-2.5 sm:py-3 lg:py-[0.75vw] rounded-xl border border-slate-200 text-xs sm:text-sm lg:text-[0.95vw] text-[#0D2B45] placeholder:text-slate-400 focus:outline-none focus:border-[#F27A24]"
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
                    className="w-full pl-10 pr-3.5 py-2.5 sm:py-3 lg:py-[0.75vw] rounded-xl border border-slate-200 text-xs sm:text-sm lg:text-[0.95vw] text-[#0D2B45] placeholder:text-slate-400 focus:outline-none focus:border-[#F27A24]"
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
                  className="w-full pl-10 pr-3.5 py-2.5 sm:py-3 lg:py-[0.75vw] rounded-xl border border-slate-200 text-xs sm:text-sm lg:text-[0.95vw] text-[#0D2B45] placeholder:text-slate-400 focus:outline-none focus:border-[#F27A24]"
                />
              </div>

              <div className="relative">
                <Layers className="w-4 h-4 text-[#0D2B45] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <select
                  value={formData.service}
                  onChange={(e) =>
                    setFormData({ ...formData, service: e.target.value })
                  }
                  className="w-full appearance-none pl-10 pr-10 py-2.5 sm:py-3 lg:py-[0.75vw] rounded-xl border border-slate-200 text-xs sm:text-sm lg:text-[0.95vw] text-[#0D2B45] bg-white focus:outline-none focus:border-[#F27A24]"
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
                  className="w-full pl-10 pr-3.5 py-2.5 sm:py-3 lg:py-[0.75vw] rounded-xl border border-slate-200 text-xs sm:text-sm lg:text-[0.95vw] text-[#0D2B45] placeholder:text-slate-400 focus:outline-none focus:border-[#F27A24]"
                />
              </div>

              <div className="pt-1.5 flex flex-col items-center gap-2">
                <motion.button
                  type="submit"
                  whileHover={reduce ? undefined : { scale: 1.02 }}
                  whileTap={reduce ? undefined : { scale: 0.98 }}
                  className="bg-[#F27A24] hover:bg-[#dc6a18] text-white font-semibold text-xs sm:text-sm lg:text-[1vw] px-7 sm:px-8 lg:px-[2.2vw] py-2.5 sm:py-3 lg:py-[0.75vw] rounded-xl shadow-sm transition-colors cursor-pointer"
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

