"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, ShieldCheck, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const QUICK_TEMPLATES = [
  {
    label: "Security Guards (Office / Society / Factory)",
    service: "Security Guard Services",
    sector: "Residential / Industrial / Commercial",
    message: "Need trained, police-verified guards for our site.",
  },
  {
    label: "Book Free Site Survey",
    service: "Security Guard Services",
    sector: "Free Site Assessment",
    message: "Please schedule a free site survey and share a customised quote.",
  },
  {
    label: "Bouncers / Event / PSO Protection",
    service: "Bouncer Services / PSO",
    sector: "Event / VIP / Hospitality",
    message: "Looking for bouncers / personal security officer.",
  },
  {
    label: "Housekeeping & Placement Manpower",
    service: "Housekeeping Staff & Placement",
    sector: "Hospital / School / Office",
    message: "Looking for trained housekeeping or manpower staff.",
  },
];

export function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.23-1.63a11.9 11.9 0 0 0 5.83 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.19-1.24-6.19-3.51-8.42Zm-8.46 18.36h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.7.97.99-3.61-.24-.37a9.92 9.92 0 0 1-1.52-5.27c0-5.48 4.46-9.94 9.95-9.94 2.66 0 5.15 1.04 7.03 2.92a9.87 9.87 0 0 1 2.91 7.03c0 5.48-4.46 9.94-9.95 9.94Zm5.45-7.44c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function FloatingWhatsAppWidget({
  whatsappNumber,
}: {
  whatsappNumber: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-[9995] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="w-[310px] sm:w-[340px] rounded-2xl bg-white border border-emerald-200 shadow-2xl overflow-hidden"
          >
            <div className="bg-gradient-to-r from-[#128C7E] to-[#25D366] text-white px-4 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <strong className="block text-sm leading-tight">
                    Krishna Security Desk
                  </strong>
                  <span className="text-[11px] text-emerald-50">
                    Choose a WhatsApp Enquiry Template
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp menu"
                className="p-1 rounded-full hover:bg-white/20 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 space-y-2 bg-slate-50">
              {QUICK_TEMPLATES.map((tpl) => {
                const url = buildWhatsAppUrl(whatsappNumber, {
                  type: "quick",
                  service: tpl.service,
                  sector: tpl.sector,
                  message: tpl.message,
                });
                return (
                  <motion.a
                    key={tpl.label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#25D366] hover:shadow-sm transition-colors text-xs font-semibold text-gray-800"
                  >
                    <span>{tpl.label}</span>
                    <Send className="w-3.5 h-3.5 text-[#128C7E] shrink-0" />
                  </motion.a>
                );
              })}

              <a
                href={buildWhatsAppUrl(whatsappNumber, {
                  type: "quick",
                  service: "General Security / Manpower Enquiry",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 w-full py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Start Custom WhatsApp Chat</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pulsing Floating WhatsApp FAB */}
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        aria-label="WhatsApp Enquiry Templates"
        className="relative group flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm shadow-[0_10px_28px_rgba(37,211,102,0.42)] cursor-pointer"
      >
        <motion.span
          animate={{ scale: [1, 1.55], opacity: [0.55, 0] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: "easeOut" }}
          className="absolute inset-0 rounded-full bg-[#25D366] -z-10"
        />
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </motion.button>
    </div>
  );
}
