import { Header } from "@/components/layout/Header";
import { getCategories } from "@/features/categories/api/getCategories";
import { CategoryList } from "@/features/categories/components/CategoryList";

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div>
      <Header />

      <main className="px-6 py-10 max-w-5xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-white">Categories</h1>
        <p className="text-gray-400">
          Choose a category to explore posts related to that topic.
        </p>

        <CategoryList categories={categories} />
      </main>
    </div>
  );
}
