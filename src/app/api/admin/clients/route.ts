import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteClient, getClients, upsertClient } from "@/lib/db";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(getClients(false));
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  if (!body.name) {
    return NextResponse.json({ error: "Name required" }, { status: 400 });
  }
  const id = upsertClient(body);
  revalidatePath("/");
  revalidatePath("/clients");
  return NextResponse.json({ ok: true, id, clients: getClients(false) }, { status: 201 });
}

export async function PUT(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  if (!body.id || !body.name) {
    return NextResponse.json({ error: "ID and name required" }, { status: 400 });
  }
  upsertClient(body);
  revalidatePath("/");
  revalidatePath("/clients");
  return NextResponse.json({ ok: true, clients: getClients(false) });
}

export async function DELETE(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });
  deleteClient(id);
  revalidatePath("/");
  revalidatePath("/clients");
  return NextResponse.json({ ok: true, clients: getClients(false) });
}
