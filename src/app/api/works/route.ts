import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verifyRequest } from "@/lib/auth";
import { getAllWorks, createWork } from "@/lib/data";

export async function GET() {
  const works = getAllWorks();
  return NextResponse.json(works);
}

export async function POST(request: Request) {
  const authorized = await verifyRequest(request);
  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const work = createWork(body);
    revalidatePath("/works");
    revalidatePath("/");
    return NextResponse.json(work, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
