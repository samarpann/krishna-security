"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Award, Calendar, CheckCircle2, X } from "lucide-react";
import type {
  BlogPost,
  ClientItem,
  ServiceItem,
  SiteSettings,
  TestimonialItem,
} from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ClientsMarquee } from "./ClientsMarquee";
import {
  CountUpMetric,
  FadeInUp,
  FloatingBadge,
  SlideIn,
} from "./MotionPrimitives";
import { useQuoteModal } from "./QuoteModalContext";
import { ServiceIcon } from "./ServiceIcon";
import { WhatsAppIcon } from "./WhatsAppWidget";

const HERO_SLIDES = [
  { src: "/images/guard-gate-team.jpg", pos: "center 22%" },
  { src: "/images/guard-front-1.jpg", pos: "75% 18%" },
  { src: "/images/guard-back-uniform.jpg", pos: "75% 25%" },
];

export function HomeClient({
  settings,
  services,
  blogs,
  clients,
  testimonials,
}: {
  settings: SiteSettings;
  services: ServiceItem[];
  blogs: BlogPost[];
  clients: ClientItem[];
  testimonials: TestimonialItem[];
}) {
  const { openQuoteModal } = useQuoteModal();
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [tGroup, setTGroup] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setSlideIdx((p) => (p + 1) % HERO_SLIDES.length),
      4600
    );
    return () => clearInterval(timer);
  }, []);

  const totalTGroups = Math.max(1, Math.ceil(testimonials.length / 2));
  useEffect(() => {
    const timer = setInterval(
      () => setTGroup((p) => (p + 1) % totalTGroups),
      5500
    );
    return () => clearInterval(timer);
  }, [totalTGroups]);

  const visibleTestimonials = testimonials.slice(tGroup * 2, tGroup * 2 + 2);
  const previewServices = services.slice(0, 6);
  const latestPost = blogs[0];

  return (
    <>
      {/* 1. Hero Section (Checkmate Banner with Rotating Real Guard Photos) */}
      <section className="relative min-h-[470px] lg:h-[520px] w-full overflow-hidden bg-[#1e2e16] flex items-center py-12 lg:py-0">
        {HERO_SLIDES.map((s, i) => (
          <motion.div
            key={s.src}
            initial={false}
            animate={{
              opacity: i === slideIdx ? 1 : 0,
              scale: i === slideIdx ? 1 : 1.05,
            }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="absolute inset-0 bg-cover bg-no-repeat"
            style={{
              backgroundImage: `url('${s.src}')`,
              backgroundPosition: s.pos,
            }}
          />
        ))}
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(90deg, rgba(47,94,24,0.95) 0%, rgba(63,125,32,0.88) 46%, rgba(39,41,50,0.58) 76%, rgba(17,24,39,0.4) 100%)",
          }}
        />

        <div className="relative z-[2] max-w-[1320px] w-full mx-auto px-4 sm:px-7">
          <motion.div
            initial={{ opacity: 0.92, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl text-white"
          >
            <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-bold tracking-[0.09em] uppercase text-lime-200 mb-3">
              <span className="w-7 sm:w-10 h-0.5 bg-white inline-block" />
              <span>{settings.heroEyebrow}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold leading-[1.14] mb-4">
              {settings.heroTitle}
            </h1>

            <p className="text-sm sm:text-base text-white/90 leading-relaxed mb-5 max-w-xl">
              {settings.heroSubtitle}
            </p>

            <FloatingBadge className="mb-6">
              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/35 border border-white/30 text-xs text-lime-200 font-semibold shadow-lg">
                <Award className="w-4 h-4 text-[#a3e635]" />
                <span>
                  Govt. of NCT Delhi PSARA Licence: {settings.psaraSerial} &bull;
                  Valid till {settings.psaraValidUntil}
                </span>
              </div>
            </FloatingBadge>

            <div className="flex flex-col sm:flex-row gap-3">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/services"
                  className="inline-flex w-full sm:w-auto items-center justify-center px-7 py-3.5 rounded-lg bg-[#72b01d] hover:bg-[#84c726] text-white font-bold text-sm sm:text-base transition-all shadow-lg"
                >
                  Explore All {services.length} Services
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <a
                  href={buildWhatsAppUrl(settings.whatsappNumber, {
                    type: "quick",
                    service: "Security Guard Services & Site Survey",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm sm:text-base transition-all shadow-lg"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/contact"
                  className="inline-flex w-full sm:w-auto items-center justify-center px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/75 text-white font-bold text-sm sm:text-base backdrop-blur-sm transition-all"
                >
                  Free Site Survey
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-[3] flex gap-2.5">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSlideIdx(i)}
              aria-label={`Hero slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                i === slideIdx ? "w-7 bg-[#72b01d]" : "w-2.5 bg-white/45"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Continuous Announcement + Live Rally Date Marquee */}
      <div className="bg-[#72b01d] text-white py-3.5 overflow-hidden border-b border-white/20 whitespace-nowrap">
        <div className="animate-announcement text-sm sm:text-base font-semibold">
          <span className="px-8">{settings.tickerText}</span>
          <span className="px-8">
            {settings.rallyTitle} &bull; Date: {settings.rallyDate} &bull;{" "}
            {settings.rallyLocation}
          </span>
          <span className="px-8">{settings.tickerText}</span>
          <span className="px-8">
            {settings.rallyTitle} &bull; Date: {settings.rallyDate} &bull;{" "}
            {settings.rallyLocation}
          </span>
        </div>
      </div>

      {/* 3. Core Services Preview (Checkmate 3x2 Grid linking to /services) */}
      <section className="relative py-16 md:py-20 bg-dotted-grid">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.96)_55%,rgba(255,255,255,0.65)_100%)] pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <FadeInUp className="text-center mb-12">
            <p className="text-[#72b01d] text-xs sm:text-sm font-bold tracking-[0.12em] uppercase mb-2">
              WHAT WE DO
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mb-3">
              Our Core Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
              Police-grade discipline paired with modern private security for
              Industrial, Hospital, School, Farm House, Residential &amp;
              Commercial premises.
            </p>
          </FadeInUp>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-[0_12px_35px_rgba(17,24,39,0.06)]">
            {previewServices.map((svc, idx) => (
              <motion.article
                key={svc.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5, backgroundColor: "#fbfff6" }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
                onClick={() => setActiveService(svc)}
                className="group p-7 sm:p-8 text-center border-b border-r border-slate-100 transition-colors cursor-pointer flex flex-col items-center"
              >
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.12 }}
                  transition={{ duration: 0.4 }}
                  className="w-14 h-14 rounded-2xl bg-lime-50 border border-lime-200/80 flex items-center justify-center text-[#3f7d20] mb-5 group-hover:bg-[#72b01d] group-hover:text-white transition-colors"
                >
                  <ServiceIcon name={svc.iconName} />
                </motion.div>
                <h3 className="text-lg font-bold text-gray-900 mb-2.5">
                  {svc.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-6 flex-1">
                  {svc.shortDesc}
                </p>
                <span className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-700 group-hover:bg-[#72b01d] group-hover:text-white group-hover:border-[#72b01d] group-hover:ring-4 group-hover:ring-lime-200/60 transition-all">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </motion.article>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#3f7d20] hover:bg-[#72b01d] text-white font-bold text-sm transition-colors shadow-md"
            >
              <span>
                View All {services.length} Services (Housekeeping, Placement &amp;
                Supervision)
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. A Snapshot & Founder Legacy Summary (Links to /about) */}
      <section
        className="relative py-16 md:py-20 px-4 sm:px-6 text-white overflow-hidden"
        style={{
          background:
            "linear-gradient(125deg, #357960 0%, #3f7d20 55%, #72b01d 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <SlideIn direction="left" className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-lime-200 mb-2">
                A SNAPSHOT &bull; {settings.tagline}
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight mb-4">
                Founded in {settings.foundedYear} by {settings.founderName}
              </h2>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                Founded in {settings.foundedYear} by {settings.founderName},
                Inspector, Delhi Police, to bring police-grade alertness,
                discipline, courteous public conduct, and verified protection to
                industries, hospitals, schools, and residential communities.
              </p>
            </div>

            <blockquote className="rounded-xl bg-black/20 border-l-4 border-lime-300 p-4 text-sm sm:text-base italic text-lime-50">
              “Security is trust. A guard who is alert, polite and honest
              protects far more than a building.”
              <footer className="mt-1.5 not-italic text-xs font-bold text-lime-200">
                — Spirit of {settings.founderName}, Founder
              </footer>
            </blockquote>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/about"
                className="px-6 py-3 rounded-lg bg-white text-[#3f7d20] font-bold text-sm hover:bg-lime-50 transition-colors"
              >
                About Us, Mission &amp; PSARA Licence
              </Link>
              <Link
                href="/careers"
                className="px-6 py-3 rounded-lg border border-white/70 text-white font-bold text-sm hover:bg-white/10 transition-colors"
              >
                Placement &amp; Careers
              </Link>
            </div>
          </SlideIn>

          <SlideIn direction="right" className="lg:col-span-6">
            <div className="relative">
              <img
                src="/images/guard-gate-team.jpg"
                alt="Krishna Security uniformed guards on duty"
                className="w-full h-64 sm:h-80 object-cover rounded-2xl border-2 border-white/30 shadow-2xl"
                style={{ objectPosition: "center 20%" }}
              />

              <div className="relative z-10 w-[92%] sm:w-[88%] mx-auto -mt-10 mb-3.5 bg-white text-gray-900 rounded-xl p-4 sm:p-5 grid grid-cols-3 text-center shadow-2xl">
                <div className="border-r border-gray-200 px-1">
                  <span className="block font-heading text-xl sm:text-3xl font-extrabold text-gray-900">
                    <CountUpMetric value={settings.statGuards} />
                  </span>
                  <small className="text-[11px] sm:text-xs font-semibold text-gray-500">
                    Trained Force
                  </small>
                </div>
                <div className="border-r border-gray-200 px-1">
                  <span className="block font-heading text-xl sm:text-3xl font-extrabold text-gray-900">
                    <CountUpMetric value={settings.statClients} />
                  </span>
                  <small className="text-[11px] sm:text-xs font-semibold text-gray-500">
                    Satisfied Clients
                  </small>
                </div>
                <div className="px-1">
                  <span className="block font-heading text-xl sm:text-3xl font-extrabold text-gray-900">
                    <CountUpMetric value={settings.statYears} />
                  </span>
                  <small className="text-[11px] sm:text-xs font-semibold text-gray-500">
                    Years Since {settings.foundedYear}
                  </small>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {[
                  { src: "/images/guard-front-1.jpg", alt: "Guard front view" },
                  {
                    src: "/images/guard-back-uniform.jpg",
                    alt: "Krishna Security back uniform",
                  },
                  { src: "/images/guard-senior.jpg", alt: "Senior guard portrait" },
                  { src: "/images/guard-front-2.jpg", alt: "Uniformed guard" },
                ].map((thumb) => (
                  <img
                    key={thumb.src}
                    src={thumb.src}
                    alt={thumb.alt}
                    className="w-full h-16 sm:h-20 object-cover rounded-lg border-2 border-white/35 hover:scale-105 transition-transform"
                    style={{ objectPosition: "center 15%" }}
                  />
                ))}
              </div>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* 5. Continuous Left-to-Right Moving Client Cards (Links to /clients) */}
      <ClientsMarquee clients={clients} totalCount={clients.length} />

      {/* 6. Testimonials Carousel + Latest Blog Pill */}
      <section className="py-14 md:py-16 bg-white px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <FadeInUp className="text-center mb-10">
            <p className="text-[#72b01d] text-xs sm:text-sm font-bold tracking-[0.12em] uppercase mb-2">
              TESTIMONIALS
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900">
              What Our Clients Are Saying
            </h2>
          </FadeInUp>

          <AnimatePresence mode="wait">
            <motion.div
              key={tGroup}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {visibleTestimonials.map((t) => (
                <div
                  key={t.id}
                  className="bg-[#f5fcff] border border-sky-100 rounded-2xl p-7 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="text-amber-500 text-lg tracking-widest mb-3">
                      {"★".repeat(t.rating)}
                    </div>
                    <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-5">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <strong className="block text-sm text-gray-900">
                        {t.author}
                      </strong>
                      <span className="text-xs text-gray-500">{t.role}</span>
                    </div>
                    <span className="font-serif text-4xl text-slate-300 leading-none">
                      &rdquo;
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-2 mt-7">
            {Array.from({ length: totalTGroups }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setTGroup(i)}
                aria-label={`Testimonial page ${i + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  i === tGroup ? "w-6 bg-[#72b01d]" : "w-2.5 bg-gray-300"
                }`}
              />
            ))}
          </div>

          {latestPost && (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-sm">
                <span className="px-2.5 py-1 rounded-full bg-lime-100 text-[#3f7d20] text-xs font-extrabold uppercase shrink-0">
                  Latest Blog
                </span>
                <span className="font-bold text-gray-900 truncate">
                  {latestPost.title}
                </span>
                <span className="hidden md:inline-flex items-center gap-1 text-xs text-gray-500 shrink-0">
                  <Calendar className="w-3.5 h-3.5" />
                  {latestPost.publishDate}
                </span>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#3f7d20] hover:text-[#72b01d] shrink-0"
              >
                <span>Read Blog Articles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 7. Look No Further CTA Banner + Overlapping Why Choose Us Card */}
      <section className="relative pt-16 pb-36 md:pb-44 px-4 sm:px-6 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover"
          style={{
            backgroundImage: "url('/images/guard-front-3.jpg')",
            backgroundPosition: "center 20%",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, #275e49 0%, rgba(53,121,96,0.94) 50%, rgba(17,24,39,0.68) 100%)",
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 text-white">
            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-lime-200 block mb-2">
              LOOK NO FURTHER
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight mb-3">
              Need Security Guards, Bouncers, Housekeeping or Manpower?
            </h2>
            <p className="text-sm sm:text-base text-white/90 max-w-xl mb-6">
              Talk to us for a free site survey and a customised proposal backed
              by Delhi Police-grade discipline since {settings.foundedYear}.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="px-6 py-3 rounded-lg bg-white text-[#3f7d20] font-bold text-sm hover:bg-lime-50 transition-colors"
              >
                Contact Us &amp; Free Site Survey
              </Link>
              <button
                type="button"
                onClick={() => openQuoteModal()}
                className="px-6 py-3 rounded-lg border border-white/75 text-white font-bold text-sm hover:bg-white/10 transition-colors cursor-pointer"
              >
                Quick Quote Modal
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-64 sm:w-72 rounded-2xl bg-white/10 backdrop-blur-md border border-white/30 p-3 shadow-2xl">
              <img
                src="/images/guard-back-uniform.jpg"
                alt="Krishna Security Guard Back Uniform"
                className="w-full h-60 object-cover rounded-xl"
                style={{ objectPosition: "center 22%" }}
              />
              <div className="pt-3 text-center text-white">
                <span className="block text-[11px] uppercase tracking-widest text-lime-200">
                  PSARA Licensed Force
                </span>
                <strong className="font-heading text-sm">
                  {settings.psaraSerial}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-4 sm:px-6 pb-16 bg-white">
        <FadeInUp className="max-w-6xl mx-auto -mt-24 sm:-mt-28 rounded-tl-[44px] rounded-br-[44px] bg-gradient-to-br from-[#72b01d] to-[#3f7d20] text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="text-center mb-7 relative z-10">
            <p className="text-xs font-bold tracking-[0.15em] uppercase text-lime-200 mb-1">
              KRISHNA SECURITY
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Why Choose Us
            </h2>
          </div>
          <ul className="relative z-10 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base font-medium">
            {[
              `Founded in ${settings.foundedYear} by ${settings.founderName}, Inspector, Delhi Police.`,
              `Valid NCT Delhi PSARA Licence (${settings.psaraSerial}) till ${settings.psaraValidUntil}.`,
              "Police-verified guards, bouncers, PSOs & housekeeping staff.",
              "Surprise night-shift checks, field officers & 24×7 control support.",
              "Serving 90+ satisfied Industrial, Hospital, School, Farm House & RWA clients.",
              "Ethical placement support empowering youth and ex-servicemen.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </FadeInUp>
      </section>

      {/* Interactive Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveService(null)}
            className="fixed inset-0 z-[10040] bg-gray-900/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service modal"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>

              <p className="text-xs font-extrabold tracking-widest text-[#72b01d] uppercase mb-1">
                KRISHNA SERVICE DETAILS
              </p>
              <h3 className="text-2xl font-extrabold text-gray-900 mb-2">
                {activeService.title}
              </h3>
              <p className="text-sm text-gray-600 mb-5">
                {activeService.fullDesc}
              </p>
              <ul className="space-y-2.5 mb-6">
                {activeService.highlights.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-sm text-gray-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#72b01d] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const title = activeService.title;
                    setActiveService(null);
                    openQuoteModal(title);
                  }}
                  className="w-full py-3 rounded-lg bg-[#72b01d] hover:bg-[#3f7d20] text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  Book Free Site Survey
                </button>
                <a
                  href={buildWhatsAppUrl(settings.whatsappNumber, {
                    type: "quick",
                    service: activeService.title,
                    message: `Please send pricing & details for ${activeService.title}.`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-lg bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Send on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
