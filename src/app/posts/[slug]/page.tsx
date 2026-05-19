import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await db.post.findUnique({
    where: { slug },
    select: { title: true, excerpt: true },
  });

  if (!post) return { title: "게시글을 찾을 수 없습니다" };

  return {
    title: post.title,
    description: post.excerpt ?? undefined,
  };
}

export default async function PostDetailPage({ params }: Props) {
  const { slug } = await params;

  const post = await db.post.findUnique({
    where: { slug, published: true },
    include: {
      author: { select: { name: true, email: true } },
      category: { select: { name: true, slug: true } },
      tags: { include: { tag: true } },
    },
  });

  if (!post) notFound();

  // 조회수 증가 (fire-and-forget)
  db.post.update({
    where: { id: post.id },
    data: { viewCount: { increment: 1 } },
  }).catch(() => {});

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <header className="mb-8">
        {post.category && (
          <Link
            href={`/posts?category=${post.category.slug}`}
            className="text-blue-600 text-sm font-medium hover:underline"
          >
            {post.category.name}
          </Link>
        )}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
          {post.title}
        </h1>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span>✍️ {post.author.name}</span>
          <span>📅 {new Date(post.createdAt).toLocaleDateString("ko-KR")}</span>
          <span>👁️ {post.viewCount.toLocaleString()}회</span>
        </div>
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {post.tags.map(({ tag }) => (
              <span
                key={tag.id}
                className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full"
              >
                #{tag.name}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="prose max-w-none text-gray-700 leading-relaxed">
        {post.content.split("\n").map((line, i) => (
          <p key={i} className={line.startsWith("#") ? "font-bold text-lg mt-4" : "mb-3"}>
            {line}
          </p>
        ))}
      </div>

      <footer className="mt-12 pt-8 border-t">
        <Link href="/posts" className="text-blue-600 hover:underline text-sm">
          ← 목록으로 돌아가기
        </Link>
      </footer>
    </article>
  );
}
