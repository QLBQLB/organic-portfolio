import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verifyRequest } from "@/lib/auth";
import { getAllArticles, createArticle } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") as "design-tips" | "ai-news";

  if (type !== "design-tips" && type !== "ai-news") {
    return NextResponse.json(
      { error: "Invalid type parameter. Use 'design-tips' or 'ai-news'" },
      { status: 400 }
    );
  }

  const articles = getAllArticles(type);
  return NextResponse.json(articles);
}

export async function POST(request: Request) {
  const authorized = await verifyRequest(request);
  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { type, ...articleData } = body;

    if (type !== "design-tips" && type !== "ai-news") {
      return NextResponse.json(
        { error: "Invalid type. Use 'design-tips' or 'ai-news'" },
        { status: 400 }
      );
    }

    const article = createArticle(articleData, type);
    revalidatePath(`/${type}`);
    revalidatePath("/");
    return NextResponse.json(article, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
