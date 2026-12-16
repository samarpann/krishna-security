import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteJob, getJobs, upsertJob } from "@/lib/db";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(getJobs(false));
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  if (!body.title) {
    return NextResponse.json({ error: "Title required" }, { status: 400 });
  }
  const id = upsertJob(body);
  revalidatePath("/");
  revalidatePath("/careers");
  return NextResponse.json({ ok: true, id, jobs: getJobs(false) }, { status: 201 });
}

export async function PUT(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  if (!body.id || !body.title) {
    return NextResponse.json({ error: "ID and title required" }, { status: 400 });
  }
  upsertJob(body);
  revalidatePath("/");
  revalidatePath("/careers");
  return NextResponse.json({ ok: true, jobs: getJobs(false) });
}

export async function DELETE(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });
  deleteJob(id);
  revalidatePath("/");
  revalidatePath("/careers");
  return NextResponse.json({ ok: true, jobs: getJobs(false) });
}
