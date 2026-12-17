"use client";

import { useState, type FormEvent } from "react";
import { Globe, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import type { ServiceItem, SiteSettings } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useQuoteModal } from "./QuoteModalContext";
import { WhatsAppIcon } from "./WhatsAppWidget";

export function ContactClient({
  settings,
  services,
}: {
  settings: SiteSettings;
  services: ServiceItem[];
}) {
  const { showToast } = useQuoteModal();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(services[0]?.title || "");
  const [sector, setSector] = useState("Industrial & Factory");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    const payload = {
      type: "contact" as const,
      name,
      phone,
      email,
      service,
      sector,
      message,
    };
    const waUrl = buildWhatsAppUrl(settings.whatsappNumber, payload);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed");
      window.open(waUrl, "_blank", "noopener,noreferrer");
      showToast(
        `Saved & opened WhatsApp enquiry template for ${name}!`,
        waUrl
      );
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      window.open(waUrl, "_blank", "noopener,noreferrer");
      showToast(`Opening WhatsApp with your enquiry template...`, waUrl);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 bg-[#272932] text-white rounded-2xl p-7 sm:p-8 space-y-6">
        <div>
          <h2 className="text-2xl font-extrabold mb-1">{settings.companyName}</h2>
          <p className="text-xs font-bold text-lime-400 uppercase tracking-wider">
            {settings.tagline}
          </p>
        </div>

        <div className="space-y-4 text-sm text-slate-300">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#72b01d] shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block">
                Head Office (Shahdara, Delhi)
              </strong>
              {settings.delhiAddress}
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#72b01d] shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block">
                Branch Office (Sahibabad, Ghaziabad)
              </strong>
              {settings.upAddress}
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-[#72b01d] shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block">Call Now (Landline &amp; Mobile)</strong>
              <a
                href={`tel:${settings.phone.split("|")[0].trim().replace(/[^0-9+]/g, "")}`}
                className="hover:text-lime-400"
              >
                {settings.phone}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <WhatsAppIcon className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block">WhatsApp Enquiries</strong>
              <a
                href={buildWhatsAppUrl(settings.whatsappNumber, {
                  type: "quick",
                  service: "Security Guard & Bouncer Services",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-lime-400"
              >
                +{settings.whatsappNumber}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-[#72b01d] shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block">Email</strong>
              <a
                href={`mailto:${settings.email}`}
                className="hover:text-lime-400"
              >
                {settings.email}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Globe className="w-5 h-5 text-[#72b01d] shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block">Website</strong>
              {settings.website}
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#72b01d] shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block">NCT Delhi PSARA Licence</strong>
              {settings.psaraSerial} (Valid till {settings.psaraValidUntil})
            </div>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="lg:col-span-7 bg-white border border-gray-200 rounded-2xl p-7 sm:p-8 shadow-sm space-y-4"
      >
        <h2 className="text-2xl font-extrabold text-gray-900">
          Request a Free Site Survey &amp; Customised Proposal
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm"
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
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Service Required
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm bg-white"
            >
              {services.map((s) => (
                <option key={s.id} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">
            Site Sector
          </label>
          <select
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm bg-white"
          >
            <option>Industrial &amp; Factory</option>
            <option>Hospital &amp; Healthcare</option>
            <option>School &amp; Institution</option>
            <option>Residential &amp; RWA</option>
            <option>Farm House</option>
            <option>Commercial, Mall &amp; Office</option>
            <option>Event &amp; Wedding</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">
            Site Location &amp; Requirements
          </label>
          <textarea
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={sending}
          className="w-full py-3 rounded-lg bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>
            {sending ? "Opening WhatsApp..." : "Submit & Send on WhatsApp"}
          </span>
        </button>
      </form>
    </div>
  );
}
