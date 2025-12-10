import Link from "next/link";
import { Post } from "@/types/post";

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <Link
          key={post.id}
          href={`/posts/${post.id}`}
          className="block bg-white p-4 rounded shadow hover:bg-gray-50 transition"
        >
          <h2 className="text-lg font-semibold">{post.title}</h2>

          <p className="text-gray-600 mt-1">
            {post.content.slice(0, 150)}...
          </p>

          <div className="text-sm text-gray-500 mt-2 flex items-center gap-2">
            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
            <span>·</span>
            <span>{post.likes} likes</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
