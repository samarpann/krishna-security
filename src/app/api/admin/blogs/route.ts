import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteBlog, getBlogs, upsertBlog } from "@/lib/db";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(getBlogs(false));
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    if (!body.title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }
    const id = upsertBlog(body);
    revalidatePath("/");
    revalidatePath("/blog");
    return NextResponse.json({ ok: true, id, blogs: getBlogs(false) }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create blog" }, { status: 400 });
  }
}

export async function PUT(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    if (!body.id || !body.title) {
      return NextResponse.json({ error: "ID and title are required" }, { status: 400 });
    }
    upsertBlog(body);
    revalidatePath("/");
    revalidatePath("/blog");
    if (body.slug) revalidatePath(`/blog/${body.slug}`);
    return NextResponse.json({ ok: true, blogs: getBlogs(false) });
  } catch {
    return NextResponse.json({ error: "Failed to update blog" }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });
  deleteBlog(id);
  revalidatePath("/");
  revalidatePath("/blog");
  return NextResponse.json({ ok: true, blogs: getBlogs(false) });
}
