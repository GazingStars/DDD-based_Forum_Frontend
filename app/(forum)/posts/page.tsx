import { getCategories } from "@/features/categories/api/getCategories";
import { getPostsByCategory } from "@/features/posts/api/getPostsByCategory";
import { CategoryBlock } from "@/features/categories/components/CategoryBlock";

export default async function PostsPage() {
  const categories = await getCategories();

  const data = await Promise.all(
    categories.map(async (category) => {
      const posts = await getPostsByCategory(category.slug, 10);
      return { category, posts };
    })
  );

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 text-gray-300">
      <h1 className="text-3xl font-bold text-white mb-8">Posts by Categories</h1>

      <div className="space-y-8">
        {data.map(({ category, posts }) => (
          <CategoryBlock
            key={category.id}
            category={category}
            posts={posts}
          />
        ))}
      </div>
    </div>
  );
}
