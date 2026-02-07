import { NextResponse } from "next/server";
import { verifyRequest } from "@/lib/auth";

export async function GET(request: Request) {
  const valid = await verifyRequest(request);
  if (!valid) {
    return NextResponse.json({ valid: false }, { status: 401 });
  }
  return NextResponse.json({ valid: true });
}
