import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { postSchema } from "@/lib/validations";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const published = searchParams.get("published");
    const page = Number(searchParams.get("page") ?? "1");
    const limit = Number(searchParams.get("limit") ?? "10");

    const posts = await db.post.findMany({
      where: {
        ...(category && { category: { slug: category } }),
        ...(published !== null && { published: published === "true" }),
      },
      include: {
        author: { select: { id: true, name: true, email: true } },
        category: { select: { id: true, name: true, slug: true } },
        tags: { include: { tag: true } },
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    });

    const total = await db.post.count({
      where: {
        ...(category && { category: { slug: category } }),
        ...(published !== null && { published: published === "true" }),
      },
    });

    return NextResponse.json({ posts, total, page, totalPages: Math.ceil(total / limit) });
  } catch {
    return NextResponse.json({ error: "서버 오류가 발생했습니다" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "인증이 필요합니다" }, { status: 401 });
    }

    const body = await request.json();
    const validated = postSchema.parse(body);

    const post = await db.post.create({
      data: {
        title: validated.title,
        slug: validated.slug,
        content: validated.content,
        excerpt: validated.excerpt,
        published: validated.published ?? false,
        authorId: session.user.id as string,
        categoryId: validated.categoryId ?? null,
      },
      include: {
        author: { select: { name: true } },
        category: true,
      },
    });

    return NextResponse.json(post, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof Error && error.constructor.name === "ZodError") {
      return NextResponse.json({ error: "입력값이 올바르지 않습니다", details: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: "서버 오류가 발생했습니다" }, { status: 500 });
  }
}
