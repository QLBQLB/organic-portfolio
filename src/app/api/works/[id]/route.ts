import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verifyRequest } from "@/lib/auth";
import { getWorkById, updateWork, deleteWork } from "@/lib/data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const work = getWorkById(id);
  if (!work) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(work);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authorized = await verifyRequest(request);
  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  try {
    const body = await request.json();
    const work = updateWork(id, body);
    if (!work) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    revalidatePath("/works");
    revalidatePath(`/works/${work.slug}`);
    revalidatePath("/");
    return NextResponse.json(work);
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authorized = await verifyRequest(request);
  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const deleted = deleteWork(id);
  if (!deleted) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  revalidatePath("/works");
  revalidatePath("/");
  return NextResponse.json({ success: true });
}
