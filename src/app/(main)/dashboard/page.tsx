import type { Metadata } from "next";
import { Suspense } from "react";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { StatsCard } from "@/components/ui/StatsCard";
import { PostCard } from "@/components/ui/PostCard";

export const metadata: Metadata = { title: "대시보드" };

async function getDashboardStats(userId: string) {
  const [totalPosts, publishedPosts, totalViews, recentPosts] =
    await Promise.all([
      db.post.count({ where: { authorId: userId } }),
      db.post.count({ where: { authorId: userId, published: true } }),
      db.post.aggregate({
        where: { authorId: userId },
        _sum: { viewCount: true },
      }),
      db.post.findMany({
        where: { authorId: userId },
        include: {
          author: { select: { name: true } },
          category: { select: { name: true, slug: true } },
        },
        orderBy: { createdAt: "desc" },
        take: 4,
      }),
    ]);

  return {
    totalPosts,
    publishedPosts,
    draftPosts: totalPosts - publishedPosts,
    totalViews: totalViews._sum.viewCount ?? 0,
    recentPosts,
  };
}

export default async function DashboardPage() {
  const session = await auth();
  const stats = await getDashboardStats(session!.user!.id as string);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          안녕하세요, {session?.user?.name}님!
        </h1>
        <p className="text-gray-500 mt-1">오늘도 좋은 하루 되세요.</p>
      </div>

      {/* 통계 카드 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard label="전체 게시글" value={stats.totalPosts} icon="📝" color="blue" />
        <StatsCard label="발행된 글" value={stats.publishedPosts} icon="✅" color="green" />
        <StatsCard label="임시저장" value={stats.draftPosts} icon="📋" color="yellow" />
        <StatsCard label="총 조회수" value={stats.totalViews.toLocaleString()} icon="👁️" color="purple" />
      </div>

      {/* 최근 게시글 */}
      <Suspense fallback={<p className="text-gray-400">로딩 중...</p>}>
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">최근 게시글</h2>
          {stats.recentPosts.length === 0 ? (
            <p className="text-gray-400 py-8 text-center">아직 작성한 게시글이 없습니다.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stats.recentPosts.map((post) => (
                <PostCard key={post.id} post={post} showStatus />
              ))}
            </div>
          )}
        </section>
      </Suspense>
    </div>
  );
}
