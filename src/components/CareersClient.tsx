"use client";

import { useState, type FormEvent } from "react";
import { Calendar, Clock, MapPin } from "lucide-react";
import type { JobOpening, SiteSettings } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useQuoteModal } from "./QuoteModalContext";
import { WhatsAppIcon } from "./WhatsAppWidget";

export function CareersClient({
  jobs,
  settings,
}: {
  jobs: JobOpening[];
  settings: SiteSettings;
}) {
  const { showToast } = useQuoteModal();
  const [selectedRole, setSelectedRole] = useState(
    jobs[0]?.title || "Security Guard"
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [sending, setSending] = useState(false);

  const handleApply = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    const payload = {
      type: "job" as const,
      name,
      phone,
      service: selectedRole,
      sector: "Placement / Candidate",
      message: notes,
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
        `Application saved & WhatsApp template opened for ${selectedRole}!`,
        waUrl
      );
      setName("");
      setPhone("");
      setNotes("");
    } catch {
      window.open(waUrl, "_blank", "noopener,noreferrer");
      showToast("Opening WhatsApp with your placement application...", waUrl);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div className="lg:col-span-7 space-y-5">
        <div className="rounded-2xl bg-lime-50 border border-lime-200 p-5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#3f7d20] mb-1">
            NEXT RECRUITMENT &amp; PLACEMENT DRIVE
          </p>
          <h2 className="text-lg font-extrabold text-gray-900">
            {settings.rallyTitle}
          </h2>
          <p className="text-sm text-gray-700 mt-1">
            Date: <strong>{settings.rallyDate}</strong> &bull; Venue:{" "}
            {settings.rallyLocation}
          </p>
        </div>

        {jobs.map((job) => (
          <div
            key={job.id}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:border-[#72b01d] transition-colors"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-lime-100 text-[#3f7d20] text-xs font-bold">
                {job.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500">
                <Calendar className="w-3.5 h-3.5 text-[#72b01d]" />
                Drive Date: {job.interviewDate}
              </span>
            </div>
            <h3 className="text-xl font-extrabold text-gray-900 mb-2">
              {job.title}
            </h3>
            <p className="text-sm text-gray-600 mb-4">{job.description}</p>
            <div className="flex flex-wrap gap-4 text-xs text-gray-600 mb-4">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#72b01d]" />
                {job.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#72b01d]" />
                {job.shift}
              </span>
              <strong className="text-[#3f7d20]">{job.salaryRange}</strong>
            </div>
            <button
              type="button"
              onClick={() => setSelectedRole(job.title)}
              className="px-4 py-2 rounded-lg bg-[#3f7d20] hover:bg-[#72b01d] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Apply for This Role
            </button>
          </div>
        ))}
      </div>

      <div className="lg:col-span-5">
        <form
          onSubmit={handleApply}
          className="sticky top-28 rounded-2xl border border-gray-200 bg-white p-6 sm:p-7 shadow-md space-y-4"
        >
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#72b01d]">
            FAIR &amp; TRANSPARENT HIRING
          </p>
          <h3 className="text-2xl font-extrabold text-gray-900">
            Placement Application Form
          </h3>
          <p className="text-sm text-gray-600">
            Youth &amp; ex-servicemen can apply online or walk in with Aadhaar &amp;
            verification documents.
          </p>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Candidate Full Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter full name"
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Mobile Number *
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Role Applying For
            </label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm bg-white"
            >
              {jobs.map((j) => (
                <option key={j.id} value={j.title}>
                  {j.title}
                </option>
              ))}
              <option value="Ex-Serviceman Supervisor">
                Ex-Serviceman Supervisor
              </option>
              <option value="Office / Skilled Manpower">
                Office / Skilled Manpower
              </option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Experience / Height / Preferred Location
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Years of experience, ex-serviceman status, preferred area..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="w-full py-3 rounded-lg bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>
              {sending ? "Opening WhatsApp..." : "Apply & Send on WhatsApp"}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
