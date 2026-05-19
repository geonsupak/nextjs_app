import Link from "next/link";

interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  published: boolean;
  viewCount: number;
  createdAt: Date;
  author: { name: string };
  category: { name: string; slug: string } | null;
}

interface PostCardProps {
  post: Post;
  showStatus?: boolean;
}

export function PostCard({ post, showStatus }: PostCardProps) {
  return (
    <article className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow flex flex-col">
      <div className="flex items-center justify-between mb-3">
        {post.category ? (
          <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
            {post.category.name}
          </span>
        ) : (
          <span />
        )}
        {showStatus && (
          <span
            className={`text-xs px-2 py-1 rounded-full font-medium ${
              post.published
                ? "bg-green-50 text-green-600"
                : "bg-yellow-50 text-yellow-600"
            }`}
          >
            {post.published ? "발행됨" : "임시저장"}
          </span>
        )}
      </div>

      <Link href={`/posts/${post.slug}`} className="group flex-1">
        <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-2">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="text-sm text-gray-500 line-clamp-3">{post.excerpt}</p>
        )}
      </Link>

      <div className="flex items-center justify-between mt-4 pt-3 border-t text-xs text-gray-400">
        <span>{post.author.name}</span>
        <div className="flex items-center gap-3">
          <span>👁️ {post.viewCount.toLocaleString()}</span>
          <span>{new Date(post.createdAt).toLocaleDateString("ko-KR")}</span>
        </div>
      </div>
    </article>
  );
}
