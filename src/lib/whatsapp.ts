export interface WhatsAppEnquiryPayload {
  type?: "quote" | "contact" | "job" | "quick";
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  sector?: string;
  message?: string;
}

export function normalizeWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "919810075311";
  return digits.length === 10 ? `91${digits}` : digits;
}

export function buildWhatsAppMessage(payload: WhatsAppEnquiryPayload): string {
  if (payload.type === "job") {
    return [
      "*New Placement / Job Application — Krishna Security & Placement Pvt. Ltd.*",
      "",
      `• *Candidate Name:* ${payload.name || "N/A"}`,
      `• *Mobile:* ${payload.phone || "N/A"}`,
      `• *Role Applied For:* ${payload.service || "Security Guard"}`,
      payload.message ? `• *Experience & Details:* ${payload.message}` : "",
      "",
      "Please share interview / recruitment drive schedule.",
    ]
      .filter(Boolean)
      .join("\n");
  }

  if (payload.type === "quick") {
    return [
      "*Hello Krishna Security & Placement Pvt. Ltd.!*",
      "",
      `I would like to enquire about: *${payload.service || "Security Guard Services"}*`,
      payload.sector ? `• *Property Sector:* ${payload.sector}` : "",
      payload.message ? `• *Note:* ${payload.message}` : "",
      "",
      "Please share details and schedule a free site survey.",
    ]
      .filter(Boolean)
      .join("\n");
  }

  return [
    "*New Security Enquiry — Krishna Security & Placement Pvt. Ltd.*",
    "",
    `• *Client Name:* ${payload.name || "N/A"}`,
    `• *Phone:* ${payload.phone || "N/A"}`,
    payload.email ? `• *Email:* ${payload.email}` : "",
    `• *Service Required:* ${payload.service || "Security Guard Services"}`,
    payload.sector ? `• *Property Sector:* ${payload.sector}` : "",
    payload.message ? `• *Site Location & Details:* ${payload.message}` : "",
    "",
    "Kindly arrange a free site survey & customised proposal.",
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  payload: WhatsAppEnquiryPayload
): string {
  const num = normalizeWhatsAppNumber(whatsappNumber);
  const text = encodeURIComponent(buildWhatsAppMessage(payload));
  return `https://wa.me/${num}?text=${text}`;
}
