import { NextResponse } from "next/server";
import {
  getBlogs,
  getClients,
  getJobs,
  getServices,
  getSettings,
  getTestimonials,
} from "@/lib/db";

export async function GET() {
  return NextResponse.json({
    settings: getSettings(),
    services: getServices(true),
    blogs: getBlogs(true),
    featuredClients: getClients(true),
    allClients: getClients(false),
    jobs: getJobs(true),
    testimonials: getTestimonials(true),
  });
}
