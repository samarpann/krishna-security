"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import type { ServiceItem } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useQuoteModal } from "./QuoteModalContext";
import { ServiceIcon } from "./ServiceIcon";
import { WhatsAppIcon } from "./WhatsAppWidget";

export function ServicesPageClient({ services }: { services: ServiceItem[] }) {
  const { openQuoteModal, whatsappNumber } = useQuoteModal();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((svc, idx) => (
          <motion.article
            key={svc.id}
            id={svc.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6, scale: 1.01 }}
            viewport={{ once: true, amount: 0.06 }}
            transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
            className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm hover:shadow-xl hover:border-[#72b01d] transition-colors flex flex-col justify-between"
          >
            <div>
              <motion.div
                whileHover={{ rotate: [0, -8, 8, 0] }}
                transition={{ duration: 0.4 }}
                className="w-13 h-13 rounded-2xl bg-lime-50 border border-lime-200 flex items-center justify-center text-[#3f7d20] mb-5"
              >
                <ServiceIcon name={svc.iconName} />
              </motion.div>
              <h2 className="text-xl font-extrabold text-gray-900 mb-2">
                {svc.title}
              </h2>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                {svc.fullDesc}
              </p>
              <ul className="space-y-2 mb-6">
                {svc.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-xs sm:text-sm text-gray-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#72b01d] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => openQuoteModal(svc.title)}
                className="py-2.5 px-3 rounded-lg bg-[#72b01d] hover:bg-[#3f7d20] text-white font-bold text-xs transition-colors cursor-pointer"
              >
                Book Survey
              </button>
              <a
                href={buildWhatsAppUrl(whatsappNumber, {
                  type: "quick",
                  service: svc.title,
                  message: `I need more details and pricing for ${svc.title}.`,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-lg bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
