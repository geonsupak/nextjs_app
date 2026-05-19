import Link from "next/link";
import { db } from "@/lib/db";
import { PostCard } from "@/components/ui/PostCard";

export default async function HomePage() {
  const posts = await db.post.findMany({
    where: { published: true },
    include: {
      author: { select: { name: true } },
      category: { select: { name: true, slug: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 6,
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 히어로 섹션 */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            My Production App
          </h1>
          <p className="text-xl text-blue-100 mb-8">
            Next.js 15 + Prisma + MySQL 실전 프로젝트
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/posts"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              게시글 보기
            </Link>
            <Link
              href="/(auth)/login"
              className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              로그인
            </Link>
          </div>
        </div>
      </section>

      {/* 최신 게시글 */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">최신 게시글</h2>
          <Link href="/posts" className="text-blue-600 hover:underline text-sm">
            전체 보기 →
          </Link>
        </div>

        {posts.length === 0 ? (
          <p className="text-gray-500 text-center py-12">아직 게시글이 없습니다.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
