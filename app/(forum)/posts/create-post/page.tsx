import { getCategories } from "@/features/categories/api/getCategories";
import { CreatePostForm } from "@/features/posts/components/CreatePostForm";

export default async function CreatePostPage() {
  const categories = await getCategories();

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-white">Create a new post</h1>

      <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 shadow-lg">
        <CreatePostForm categories={categories} />
      </div>
    </div>
  );
}
