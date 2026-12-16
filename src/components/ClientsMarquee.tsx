"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ClientItem } from "@/lib/types";
import { FadeInUp } from "./MotionPrimitives";

export function ClientsMarquee({
  clients,
  totalCount,
}: {
  clients: ClientItem[];
  totalCount: number;
}) {
  const featured = clients.filter((c) => c.logoUrl);
  const trackItems = [...featured, ...featured];

  return (
    <section
      id="clients"
      className="py-16 md:py-20 bg-slate-50 border-y border-slate-200/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10">
        <FadeInUp className="text-center">
          <p className="text-[#72b01d] text-xs sm:text-sm font-bold tracking-[0.12em] uppercase mb-2">
            OUR SATISFIED CLIENTS
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mb-3">
            Trusted by Leading Brands, Hospitals, Schools &amp; RWAs
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
            Serving {totalCount}+ active and satisfied clients across industrial belts,
            hospitals, schools, hotels, retail flagships &amp; residential townships.
          </p>
        </FadeInUp>
      </div>

      {/* Continuous Left-to-Right Moving Cards */}
      <div className="clients-marquee-shell relative w-full overflow-hidden py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-24 bg-gradient-to-r from-slate-50 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-24 bg-gradient-to-l from-slate-50 to-transparent z-10" />

        <div className="animate-clients-ltr gap-4 sm:gap-6">
          {trackItems.map((client, idx) => (
            <motion.div
              key={`${client.id}-${idx}`}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.2 }}
              className="w-[215px] sm:w-[265px] shrink-0 bg-white border border-slate-200 rounded-2xl p-3 sm:p-3.5 shadow-sm hover:shadow-xl hover:border-[#72b01d] transition-colors"
            >
              <div
                className="h-28 sm:h-32 rounded-xl overflow-hidden flex items-center justify-center p-2.5 border border-slate-100"
                style={{ backgroundColor: client.logoBg || "#ffffff" }}
              >
                {client.logoUrl ? (
                  <img
                    src={client.logoUrl}
                    alt={`${client.name} logo`}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <span className="font-bold text-gray-800 text-center text-sm px-2">
                    {client.name}
                  </span>
                )}
              </div>
              <div className="pt-3 pb-1 text-center">
                <h3 className="font-bold text-sm sm:text-base text-gray-900 truncate">
                  {client.name}
                </h3>
                <p className="text-xs font-semibold text-[#3f7d20] mt-0.5 truncate">
                  {client.sector}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-8 text-center px-4">
        <Link
          href="/clients"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#3f7d20] hover:bg-[#72b01d] text-white font-bold text-sm transition-colors shadow-md"
        >
          <span>Explore Full {totalCount}+ Client Directory</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
