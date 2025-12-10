import Link from "next/link";
import { Category } from "@/types/category";
import { Post } from "@/types/post";
import { ChevronRight } from "lucide-react";

export function CategoryBlock({
  category,
  posts
}: {
  category: Category;
  posts: Post[];
}) {
  return (
    <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 space-y-4 shadow">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">{category.name}</h2>

        <Link
          href={`/categories/${category.slug}`}
          className="flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm transition"
        >
          View All
          <ChevronRight size={16} />
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="text-gray-500 text-sm">No posts yet.</p>
      ) : (
        <ul className="space-y-2">
          {posts.map((post) => (
            <li key={post.id}>
              <Link
                href={`/posts/${post.id}`}
                className="block px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-[#1f2630] transition"
              >
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
