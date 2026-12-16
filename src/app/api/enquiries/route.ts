import { NextResponse } from "next/server";
import { createEnquiry } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and phone number are required." },
        { status: 400 }
      );
    }

    const id = createEnquiry({
      type: body.type === "job" || body.type === "contact" ? body.type : "quote",
      name,
      phone,
      email: body.email ? String(body.email) : "",
      service: body.service ? String(body.service) : "",
      sector: body.sector ? String(body.sector) : "",
      message: body.message ? String(body.message) : "",
    });

    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Could not save enquiry." },
      { status: 500 }
    );
  }
}
