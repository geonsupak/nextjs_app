import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { PostCard } from "@/components/ui/PostCard";

export const metadata: Metadata = { title: "게시글 목록" };

interface Props {
  searchParams: Promise<{ category?: string; page?: string }>;
}

export default async function PostsPage({ searchParams }: Props) {
  const { category, page = "1" } = await searchParams;
  const pageSize = 9;
  const skip = (Number(page) - 1) * pageSize;

  const [posts, total, categories] = await Promise.all([
    db.post.findMany({
      where: {
        published: true,
        ...(category && { category: { slug: category } }),
      },
      include: {
        author: { select: { name: true } },
        category: { select: { name: true, slug: true } },
      },
      orderBy: { createdAt: "desc" },
      skip,
      take: pageSize,
    }),
    db.post.count({
      where: {
        published: true,
        ...(category && { category: { slug: category } }),
      },
    }),
    db.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">게시글 목록</h1>

      {/* 카테고리 필터 */}
      <div className="flex flex-wrap gap-2 mb-8">
        <Link
          href="/posts"
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            !category ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          전체
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/posts?category=${cat.slug}`}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              category === cat.slug
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {/* 게시글 그리드 */}
      {posts.length === 0 ? (
        <div className="text-center py-16 text-gray-400">게시글이 없습니다.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      {/* 페이지네이션 */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-10">
          {[...Array(totalPages)].map((_, i) => (
            <Link
              key={i}
              href={`/posts?${category ? `category=${category}&` : ""}page=${i + 1}`}
              className={`w-10 h-10 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                Number(page) === i + 1
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 border hover:bg-gray-50"
              }`}
            >
              {i + 1}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
