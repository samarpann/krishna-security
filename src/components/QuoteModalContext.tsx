"use client";

import {
  createContext,
  useContext,
  useState,
  type FormEvent,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, X } from "lucide-react";
import type { ServiceItem } from "@/lib/types";
import {
  buildWhatsAppUrl,
  type WhatsAppEnquiryPayload,
} from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppWidget";

interface QuoteContextValue {
  whatsappNumber: string;
  openQuoteModal: (defaultService?: string) => void;
  openWhatsAppTemplate: (payload: WhatsAppEnquiryPayload) => string;
  showToast: (message: string, whatsappUrl?: string) => void;
}

const QuoteContext = createContext<QuoteContextValue>({
  whatsappNumber: "917827602788",
  openQuoteModal: () => {},
  openWhatsAppTemplate: () => "#",
  showToast: () => {},
});

export function useQuoteModal() {
  return useContext(QuoteContext);
}

export function QuoteProvider({
  services,
  whatsappNumber,
  children,
}: {
  services: ServiceItem[];
  whatsappNumber: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(
    services[0]?.title || "Security Guard Services"
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sector, setSector] = useState("Industrial & Factory");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{ msg: string; waUrl?: string } | null>(
    null
  );

  const showToast = (msg: string, waUrl?: string) => {
    setToast({ msg, waUrl });
    setTimeout(() => setToast(null), 6000);
  };

  const openQuoteModal = (defaultService?: string) => {
    if (defaultService) setSelectedService(defaultService);
    setOpen(true);
  };

  const openWhatsAppTemplate = (payload: WhatsAppEnquiryPayload): string => {
    const url = buildWhatsAppUrl(whatsappNumber, payload);
    window.open(url, "_blank", "noopener,noreferrer");
    return url;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const payload: WhatsAppEnquiryPayload = {
      type: "quote",
      name,
      phone,
      service: selectedService,
      sector,
      message,
    };
    const waUrl = buildWhatsAppUrl(whatsappNumber, payload);
    try {
      await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      window.open(waUrl, "_blank", "noopener,noreferrer");
      setOpen(false);
      setName("");
      setPhone("");
      setMessage("");
      showToast(
        `Enquiry saved & WhatsApp template opened for ${selectedService}!`,
        waUrl
      );
    } catch {
      window.open(waUrl, "_blank", "noopener,noreferrer");
      showToast("Opening WhatsApp with your enquiry template...", waUrl);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <QuoteContext.Provider
      value={{
        whatsappNumber,
        openQuoteModal,
        openWhatsAppTemplate,
        showToast,
      }}
    >
      {children}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[10040] bg-gray-900/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 8 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close quote modal"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <p className="text-xs font-extrabold tracking-widest uppercase text-[#72b01d] mb-1">
                FREE SITE SURVEY &amp; WHATSAPP DISPATCH
              </p>
              <h3 className="text-2xl font-extrabold text-gray-900 mb-2">
                Request Security or Manpower
              </h3>
              <p className="text-sm text-gray-600 mb-5">
                Every enquiry is saved to our desk and opens directly on
                WhatsApp with a structured proposal template.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#72b01d]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#72b01d]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Service Required
                    </label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#72b01d]"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Property Sector
                    </label>
                    <select
                      value={sector}
                      onChange={(e) => setSector(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#72b01d]"
                    >
                      <option>Industrial &amp; Factory</option>
                      <option>Hospital &amp; Healthcare</option>
                      <option>School &amp; Institution</option>
                      <option>Residential &amp; RWA</option>
                      <option>Farm House &amp; Private Estate</option>
                      <option>Commercial, Mall &amp; Office</option>
                      <option>Event, Hotel &amp; Wedding</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Site Location &amp; Shift Needs
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Number of guards/staff, location in Delhi NCR / UP..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#72b01d]"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 rounded-lg bg-[#25D366] hover:bg-[#128C7E] disabled:opacity-60 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>
                    {submitting
                      ? "Preparing WhatsApp..."
                      : "Send Enquiry via WhatsApp"}
                  </span>
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-20 sm:bottom-6 right-4 left-4 sm:left-auto z-[10050] bg-gray-900 text-white px-4 py-3.5 rounded-xl border-l-4 border-[#25D366] shadow-2xl flex items-center justify-between gap-3 max-w-md"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#25D366] shrink-0" />
              <span className="text-xs sm:text-sm font-medium">{toast.msg}</span>
            </div>
            {toast.waUrl && (
              <a
                href={toast.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#25D366] text-white text-xs font-bold shrink-0 hover:bg-[#1ebe5d]"
              >
                <span>Open</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </QuoteContext.Provider>
  );
}
