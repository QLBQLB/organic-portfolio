import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verifyRequest } from "@/lib/auth";
import { getArticleById, updateArticle, deleteArticle } from "@/lib/data";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") as "design-tips" | "ai-news";

  if (type !== "design-tips" && type !== "ai-news") {
    return NextResponse.json(
      { error: "Invalid type parameter" },
      { status: 400 }
    );
  }

  const article = getArticleById(id, type);
  if (!article) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(article);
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
    const { type, ...updates } = body;

    if (type !== "design-tips" && type !== "ai-news") {
      return NextResponse.json(
        { error: "Invalid type" },
        { status: 400 }
      );
    }

    const article = updateArticle(id, updates, type);
    if (!article) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    revalidatePath(`/${type}`);
    revalidatePath(`/${type}/${article.slug}`);
    revalidatePath("/");
    return NextResponse.json(article);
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
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") as "design-tips" | "ai-news";

  if (type !== "design-tips" && type !== "ai-news") {
    return NextResponse.json(
      { error: "Invalid type parameter" },
      { status: 400 }
    );
  }

  const deleted = deleteArticle(id, type);
  if (!deleted) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  revalidatePath(`/${type}`);
  revalidatePath("/");
  return NextResponse.json({ success: true });
}
