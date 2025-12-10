import { getPostsByCategory } from "@/features/posts/api/getPostsByCategory";
import Link from "next/link";
import { Post } from "@/types/post";
import { Header } from "@/components/layout/Header";
import { ArrowRight } from "lucide-react";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;

  const posts: Post[] = await getPostsByCategory(slug);

  return (
    <div>
      <Header />

      <main className="px-6 py-10 max-w-6xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-white">Category: {slug}</h1>

        {posts.length === 0 ? (
          <p className="text-gray-400">There are no posts in this category yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <Link
                key={p.id}
                href={`/posts/${p.id}`}
                className="
                  block bg-[#161b22] border border-[#30363d] 
                  rounded-xl p-5 shadow 
                  hover:border-blue-600 hover:shadow-blue-600/20
                  transition
                "
              >
                <h2 className="text-xl font-semibold text-white mb-2 hover:text-blue-400 transition">
                  {p.title}
                </h2>

                <p className="text-sm text-gray-400 mb-4">
                  {new Date(p.createdAt).toLocaleString()}
                </p>

                <div className="flex items-center gap-1 text-blue-500 hover:text-blue-400 transition font-medium text-sm">
                  Read more <ArrowRight size={16} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
