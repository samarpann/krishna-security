"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  ChevronDown,
  Globe,
  Lock,
  Mail,
  MapPin,
  Menu,
  Phone,
  Shield,
  X,
} from "lucide-react";
import type { ServiceItem, SiteSettings } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ScrollProgressBar } from "./MotionPrimitives";
import { QuoteProvider, useQuoteModal } from "./QuoteModalContext";
import { FloatingWhatsAppWidget, WhatsAppIcon } from "./WhatsAppWidget";

export function SiteShell({
  settings,
  services,
  children,
}: {
  settings: SiteSettings;
  services: ServiceItem[];
  children: React.ReactNode;
}) {
  return (
    <QuoteProvider
      services={services}
      whatsappNumber={settings.whatsappNumber}
    >
      <ShellInner settings={settings} services={services}>
        {children}
      </ShellInner>
    </QuoteProvider>
  );
}

function ShellInner({
  settings,
  services,
  children,
}: {
  settings: SiteSettings;
  services: ServiceItem[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { openQuoteModal } = useQuoteModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services", hasMega: true },
    { href: "/clients", label: "Clients" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  const primaryPhone = settings.phone.split("|")[0].trim();
  const telHref = `tel:${primaryPhone.replace(/[^0-9+]/g, "")}`;

  return (
    <div className="min-h-screen flex flex-col pb-16 sm:pb-0">
      <ScrollProgressBar />

      {/* Sticky Header (Checkmate Layout) */}
      <header className="sticky top-0 z-50 bg-white">
        {/* Top Utility Bar */}
        <div className="hidden lg:flex w-full h-10 bg-[#3f7d20] text-white text-[13px]">
          <div
            className="bg-[#72b01d] flex items-center gap-3.5 pl-[6%] pr-9 min-w-[360px]"
            style={{ clipPath: "polygon(0 0, 100% 0, 95% 100%, 0% 100%)" }}
          >
            <Shield className="w-4 h-4 shrink-0" />
            <span className="font-bold tracking-wide truncate">
              {settings.tagline} &bull; PSARA: {settings.psaraSerial}
            </span>
          </div>
          <div className="flex-1 flex items-center justify-end gap-6 pr-[6%] pl-4">
            <a
              href={telHref}
              className="inline-flex items-center gap-2 hover:text-lime-200 transition-colors font-semibold whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>{settings.phone}</span>
            </a>
            <a
              href={`mailto:${settings.email}`}
              className="inline-flex items-center gap-1.5 hover:text-lime-200 transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>{settings.email}</span>
            </a>
            <a
              href={`https://${settings.website.replace(/^https?:\/\//, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-lime-200 transition-colors whitespace-nowrap shrink-0"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>{settings.website}</span>
            </a>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="bg-white shadow-[0_14px_25px_-18px_rgba(0,0,0,0.28)] border-b border-gray-100">
          <nav className="max-w-[1320px] mx-auto px-4 sm:px-7 h-[68px] lg:h-[76px] flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <img
                src="/images/krishna-logo.png"
                alt="Krishna Security and Placement Private Limited Logo"
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-contain bg-white ring-1 ring-gray-200 shadow-xs shrink-0"
              />
              <div className="leading-tight">
                <span className="block font-heading font-extrabold text-sm sm:text-base tracking-wide text-gray-900">
                  KRISHNA SECURITY
                </span>
                <span className="block text-[10px] sm:text-[11px] font-bold tracking-wider text-[#3f7d20]">
                  &amp; PLACEMENT PVT. LTD.
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <ul className="hidden lg:flex items-center gap-5 xl:gap-6">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                if (item.hasMega) {
                  return (
                    <li key={item.href} className="relative group">
                      <Link
                        href={item.href}
                        className={`inline-flex items-center gap-1 text-[14.5px] font-semibold py-2 transition-colors ${
                          isActive
                            ? "text-[#72b01d] border-b-2 border-[#72b01d]"
                            : "text-gray-800 hover:text-[#72b01d]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown className="w-3.5 h-3.5" />
                      </Link>
                      <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute top-full -left-24 w-[540px] bg-white border border-gray-200 border-t-[3px] border-t-[#72b01d] rounded-b-xl shadow-2xl p-5 grid grid-cols-2 gap-4 z-50">
                        {services.map((svc) => (
                          <Link
                            key={svc.id}
                            href={`/services#${svc.slug}`}
                            className="text-[13px] font-medium text-gray-700 hover:text-[#3f7d20] hover:bg-lime-50 px-2.5 py-1.5 rounded-md transition-colors"
                          >
                            {svc.title}
                          </Link>
                        ))}
                      </div>
                    </li>
                  );
                }

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`text-[14.5px] font-semibold py-2 transition-colors ${
                        isActive
                          ? "text-[#72b01d] border-b-2 border-[#72b01d]"
                          : "text-gray-800 hover:text-[#72b01d]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2 sm:gap-2.5">
              <Link
                href="/admin"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 hover:border-[#72b01d] text-xs font-bold text-gray-700 hover:text-[#3f7d20] transition-colors"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Admin</span>
              </Link>
              <a
                href={buildWhatsAppUrl(settings.whatsappNumber, {
                  type: "quick",
                  service: "Security Guard & Manpower Services",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#128C7E] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => openQuoteModal()}
                className="hidden sm:inline-flex px-4 py-2.5 rounded-lg bg-[#72b01d] hover:bg-[#3f7d20] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
              >
                Get Free Quote
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                className="lg:hidden p-2 rounded-lg text-gray-800 hover:bg-gray-100"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </nav>

          {/* Mobile Drawer */}
          {mobileOpen && (
            <div className="lg:hidden border-t border-gray-200 bg-white px-5 py-4 max-h-[calc(100vh-68px)] overflow-y-auto shadow-xl">
              <div className="flex flex-col divide-y divide-gray-100">
                {navItems.map((item) => {
                  if (item.hasMega) {
                    return (
                      <div key={item.href} className="py-2">
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((s) => !s)}
                          className="w-full flex items-center justify-between py-2 font-semibold text-gray-800"
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              mobileServicesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {mobileServicesOpen && (
                          <div className="pl-3 border-l-2 border-[#72b01d] space-y-1.5 pb-2">
                            <Link
                              href="/services"
                              onClick={() => setMobileOpen(false)}
                              className="block py-1 text-sm font-bold text-[#3f7d20]"
                            >
                              All 9 Security &amp; Placement Services
                            </Link>
                            {services.map((s) => (
                              <Link
                                key={s.id}
                                href={`/services#${s.slug}`}
                                onClick={() => setMobileOpen(false)}
                                className="block py-1 text-sm text-gray-600"
                              >
                                {s.title}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="py-3 font-semibold text-gray-800"
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="py-3 font-semibold text-[#3f7d20] flex items-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  <span>Admin Panel</span>
                </Link>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a
                  href={telHref}
                  className="py-2.5 text-center rounded-lg border border-[#3f7d20] text-[#3f7d20] font-bold text-sm"
                >
                  Call {settings.phone}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openQuoteModal();
                  }}
                  className="py-2.5 rounded-lg bg-[#72b01d] text-white font-bold text-sm"
                >
                  Get Quote
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      <motion.main
        key={pathname}
        initial={{ opacity: 0.88, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="flex-1 overflow-x-clip"
      >
        {children}
      </motion.main>

      {/* Dark Footer (Checkmate #272932 4-Column Layout) */}
      <footer className="bg-[#272932] text-white pt-14 pb-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h4 className="font-heading font-bold text-base mb-4">Our Offices</h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#72b01d] shrink-0 mt-1" />
                <span>{settings.delhiAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#72b01d] shrink-0 mt-1" />
                <span>{settings.upAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#72b01d] shrink-0" />
                <a href={telHref} className="hover:text-[#72b01d]">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#72b01d] shrink-0" />
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-[#72b01d]"
                >
                  {settings.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-base mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link href="/" className="hover:text-[#72b01d]">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#72b01d]">About Us &amp; Founder Legacy</Link></li>
              <li><Link href="/services" className="hover:text-[#72b01d]">All Services</Link></li>
              <li><Link href="/clients" className="hover:text-[#72b01d]">90+ Satisfied Clients</Link></li>
              <li><Link href="/blog" className="hover:text-[#72b01d]">Security Blog</Link></li>
              <li><Link href="/careers" className="hover:text-[#72b01d]">Placement &amp; Careers</Link></li>
              <li><Link href="/contact" className="hover:text-[#72b01d]">Contact &amp; Survey</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-base mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              {services.slice(0, 7).map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="hover:text-[#72b01d] transition-colors"
                  >
                    &raquo; {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-base mb-4">
              PSARA &amp; Heritage
            </h4>
            <div className="rounded-xl border border-white/15 bg-white/5 p-4 space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center gap-3">
                <img
                  src="/images/krishna-logo.png"
                  alt="Krishna Security Logo"
                  className="w-11 h-11 rounded-full bg-white p-0.5 object-contain shrink-0"
                />
                <div>
                  <p className="font-heading font-extrabold text-sm text-white leading-snug">
                    {settings.companyName}
                  </p>
                  <p className="text-lime-400 font-semibold">{settings.tagline}</p>
                </div>
              </div>
              <p>
                <span className="text-slate-400">PSARA Licence:</span>{" "}
                <strong className="text-white">{settings.psaraSerial}</strong>
              </p>
              <p>
                <span className="text-slate-400">Valid Until:</span>{" "}
                <strong className="text-white">{settings.psaraValidUntil}</strong>
              </p>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 text-lime-400 hover:underline pt-1 font-semibold"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Admin CMS Console</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/15 text-center space-y-2">
          <p className="text-xs sm:text-sm text-slate-300">
            &copy; {settings.copyrightYears} {settings.companyName}. In loving memory
            of {settings.founderName}, {settings.founderRole}.
          </p>
          <p className="text-xs text-slate-400">
            Shahdara &bull; Delhi NCR &bull; Sahibabad &bull; Ghaziabad &bull; Noida
            &bull; Greater Noida
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Quick Template Widget */}
      <FloatingWhatsAppWidget whatsappNumber={settings.whatsappNumber} />

      {/* Mobile Sticky Bottom Action Bar (Call + WhatsApp + Quote) */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200 shadow-[0_-6px_20px_rgba(0,0,0,0.08)] grid grid-cols-3 gap-2 px-3 py-2.5 z-40">
        <a
          href={telHref}
          className="flex items-center justify-center gap-1.5 rounded-lg border border-[#72b01d] bg-lime-50 text-[#3f7d20] font-bold text-xs"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Call</span>
        </a>
        <a
          href={buildWhatsAppUrl(settings.whatsappNumber, {
            type: "quick",
            service: "Security Guard Services",
          })}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-lg bg-[#25D366] text-white font-bold text-xs"
        >
          <WhatsAppIcon className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => openQuoteModal()}
          className="rounded-lg bg-[#72b01d] text-white font-bold text-xs"
        >
          Free Quote
        </button>
      </div>
    </div>
  );
}
